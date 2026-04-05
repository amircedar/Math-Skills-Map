const ranges = {
  "grades-1-6": {
    heroEyebrow: "Lebanese Math Curriculum | Elementary",
    heroCopy:
      "A Lebanese Math map for Grades 1 to 6, organized around CRDP strands so you can trace growth from early numeracy to pre-algebra and formal geometry.",
    sidebarTitle: "Grades 1-6",
    sidebarCopy:
      "This tab merges First Cycle and Second Cycle. The tree mirrors the progression table so you can jump quickly from strands to teachable topic ladders.",
    progressionTitle: "Elementary Skill Progression",
    progressionNote:
      "Use this table to trace how each strand grows from Grade 1 through Grade 6.",
    progression: {
      headers: ["Skill Family", "Sub-skill / Topic", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Linked Later Topics", "Notes"],
      rows: [
        {
          family: "Numbers and place value",
          topic: "Whole-number reading, writing, ordering, and base-10 structure",
          grade1: "Numbers under 100 with grouping by tens.",
          grade2: "Numbers under 1,000, ordering, number line, expanded form.",
          grade3: "Larger numbers, comparison, early rounding habits.",
          grade4: "Numbers over 100,000, multiples, divisibility by 2, 5, 10.",
          grade5: "Decimal numeration and divisibility by 3, 4, 9.",
          grade6: "Whole and decimal expansion with powers of 10.",
          linked: "Integers, powers, algebraic structure",
          notes: "Core arithmetic spine."
        },
        {
          family: "Operations and calculation",
          topic: "Addition, subtraction, multiplication, division, and mental calculation",
          grade1: "Concrete addition and subtraction.",
          grade2: "Mental and written addition and subtraction, multiplication meaning.",
          grade3: "Stable multiplication and division facts in problem contexts.",
          grade4: "Four operations on larger whole numbers and long division.",
          grade5: "Operations on decimals and fractions.",
          grade6: "Operations on integers and fractions, order of operations prep.",
          linked: "Equations, expressions, proportionality",
          notes: "Runs through every grade."
        },
        {
          family: "Fractions, decimals, and proportion",
          topic: "Part-whole meaning, decimal notation, ratio, percent, and scale",
          grade1: "Simple equal parts in sharing contexts.",
          grade2: "Simple fractions of a whole with visual models.",
          grade3: "Common fractions and early decimals in money or measure.",
          grade4: "Compare fractions, read decimals, add simple decimals.",
          grade5: "Simplify fractions and operate on fractions and decimals.",
          grade6: "Irreducible fractions, ratio, percentage, proportionality, scale.",
          linked: "Functions, percent, rational work",
          notes: "Best bridge to the upper map."
        },
        {
          family: "Patterns and early algebra",
          topic: "Sequences, numerical relations, expressions, and operation order",
          grade1: "Simple repeating patterns and missing-number relations.",
          grade2: "Pattern rules and relation language.",
          grade3: "Verbal generalization of arithmetic regularities.",
          grade4: "Multiples and numerical relations used to justify results.",
          grade5: "Structure awareness through repeated operations and comparison.",
          grade6: "Literal expressions, numerical value, order of operations.",
          linked: "Algebraic expressions, equations, sequences",
          notes: "The algebra thread starts early."
        },
        {
          family: "Geometry and spatial sense",
          topic: "Location, plane figures, solid figures, and transformations",
          grade1: "Recognize locations, basic shapes, and familiar solids.",
          grade2: "Use direction language and classify common figures.",
          grade3: "Construct and describe shapes with basic tools.",
          grade4: "Quadrilaterals, parallel lines, circles, simple solid development.",
          grade5: "Angles, diagonals, quadrilateral classification, homothety language.",
          grade6: "Triangle properties, bisectors, symmetry, solid patterns.",
          linked: "Proof, coordinates, transformations",
          notes: "Moves from recognition to properties."
        },
        {
          family: "Measurement",
          topic: "Length, mass, time, area, capacity, angle, and volume",
          grade1: "Length, mass, duration, and telling time.",
          grade2: "More consistent use of standard units.",
          grade3: "Estimation and perimeter-like situations.",
          grade4: "Metric length, mass, area comparison, litre and submultiples.",
          grade5: "Circle length, area of common figures, degrees, capacity units.",
          grade6: "Area formulas and volume with metric units.",
          linked: "Formulas, geometry, rates",
          notes: "Strong mixed-class strand."
        },
        {
          family: "Data and representation",
          topic: "Collecting, organizing, and interpreting data",
          grade1: "Sort simple classroom data.",
          grade2: "Read and make basic tables.",
          grade3: "Organize small data sets and answer direct questions.",
          grade4: "Collect and organize data in simple tables.",
          grade5: "Pictographs, bar graphs, tile graphs.",
          grade6: "Circular diagrams and more formal interpretation.",
          linked: "Statistics, graph interpretation",
          notes: "Gradual but clean progression."
        }
      ]
    },
    teachingTitle: "Elementary Combined-Class Teaching Map",
    teachingNote:
      "This view groups Grades 1-6 into practical mixed-teaching bands.",
    teaching: {
      headers: ["Chapter Cluster", "Shared Opening for All Grades", "Grades 1-2 Core", "Grades 3-4 Bridge", "Grades 5-6 Extension", "Independent Practice / Station", "Teacher Note"],
      rows: [
        {
          cluster: "Place value and whole numbers",
          opening: "Use bundles, counters, and a shared number line.",
          band12: "Count, compare, compose numbers with tens and hundreds.",
          band34: "Larger numbers, ordering, rounding, expanded form.",
          band56: "Decimal numeration and divisibility from the same base-10 model.",
          station: "Ordering cards for younger students, place-value challenges for older students.",
          note: "One visual model can hold all six grades."
        },
        {
          cluster: "Operations and calculation",
          opening: "Frame each operation as a meaning first, then as a strategy.",
          band12: "Concrete stories and simple vertical layouts.",
          band34: "Fluency and standard multiplication or division algorithms.",
          band56: "Operations on decimals, fractions, and integers.",
          station: "Fact-fluency corners while the teacher rotates to older groups.",
          note: "Cycle this cluster all year."
        },
        {
          cluster: "Fractions, decimals, and proportion",
          opening: "Launch from sharing and measurement.",
          band12: "Halves, quarters, equal-sharing language.",
          band34: "Naming fractions, reading decimals, comparing simple values.",
          band56: "Operations on fractions and decimals, then ratio and percent.",
          station: "Fraction strips for younger learners, word problems for older learners.",
          note: "Best elementary-to-intermediate bridge."
        },
        {
          cluster: "Geometry and construction",
          opening: "Begin from figure recognition and classroom objects.",
          band12: "Sort shapes and solids and describe position.",
          band34: "Construct figures, use maps, identify lines and angles.",
          band56: "Classify quadrilaterals and study triangle properties and symmetry.",
          station: "Build-and-sort tasks for younger students, instrument work for older students.",
          note: "One board diagram can support all groups."
        },
        {
          cluster: "Measurement and formulas",
          opening: "Start from a real object or classroom route.",
          band12: "Length, mass, and time with standard or comparative language.",
          band34: "Metric units, area comparison, capacity, perimeter ideas.",
          band56: "Angles, area formulas, circle length, introductory volume.",
          station: "Hands-on stations for younger groups while older students work on formulas.",
          note: "Excellent for mixed-level routines."
        },
        {
          cluster: "Data handling and representation",
          opening: "Collect class data together, then branch by grade.",
          band12: "Sort and count categories.",
          band34: "Organize data in tables and answer direct questions.",
          band56: "Use graphs and circular diagrams to interpret trends.",
          station: "Same data set, different output format by band.",
          note: "Useful for quick review blocks."
        }
      ]
    },
    trackingTitle: "Elementary Coverage Tracking",
    trackingNote:
      "Monitor whether each major elementary strand has been introduced or reinforced across the six grades.",
    tracking: {
      headers: ["Topic", "G1", "G2", "G3", "G4", "G5", "G6", "Needs Review", "Notes"],
      rows: [
        { topic: "Numbers and place value", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "CRDP spine" },
        { topic: "Operations and calculation", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Year-round strand" },
        { topic: "Fractions, decimals, and proportion", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Bridge to Grade 7+" },
        { topic: "Patterns and early algebra", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Reasoning focus" },
        { topic: "Geometry and spatial sense", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Construction and properties" },
        { topic: "Measurement", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Strong mixed-class candidate" },
        { topic: "Data and representation", g1: "No", g2: "No", g3: "No", g4: "No", g5: "No", g6: "No", review: "No", notes: "Useful for quick diagnostics" }
      ]
    },
    guideCards: [
      {
        title: "How to Use Grades 1-6",
        items: [
          "Teach the concrete model first, then branch into symbolic forms by grade band.",
          "Keep one shared anchor task per strand so older grades extend instead of restarting.",
          "Use Grade 6 notes as the bridge into your existing upper-grade map."
        ]
      },
      {
        title: "Recommended Elementary Families",
        items: [
          "Numbers and place value",
          "Operations and calculation",
          "Fractions, decimals, and proportion",
          "Patterns and early algebra",
          "Geometry, measurement, and data"
        ]
      }
    ]
  },
  "grades-8-10": {
    heroEyebrow: "Lebanese Math Curriculum | Intermediate to Secondary Prep",
    heroCopy:
      "A progression map for Grades 8 to 10 focused on the vertical ladders that matter most in a combined-class setting.",
    sidebarTitle: "Grades 8-10",
    sidebarCopy:
      "This range keeps the mixed-grade teaching format you already started. The tree mirrors the main progression table so you can jump from a strand to its detailed row quickly.",
    progressionTitle: "Intermediate Skill Progression",
    progressionNote:
      "Use this table to describe how each mathematical idea grows from Grade 8 to Grade 10.",
    progression: {
      headers: ["Skill Family", "Sub-skill / Topic", "Grade 8 Requirement", "Grade 9 Extension", "Grade 10 Extension", "Prerequisites", "Linked Later Topics", "Notes"],
      rows: [
        {
          family: "Powers and notation",
          topic: "Integer powers, powers of 10, scientific notation",
          grade8: "Powers of integers, laws of powers, powers of 10, scientific notation.",
          grade9: "Review powers inside real-number work.",
          grade10: "Extend to powers of real numbers and nth-root language.",
          prerequisites: "Integer operations, place value, fractions",
          linked: "Real numbers, radicals, standard form",
          notes: "Direct Grade 8 chapter sequence."
        },
        {
          family: "Real numbers and radicals",
          topic: "Square roots, radicals, irrational numbers, rationalization",
          grade8: "Recognize, estimate, compare, and operate on simple radicals.",
          grade9: "Use real-number sets, radical operations, conjugates, rationalization.",
          grade10: "Formal nth roots and further rationalization work.",
          prerequisites: "Powers, factor pairs, numerical order",
          linked: "Algebraic manipulation, equations, trig formulas",
          notes: "Strong vertical thread."
        },
        {
          family: "Algebraic expressions",
          topic: "Expansion, reduction, factorization, polynomial structure",
          grade8: "Remarkable identities, expand, reduce, factor.",
          grade9: "Polynomial operations, values, and roots.",
          grade10: "Degree, division, factorization, root-factor connection.",
          prerequisites: "Variables, signed-number operations, powers",
          linked: "Equations, rational expressions, functions",
          notes: "One of the most teachable ladders."
        },
        {
          family: "Fractions to rational expressions",
          topic: "Literal fractions, complex fractions, rational algebraic expressions",
          grade8: "Simplify literal fractions and reduce complex fractions.",
          grade9: "Find domains, simplify, and solve rational equations.",
          grade10: "Reuse denominator restrictions in higher algebra.",
          prerequisites: "Numerical fractions, factorization, algebraic expressions",
          linked: "Equations, functions, graphical solutions",
          notes: "Support skill across grades."
        },
        {
          family: "Equations and inequalities",
          topic: "Linear, product-form, radical, and rational solving",
          grade8: "Product-form equations and first-degree inequalities.",
          grade9: "First-degree inequalities and equation solving in richer contexts.",
          grade10: "Parameters, absolute value, radicals, system forms.",
          prerequisites: "Expression manipulation, zero-product rule, order on numbers",
          linked: "Systems, functions, graphical solving",
          notes: "Keep the common opening procedural."
        },
        {
          family: "Functions and coordinates",
          topic: "Proportion, graphing, systems, lines, and function reading",
          grade8: "Direct proportion and plotting readiness.",
          grade9: "Systems, coefficient of proportionality, line equations.",
          grade10: "Functions, domain, parity, monotonicity, graph-based solving.",
          prerequisites: "Fractions, ratio sense, coordinates",
          linked: "Modeling, analysis, vectors",
          notes: "Arithmetic thinking turns into analysis here."
        },
        {
          family: "Geometry, trigonometry, and vectors",
          topic: "Quadrilaterals, circles, right triangles, trig, vectors",
          grade8: "Quadrilaterals, circles, Pythagoras, special right triangles.",
          grade9: "Tangents, trig ratios, vectors, line geometry.",
          grade10: "Trig circle, scalar product, analytic geometry, vector lines.",
          prerequisites: "Angles, lengths, square roots, coordinates",
          linked: "Proof, lines, functions, physics links",
          notes: "A broad but natural geometry family."
        }
      ]
    },
    teachingTitle: "Combined-Class Teaching Map",
    teachingNote:
      "This view follows your real teaching sequence: shared launch, Grade 8 branch, Grade 9 branch, Grade 10 finish.",
    teaching: {
      headers: ["Chapter Cluster", "Common Opening for All Grades", "Grade 8 Core Explanation", "Grade 8 Practice Start Point", "Grade 9 Added Layer", "Grade 9 Practice Start Point", "Grade 10 Final Layer", "Grade 10 Practice Focus", "MM Exercise Type / Reference", "Teaching Notes"],
      rows: [
        {
          cluster: "Powers, radicals, and real numbers",
          opening: "Start with powers as repeated multiplication, then shift to inverse ideas through square roots.",
          grade8: "Integer powers, powers of 10, scientific notation, simple square-root meaning.",
          grade8Practice: "After basic power laws and a few direct radical examples.",
          grade9: "Real numbers, radical operations, conjugates, rationalization.",
          grade9Practice: "After students can simplify and compare real-number forms.",
          grade10: "Nth roots, real powers, and equations involving powers.",
          grade10Practice: "Mixed symbolic and equation-based exercises.",
          mm: "Power drill, then radical simplification and classification",
          notes: "High-value opening cluster."
        },
        {
          cluster: "Algebraic expressions and factorization",
          opening: "Launch from term, factor, product, expansion, and reduction.",
          grade8: "Remarkable identities and common-factor factorization.",
          grade8Practice: "After one clear model per pattern.",
          grade9: "Polynomial operations, expression value, and roots.",
          grade9Practice: "After factor form and root meaning are established.",
          grade10: "Degree, polynomial division, systematic factorization.",
          grade10Practice: "Longer algebra chains and root-testing tasks.",
          mm: "Mixed expand-factor-recognize sets",
          notes: "Probably the strongest mixed-grade family."
        },
        {
          cluster: "Equations and inequalities",
          opening: "Present equation solving as preserving truth, then contrast it with inequalities.",
          grade8: "Zero-product equations and simple first-degree inequalities.",
          grade8Practice: "After students can isolate the unknown or split product cases.",
          grade9: "Word problems and interval-style interpretation.",
          grade9Practice: "After text-to-symbol translation is modeled.",
          grade10: "Parameters, absolute value, radicals, and formal inequality families.",
          grade10Practice: "Case-based solving and discussion exercises.",
          mm: "Direct solve set, then translation set",
          notes: "Keep the shared opening compact."
        },
        {
          cluster: "Proportion, functions, and lines",
          opening: "Show table, formula, and graph as three views of the same relation.",
          grade8: "Direct proportion and percent basics.",
          grade8Practice: "Once the multiplicative constant is identified clearly.",
          grade9: "Coefficient of proportionality, systems, line equations.",
          grade9Practice: "After one full worked example across representations.",
          grade10: "Functions, extrema, monotonicity, graphical solving.",
          grade10Practice: "Graph reading, comparison, and sign tasks.",
          mm: "Table-to-graph tasks, then function-reading sets",
          notes: "Links arithmetic to analysis."
        },
        {
          cluster: "Geometry, trigonometry, and vectors",
          opening: "Use diagrams that all grades can read, then branch by theorem depth.",
          grade8: "Quadrilaterals, circles, midpoint ideas, Pythagoras.",
          grade8Practice: "After one direct model and one recognition pattern.",
          grade9: "Trig ratios, tangent properties, vectors, line geometry.",
          grade9Practice: "Once ratio meaning or vector construction is stable.",
          grade10: "Trig circle, scalar product, vector lines, analytic geometry.",
          grade10Practice: "Arc-based, proof-based, and analytic exercises.",
          mm: "Diagram interpretation followed by theorem-based sets",
          notes: "Natural climb from concrete to abstract."
        }
      ]
    },
    trackingTitle: "Intermediate Coverage Tracking",
    trackingNote:
      "Use this overview to monitor coverage and identify review needs across the three grades.",
    tracking: {
      headers: ["Topic", "G8 Covered", "G9 Covered", "G10 Covered", "Needs Review", "Notes"],
      rows: [
        { topic: "Powers and notation", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Real numbers and radicals", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Algebraic expressions and factorization", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Fractions and rational expressions", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Equations and inequalities", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Functions and coordinates", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" },
        { topic: "Geometry, trigonometry, and vectors", g8: "No", g9: "No", g10: "No", review: "No", notes: "Ready for planning" }
      ]
    },
    guideCards: [
      {
        title: "How to Fill the Map",
        items: [
          "Define the shared mathematical idea.",
          "Write the Grade 8 minimum skill.",
          "Add the Grade 9 depth.",
          "Add the Grade 10 completion layer."
        ]
      },
      {
        title: "Suggested Skill Families",
        items: [
          "Numbers and operations",
          "Powers and roots",
          "Algebraic expressions",
          "Equations and inequalities",
          "Functions, geometry, and statistics"
        ]
      }
    ]
  }
};

let activeRange = "grades-1-6";

function makeCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function makeStatusCell(value) {
  const cell = document.createElement("td");
  const pill = document.createElement("span");
  pill.className = `status ${value.toLowerCase()}`;
  pill.textContent = value;
  cell.appendChild(pill);
  return cell;
}

function buildTable(headers, rows, keys, statusKeys = [], rowIdPrefix = "") {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  rows.forEach((row, index) => {
    const tr = document.createElement("tr");
    if (rowIdPrefix) {
      tr.id = `${rowIdPrefix}-${index}`;
    }
    keys.forEach((key) => {
      tr.appendChild(statusKeys.includes(key) ? makeStatusCell(row[key]) : makeCell(row[key]));
    });
    tbody.appendChild(tr);
  });

  table.append(thead, tbody);
  return table;
}

function renderTree(range) {
  const tree = document.getElementById("curriculum-tree");
  tree.replaceChildren();

  range.progression.rows.forEach((row, index) => {
    const details = document.createElement("details");
    details.className = "tree-family";
    details.open = index < 2;

    const summary = document.createElement("summary");
    summary.textContent = row.family;

    const topic = document.createElement("button");
    topic.type = "button";
    topic.className = "tree-topic";
    topic.textContent = row.topic;
    topic.addEventListener("click", () => {
      setPanel("progression");
      const target = document.getElementById(`progression-row-${index}`);
      if (!target) {
        return;
      }
      target.classList.add("is-flashed");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => target.classList.remove("is-flashed"), 1400);
    });

    details.append(summary, topic);
    tree.appendChild(details);
  });
}

function renderGuideCards(range) {
  const wrap = document.getElementById("guide-grid");
  wrap.replaceChildren();

  range.guideCards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "guide-card";

    const title = document.createElement("h3");
    title.textContent = card.title;

    const list = document.createElement("ul");
    card.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    article.append(title, list);
    wrap.appendChild(article);
  });
}

function renderRange() {
  const range = ranges[activeRange];

  document.getElementById("hero-eyebrow").textContent = range.heroEyebrow;
  document.getElementById("hero-copy").textContent = range.heroCopy;
  document.getElementById("sidebar-title").textContent = range.sidebarTitle;
  document.getElementById("sidebar-copy").textContent = range.sidebarCopy;

  document.getElementById("progression-title").textContent = range.progressionTitle;
  document.getElementById("progression-note").textContent = range.progressionNote;
  document.getElementById("teaching-title").textContent = range.teachingTitle;
  document.getElementById("teaching-note").textContent = range.teachingNote;
  document.getElementById("tracking-title").textContent = range.trackingTitle;
  document.getElementById("tracking-note").textContent = range.trackingNote;

  document.getElementById("progression-table-wrap").replaceChildren(
    buildTable(range.progression.headers, range.progression.rows, Object.keys(range.progression.rows[0]), [], "progression-row")
  );
  document.getElementById("teaching-table-wrap").replaceChildren(
    buildTable(range.teaching.headers, range.teaching.rows, Object.keys(range.teaching.rows[0]))
  );
  document.getElementById("tracking-table-wrap").replaceChildren(
    buildTable(
      range.tracking.headers,
      range.tracking.rows,
      Object.keys(range.tracking.rows[0]),
      activeRange === "grades-1-6" ? ["g1", "g2", "g3", "g4", "g5", "g6", "review"] : ["g8", "g9", "g10", "review"]
    )
  );

  renderGuideCards(range);
  renderTree(range);
}

function setPanel(targetId) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === targetId);
  });
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === targetId);
  });
}

function setupTabs() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => setPanel(button.dataset.tab));
  });
}

function setupRanges() {
  document.querySelectorAll(".range-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeRange = button.dataset.range;
      document.querySelectorAll(".range-button").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderRange();
    });
  });
}

function setupTreeJump() {
  document.getElementById("tree-jump").addEventListener("click", () => {
    setPanel("progression");
    document.getElementById("progression").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

renderRange();
setupTabs();
setupRanges();
setupTreeJump();
