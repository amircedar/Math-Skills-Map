const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

function readBinary(filePath) {
  return fs.readFileSync(filePath, "binary");
}

function extractObjects(binary) {
  const objectRegex = /(\d+)\s+(\d+)\s+obj([\s\S]*?)endobj/g;
  const objects = new Map();
  let match;

  while ((match = objectRegex.exec(binary)) !== null) {
    const id = `${match[1]} ${match[2]}`;
    objects.set(id, match[3]);
  }

  return objects;
}

function decodeStream(objBody) {
  const streamMatch = objBody.match(/stream\r?\n([\s\S]*?)\r?\nendstream/);
  if (!streamMatch) {
    return null;
  }

  const streamBinary = streamMatch[1];
  const streamBuffer = Buffer.from(streamBinary, "binary");

  if (/\/Filter\s*\/FlateDecode/.test(objBody)) {
    return zlib.inflateSync(streamBuffer).toString("latin1");
  }

  return streamBuffer.toString("latin1");
}

function parseToUnicode(cmapText) {
  const map = new Map();
  const lines = cmapText.split(/\r?\n/);
  let mode = null;
  let remaining = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }

    const beginBfChar = line.match(/^(\d+)\s+beginbfchar$/);
    const beginBfRange = line.match(/^(\d+)\s+beginbfrange$/);

    if (beginBfChar) {
      mode = "bfchar";
      remaining = Number(beginBfChar[1]);
      continue;
    }

    if (beginBfRange) {
      mode = "bfrange";
      remaining = Number(beginBfRange[1]);
      continue;
    }

    if (line === "endbfchar" || line === "endbfrange") {
      mode = null;
      remaining = 0;
      continue;
    }

    if (!mode || remaining <= 0) {
      continue;
    }

    if (mode === "bfchar") {
      const m = line.match(/^<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>$/);
      if (m) {
        map.set(m[1].toUpperCase(), decodeHexUnicode(m[2]));
        remaining -= 1;
      }
      continue;
    }

    const rangeArray = line.match(/^<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+\[(.+)\]$/);
    const rangeDirect = line.match(/^<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>$/);

    if (rangeArray) {
      const start = parseInt(rangeArray[1], 16);
      const end = parseInt(rangeArray[2], 16);
      const values = [...rangeArray[3].matchAll(/<([0-9A-Fa-f]+)>/g)].map((m) => m[1]);
      for (let i = 0; i <= end - start && i < values.length; i += 1) {
        map.set((start + i).toString(16).toUpperCase().padStart(rangeArray[1].length, "0"), decodeHexUnicode(values[i]));
      }
      remaining -= 1;
      continue;
    }

    if (rangeDirect) {
      const start = parseInt(rangeDirect[1], 16);
      const end = parseInt(rangeDirect[2], 16);
      let unicode = parseInt(rangeDirect[3], 16);
      const seed = decodeHexUnicode(rangeDirect[3]);

      if (seed.length === 1 && Number.isFinite(unicode) && unicode <= 0x10ffff) {
        for (let code = start; code <= end; code += 1) {
          map.set(code.toString(16).toUpperCase().padStart(rangeDirect[1].length, "0"), String.fromCodePoint(unicode));
          unicode += 1;
        }
      } else {
        for (let code = start; code <= end; code += 1) {
          map.set(code.toString(16).toUpperCase().padStart(rangeDirect[1].length, "0"), seed);
        }
      }
      remaining -= 1;
    }
  }

  return map;
}

function decodeHexUnicode(hex) {
  const codeUnits = [];
  for (let i = 0; i < hex.length; i += 4) {
    codeUnits.push(parseInt(hex.slice(i, i + 4), 16));
  }
  return String.fromCharCode(...codeUnits);
}

function parseFontMaps(objects) {
  const maps = new Map();

  for (const [id, body] of objects.entries()) {
    if (!/\/Type\s*\/Font/.test(body)) {
      continue;
    }

    const toUnicodeRef = body.match(/\/ToUnicode\s+(\d+)\s+(\d+)\s+R/);
    if (!toUnicodeRef) {
      continue;
    }

    const cmapBody = objects.get(`${toUnicodeRef[1]} ${toUnicodeRef[2]}`);
    if (!cmapBody) {
      continue;
    }

    const decoded = decodeStream(cmapBody);
    if (!decoded) {
      continue;
    }

    maps.set(id, parseToUnicode(decoded));
  }

  return maps;
}

function parsePageFonts(body) {
  const fontSection = body.match(/\/Font\s*<<([\s\S]*?)>>/);
  if (!fontSection) {
    return {};
  }

  const fonts = {};
  for (const match of fontSection[1].matchAll(/\/([A-Za-z0-9]+)\s+(\d+)\s+(\d+)\s+R/g)) {
    fonts[match[1]] = `${match[2]} ${match[3]}`;
  }
  return fonts;
}

function parseTextSegments(content, fontMapsByName) {
  let activeFont = null;
  const pieces = [];
  const tokenRegex = /(\/[A-Za-z0-9]+\s+\d+(?:\.\d+)?\s+Tf)|(\[(?:.|\r|\n)*?\]\s*TJ)|(<[0-9A-Fa-f\s]+>\s*Tj)|(\((?:\\.|[^\\)])*\)\s*Tj)|(T\*)|(Td)|(TD)|(Tm)|(ET)|(BT)/g;
  let match;

  while ((match = tokenRegex.exec(content)) !== null) {
    const token = match[0];

    const fontMatch = token.match(/^\/([A-Za-z0-9]+)\s+\d+(?:\.\d+)?\s+Tf$/);
    if (fontMatch) {
      activeFont = fontMatch[1];
      continue;
    }

    if (token === "BT" || token === "ET") {
      continue;
    }

    if (token === "T*" || token === "Td" || token === "TD" || token === "Tm") {
      pieces.push("\n");
      continue;
    }

    if (token.endsWith("TJ")) {
      const arrayBody = token.slice(1, token.lastIndexOf("]"));
      for (const part of arrayBody.matchAll(/<([0-9A-Fa-f\s]+)>|\(((?:\\.|[^\\)])*)\)/g)) {
        if (part[1]) {
          pieces.push(decodeHexText(part[1], fontMapsByName[activeFont]));
        } else if (part[2]) {
          pieces.push(decodeLiteral(part[2]));
        }
      }
      pieces.push(" ");
      continue;
    }

    const hexMatch = token.match(/^<([0-9A-Fa-f\s]+)>\s*Tj$/);
    if (hexMatch) {
      pieces.push(decodeHexText(hexMatch[1], fontMapsByName[activeFont]));
      pieces.push(" ");
      continue;
    }

    const literalMatch = token.match(/^\((.*)\)\s*Tj$/);
    if (literalMatch) {
      pieces.push(decodeLiteral(literalMatch[1]));
      pieces.push(" ");
    }
  }

  return normalizeText(pieces.join(""));
}

function decodeHexText(hexText, unicodeMap) {
  const clean = hexText.replace(/\s+/g, "").toUpperCase();
  if (!unicodeMap || unicodeMap.size === 0) {
    return "";
  }

  const codeLength = [...unicodeMap.keys()][0]?.length || 4;
  const chars = [];
  for (let i = 0; i < clean.length; i += codeLength) {
    const code = clean.slice(i, i + codeLength);
    chars.push(unicodeMap.get(code) || "");
  }
  return chars.join("");
}

function decodeLiteral(text) {
  return text
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\\/g, "\\");
}

function normalizeText(text) {
  return text
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function extractPdfText(filePath) {
  const binary = readBinary(filePath);
  const objects = extractObjects(binary);
  const fontMaps = parseFontMaps(objects);
  const pages = [];

  for (const [id, body] of objects.entries()) {
    if (!/\/Type\s*\/Page\b/.test(body)) {
      continue;
    }

    const contentsRefs = [...body.matchAll(/\/Contents\s+(?:\[\s*((?:\d+\s+\d+\s+R\s*)+)\]|(\d+\s+\d+\s+R))/g)];
    if (contentsRefs.length === 0) {
      continue;
    }

    const fonts = parsePageFonts(body);
    const fontMapsByName = {};
    Object.entries(fonts).forEach(([name, ref]) => {
      fontMapsByName[name] = fontMaps.get(ref);
    });

    const refText = contentsRefs[0][1] || contentsRefs[0][2];
    const refs = [...refText.matchAll(/(\d+)\s+(\d+)\s+R/g)].map((m) => `${m[1]} ${m[2]}`);
    const pageText = refs
      .map((ref) => decodeStream(objects.get(ref) || ""))
      .filter(Boolean)
      .map((content) => parseTextSegments(content, fontMapsByName))
      .join("\n");

    pages.push({ id, text: normalizeText(pageText) });
  }

  return pages;
}

const input = process.argv[2];
if (!input) {
  console.error("Usage: node extract-pdf.js <pdf-path>");
  process.exit(1);
}

const absolutePath = path.resolve(process.cwd(), input);
const pages = extractPdfText(absolutePath);
for (let index = 0; index < pages.length; index += 1) {
  console.log(`\n--- PAGE ${index + 1} ---\n`);
  console.log(pages[index].text);
}
