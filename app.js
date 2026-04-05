const progressionRows = [
  {
    family: "Powers and notation",
    topic: "Integer powers, powers of 10, scientific notation",
    grade8: "Compute powers of integers, determine the sign of a power, apply laws of powers, use powers of 10, expanded form, and scientific notation.",
    grade9: "Review powers and powers of 10 within real-number work and numerical simplification.",
    grade10: "Extend to powers of real numbers, nth root language, and equations involving powers.",
    prerequisites: "Integer operations, place value, fractions",
    linked: "Real numbers, radicals, standard form in science",
    notes: "Direct Grade 8 chapter sequence with Grade 9-10 reuse."
  },
  {
    family: "Real numbers and radicals",
    topic: "Square roots, radicals, irrational numbers, rationalization",
    grade8: "Recognize square roots of positive numbers, estimate and compare roots, and perform basic operations on radicals.",
    grade9: "Recognize number sets up to real numbers, simplify real numbers, operate on radicals, use identities on radicals, find conjugates, and rationalize denominators.",
    grade10: "Define square root and nth root more formally and rationalize fractional expressions.",
    prerequisites: "Powers, factor pairs, numerical order",
    linked: "Algebraic manipulation, equations, trigonometric formulas",
    notes: "A strong vertical thread from Grade 8 into Grade 10."
  },
  {
    family: "Algebraic expressions",
    topic: "Expansion, reduction, factorization, polynomial structure",
    grade8: "Develop and use remarkable identities, expand and reduce expressions, and factor using common factor, difference of two squares, perfect square, or grouping.",
    grade9: "Operate on algebraic expressions, expand, reduce, factor polynomials, calculate expression values, and interpret polynomial roots.",
    grade10: "Recognize polynomials, determine degree, order, divide, factorize, and connect roots to factors.",
    prerequisites: "Variables, signed-number operations, powers",
    linked: "Equations, rational expressions, functions",
    notes: "This is one of the most teachable mixed-grade ladders."
  },
  {
    family: "Fractions to rational expressions",
    topic: "Literal fractions, complex fractions, rational algebraic expressions",
    grade8: "Simplify literal fractions, reduce to common denominator, operate on fractional expressions, and reduce complex fractions.",
    grade9: "Find the domain of a rational expression, simplify it, and solve equations involving rational algebraic expressions.",
    grade10: "Reuse factorization and denominator restrictions inside higher algebra and function work.",
    prerequisites: "Numerical fractions, factorization, algebraic expressions",
    linked: "Equations, functions, graphical solution work",
    notes: "Grade 10 plans do not isolate this as a separate chapter but it remains a support skill."
  },
  {
    family: "Equations and inequalities",
    topic: "Linear, product-form, radical, and rational solving",
    grade8: "Solve product-form equations, equations reducible to P(x)=0 or P(x)=m, and first-degree inequalities in one variable.",
    grade9: "Solve first-degree inequalities, interpret solutions on a number line, and solve first-degree equations arising from polynomial or rational contexts.",
    grade10: "Solve linear equations with parameters, equations involving absolute value or radicals, and linear inequalities with absolute value or system form.",
    prerequisites: "Expression manipulation, zero-product rule, order on numbers",
    linked: "Systems, functions, graphical solving",
    notes: "Grade 10 plan labels one item as second degree under linear inequalities; keep for local adjustment if needed."
  },
  {
    family: "Systems and graphical solving",
    topic: "Systems of equations, function graphs, graphical equations and inequalities",
    grade8: "No dedicated chapter; build readiness through coordinate plotting and line recognition parallel to axes.",
    grade9: "Solve systems of two equations by elimination, substitution, comparison, or graphically, including word problems and special cases.",
    grade10: "Work with functions graphically, solve f(x)=0, f(x)=a, f(x)=g(x), and related inequalities by graph.",
    prerequisites: "Equations, coordinates, algebraic interpretation",
    linked: "Lines in coordinate plane, modeling, analysis",
    notes: "Good place to split Grade 8 into review practice while Grades 9-10 extend."
  },
  {
    family: "Functions and proportional representation",
    topic: "Proportion, linear relation, function idea",
    grade8: "Recognize direct proportion, calculate the fourth proportional, and use percent in problems.",
    grade9: "Identify proportional sequences, coefficient of proportionality, table/algebraic/graphical representations, and percent applications.",
    grade10: "Define a function, determine its domain, parity, monotonicity, extrema, and compare graphs.",
    prerequisites: "Fractions, ratio sense, coordinate plotting",
    linked: "Lines, systems, modeling, graphical solving",
    notes: "This family evolves from proportional thinking to analysis."
  },
  {
    family: "Coordinate geometry",
    topic: "Plotting, midpoint, distance, analytic conditions",
    grade8: "Plot points, compute midpoint and distance, identify a triangle by side lengths, and recognize lines parallel to coordinate axes.",
    grade9: "Use coordinates to study triangles and circles, then move to line equations, slopes, intercepts, parallelism, perpendicularity, and intersection.",
    grade10: "Formalize frames of reference, vector coordinates, analytic collinearity, and multiple forms of straight-line equations.",
    prerequisites: "Number pairs, length, Pythagorean reasoning",
    linked: "Functions, systems, vectors, circle geometry",
    notes: "A clean vertical progression across all three grades."
  },
  {
    family: "Quadrilaterals and midpoint geometry",
    topic: "Parallelogram family, trapezoid, midpoint theorem",
    grade8: "Study parallelogram, rectangle, rhombus, square, their properties, symmetry, and area; apply midpoint theorem in triangle and trapezoid.",
    grade9: "Use quadrilateral and triangle properties in proofs and in equation-building contexts; review many Grade 7-8 theorems.",
    grade10: "Reuse midpoint and center-of-gravity relations inside vector and coordinate settings.",
    prerequisites: "Angles, congruence, segment properties",
    linked: "Vectors, analytic geometry, proof",
    notes: "This is a geometry backbone rather than a single Grade 9-10 chapter."
  },
  {
    family: "Circle geometry",
    topic: "Circles, tangents, arcs, inscribed angles, loci",
    grade8: "Study relative position of two circles, central and inscribed angles, arc length, sector area, and angle relations with secants and tangents.",
    grade9: "Study line-circle positions, tangent construction and proof, simple cyclic configurations, and loci.",
    grade10: "Reuse circle references inside trigonometric circle work.",
    prerequisites: "Basic circle vocabulary, angle measure",
    linked: "Trigonometry, analytic geometry, proof",
    notes: "Grade 10 shifts from Euclidean circle geometry toward trigonometric circle."
  },
  {
    family: "Right-triangle geometry and trigonometry",
    topic: "Pythagoras, special right triangles, trigonometric ratios",
    grade8: "Use Pythagoras' theorem, converse-style triangle recognition, right-triangle properties, and special cases like right isosceles and semi-equilateral triangles.",
    grade9: "Define and apply sine, cosine, tangent in a right triangle, use remarkable angles, key identities, and slope-angle connection.",
    grade10: "Extend to degree/radian measure, trigonometric circle, signs by quadrant, remarkable arcs, and reduction formulas.",
    prerequisites: "Triangle vocabulary, ratio sense, square roots",
    linked: "Lines in the plane, functions, vectors",
    notes: "Another strong mixed-grade ladder with a very natural escalation."
  },
  {
    family: "Vectors",
    topic: "Geometric vectors, operations, coordinates, scalar product",
    grade8: "No dedicated vector chapter in the annual plan.",
    grade9: "Introduce vector meaning, translation, equal and opposite vectors, sum, Chasles' rule, coordinates of a vector, and point location through vector relation.",
    grade10: "Develop vector multiplication by a real number, analytic coordinates, collinearity, line work, and scalar product with orthogonality, norm, distance to a line, and angle between vectors.",
    prerequisites: "Segments, direction, midpoint, coordinates",
    linked: "Coordinate systems, straight lines, geometry proofs",
    notes: "Grade 9 note explicitly says translation/vector meaning was suspended earlier."
  },
  {
    family: "Sets and absolute value",
    topic: "Set language, intervals, absolute value",
    grade8: "Implicit preparation through number sets and inequality representation.",
    grade9: "Use number-set classification and inequality solution sets, but not a separate set-theory chapter.",
    grade10: "Characterize sets and subsets, complement, union, intersection, diagrams, intervals, absolute value, midpoint and radius of an interval, and solution sets such as |x|=a.",
    prerequisites: "Number classification, inequality notation",
    linked: "Functions, equations, real-number reasoning",
    notes: "Primarily Grade 10, but useful as a teacher-organization layer in mixed groups."
  }
];

const teachingRows = [
  {
    cluster: "Powers, radicals, and real numbers",
    opening: "Start with powers as repeated multiplication, then shift to inverse ideas through square roots and the need for larger number sets.",
    grade8: "Teach integer powers, powers of 10, scientific notation, and simple square-root meaning.",
    grade8Practice: "After basic power laws and a few direct radical examples.",
    grade9: "Extend to rational, irrational, and real numbers; radical operations; conjugates; rationalization.",
    grade9Practice: "After students can simplify and compare real-number forms.",
    grade10: "Formalize nth roots, real powers, and equations involving powers.",
    grade10Practice: "Mixed symbolic and equation-based exercises.",
    mm: "Short power drill, then radical simplification and real-number classification",
    notes: "A high-value opening cluster for the year."
  },
  {
    cluster: "Algebraic expressions and factorization",
    opening: "Launch from shared language: term, factor, product, expansion, reduction, and why the same expression can appear in several forms.",
    grade8: "Use remarkable identities and common-factor factorization on accessible expressions.",
    grade8Practice: "After the first identity models and one factoring pattern per type.",
    grade9: "Move to polynomial operations, expression value, and roots as solutions of polynomial equations.",
    grade9Practice: "After factor form and root meaning are both established.",
    grade10: "Add degree, polynomial division, systematic factorization, and root-factor connection.",
    grade10Practice: "Longer algebra chains and root-testing tasks.",
    mm: "Identity practice first, then mixed expand-factor-recognize sets",
    notes: "Probably the strongest mixed-grade chapter family."
  },
  {
    cluster: "Fractions to rational expressions",
    opening: "Start from the idea that structure matters: numerical fractions, literal fractions, then rational algebraic expressions.",
    grade8: "Simplify and operate on literal fractions, including complex fractions.",
    grade8Practice: "After denominator factoring and common-denominator review.",
    grade9: "Add domain restrictions, simplification conditions, and rational equations.",
    grade9Practice: "Once excluded values and simplification are secure.",
    grade10: "Reuse within broader algebra and function tasks rather than as a separate opening chapter.",
    grade10Practice: "Selective support exercises tied to equations or graphs.",
    mm: "Factor-first fraction set, then rational-expression equation set",
    notes: "Useful for staggered review because Grades 9-10 benefit from Grade 8 fluency."
  },
  {
    cluster: "Equations and inequalities",
    opening: "Present equation solving as preserving truth, then contrast it with inequality solving and sign interpretation.",
    grade8: "Work through zero-product equations, simple reducible equations, and first-degree inequalities.",
    grade8Practice: "After students can isolate the unknown or split product cases.",
    grade9: "Extend to word problems, interval-style interpretation, and first-degree inequalities on the axis.",
    grade9Practice: "After text-to-symbol translation is modeled.",
    grade10: "Add parameter cases, absolute value, radicals, and more formal inequality families.",
    grade10Practice: "Case-based solving and discussion exercises.",
    mm: "Direct solve set, then translation and sign-interpretation set",
    notes: "Keep the common opening procedural and compact."
  },
  {
    cluster: "Proportion, linear relation, and functions",
    opening: "Begin with two quantities varying together, then show table, formula, and graph as three views of the same relation.",
    grade8: "Direct proportion, fourth proportional, and percent basics.",
    grade8Practice: "Once the multiplicative constant is identified clearly.",
    grade9: "Coefficient of proportionality, table/algebraic/graphical representation, and price applications.",
    grade9Practice: "After one full worked example across the three representations.",
    grade10: "Generalize to functions, domain, parity, monotonicity, extrema, and graphical solving.",
    grade10Practice: "Graph reading, comparison, and sign tasks.",
    mm: "Table-to-graph tasks, then function-reading sets",
    notes: "This cluster links arithmetic thinking to analysis."
  },
  {
    cluster: "Coordinate geometry and straight lines",
    opening: "Use the coordinate plane as a common language for points, lengths, and relations between figures.",
    grade8: "Plot points, midpoint, distance, triangle nature, and lines parallel to axes.",
    grade8Practice: "After midpoint and distance formulas are stabilized.",
    grade9: "Move to slope, intercepts, line equations, parallel/perpendicular lines, and intersection.",
    grade9Practice: "Once students can read and write a line in at least one form.",
    grade10: "Introduce frames of reference, vector coordinates, and Cartesian versus parametric equations of lines.",
    grade10Practice: "Equation conversion and line-family exercises.",
    mm: "Plot-midpoint-distance set, then slope-line-equation progression",
    notes: "Very suitable for board work that branches naturally by grade."
  },
  {
    cluster: "Quadrilaterals, midpoint theorem, and geometric structure",
    opening: "Start from coded figures and shared properties: parallel, perpendicular, equal sides, diagonals, symmetry.",
    grade8: "Parallelogram, rectangle, rhombus, square, midpoint theorem, trapezoid, and area.",
    grade8Practice: "After each figure is defined by one property map and one proof pattern.",
    grade9: "Reuse these properties in proof, classification, and equation-building contexts.",
    grade9Practice: "Once students can justify with properties rather than only observe.",
    grade10: "Connect midpoint and center ideas to vector and coordinate reasoning.",
    grade10Practice: "Analytic or vector-based geometry tasks.",
    mm: "Property-recognition set, then proof and coded-figure set",
    notes: "Best taught as a geometry family instead of separate isolated chapters."
  },
  {
    cluster: "Circle geometry",
    opening: "Common launch through circle vocabulary, then move from visible configurations to theorem-based angle relations.",
    grade8: "Relative position of circles, central and inscribed angles, arc length, sector area, secants, and tangents.",
    grade8Practice: "After angle-arc relationships are established with diagrams.",
    grade9: "Tangents to circles, line-circle positions, cyclic configurations, and loci.",
    grade9Practice: "Once the tangent property and one converse-style proof are modeled.",
    grade10: "Reuse the circle as the setting for trigonometric-circle ideas.",
    grade10Practice: "Targeted extension rather than a separate full geometry chapter.",
    mm: "Diagram interpretation set, then proof-based angle and tangent set",
    notes: "Keep diagrams persistent on the board while branching by grade."
  },
  {
    cluster: "Right triangle and trigonometry",
    opening: "Launch from side-length relations in right triangles, then move to ratio language and finally to the unit-circle viewpoint.",
    grade8: "Pythagoras, converse use, right-triangle properties, and special right triangles.",
    grade8Practice: "After one direct side-finding pattern and one recognition pattern.",
    grade9: "Sine, cosine, tangent, remarkable angles, identities, and slope-angle relation.",
    grade9Practice: "Once ratio meaning is stable and calculator use is demonstrated.",
    grade10: "Radian measure, trigonometric circle, signs, trigonometric lines, and reduction formulas.",
    grade10Practice: "Arc-based and formula-based exercises.",
    mm: "Right-triangle computation set, then trig-ratio and remarkable-angle set",
    notes: "A natural sequential climb from concrete to abstract."
  },
  {
    cluster: "Vectors",
    opening: "Present directed movement first: same direction, same length, same sense, then build operations from motion and geometry.",
    grade8: "No dedicated vector lesson; use this stage as guided review or reinforcement on midpoint, translation language, and coordinates.",
    grade8Practice: "Immediately after a short review task is assigned.",
    grade9: "Define vectors, equality, opposites, sum, Chasles' rule, coordinates, translation, and vector-based point location.",
    grade9Practice: "After geometric construction and one coordinate example.",
    grade10: "Extend to scalar multiplication, analytic collinearity, and scalar product applications.",
    grade10Practice: "Dot product, orthogonality, angle, and distance tasks.",
    mm: "Construction set first, then coordinate/vector relation set",
    notes: "Grade 8 becomes the review block while Grades 9-10 receive the new content."
  },
  {
    cluster: "Sets, intervals, and absolute value",
    opening: "Start with number classification and the idea of distance on the number line.",
    grade8: "Use number-set language informally through inequalities and square-root work.",
    grade8Practice: "Short classification and number-line review tasks.",
    grade9: "Reinforce set-of-solutions language while solving inequalities and real-number classification tasks.",
    grade9Practice: "After interval-style reading is refreshed.",
    grade10: "Formal sets, subset operations, intervals, and absolute-value solution sets.",
    grade10Practice: "Set notation and interval interpretation tasks.",
    mm: "Classification and interval tasks, then absolute-value solving set",
    notes: "This is mostly a Grade 10 extension cluster."
  }
];

const trackingRows = [
  {
    topic: "Powers and notation",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Real numbers and radicals",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Algebraic expressions and factorization",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Fractions and rational expressions",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Equations and inequalities",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Proportion and functions",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Coordinate geometry and lines",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Quadrilaterals and midpoint geometry",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Circle geometry",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Right triangle and trigonometry",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Vectors",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  },
  {
    topic: "Sets, intervals, and absolute value",
    g8: "No",
    g9: "No",
    g10: "No",
    review: "No",
    notes: "Ready for planning"
  }
];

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

function renderProgression() {
  const body = document.getElementById("progression-body");
  progressionRows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.append(
      makeCell(row.family),
      makeCell(row.topic),
      makeCell(row.grade8),
      makeCell(row.grade9),
      makeCell(row.grade10),
      makeCell(row.prerequisites),
      makeCell(row.linked),
      makeCell(row.notes)
    );
    body.appendChild(tr);
  });
}

function renderTeaching() {
  const body = document.getElementById("teaching-body");
  teachingRows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.append(
      makeCell(row.cluster),
      makeCell(row.opening),
      makeCell(row.grade8),
      makeCell(row.grade8Practice),
      makeCell(row.grade9),
      makeCell(row.grade9Practice),
      makeCell(row.grade10),
      makeCell(row.grade10Practice),
      makeCell(row.mm),
      makeCell(row.notes)
    );
    body.appendChild(tr);
  });
}

function renderTracking() {
  const body = document.getElementById("tracking-body");
  trackingRows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.append(
      makeCell(row.topic),
      makeStatusCell(row.g8),
      makeStatusCell(row.g9),
      makeStatusCell(row.g10),
      makeStatusCell(row.review),
      makeCell(row.notes)
    );
    body.appendChild(tr);
  });
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-button");
  const panels = document.querySelectorAll(".panel");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.tab;

      buttons.forEach((item) => item.classList.remove("is-active"));
      panels.forEach((panel) => panel.classList.remove("is-active"));

      button.classList.add("is-active");
      document.getElementById(target).classList.add("is-active");
    });
  });
}

renderProgression();
renderTeaching();
renderTracking();
setupTabs();
