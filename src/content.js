/* =========================================================================
   CONTENT — the only file you edit to update the site.
   Every section renders from these arrays.

   Structure follows a shooting script: acts, scenes, and revision pages.
   EXPERIENCE is ordered newest-first; the revision color of each role is
   derived from its position, so adding a job at the top just works.
   ========================================================================= */

export const PROFILE = {
  name: "Vignesh Winner",
  initials: "VW",
  photo: "/profile/profile.png",
  billing: "B.S. COMPUTATIONAL ENGINEERING · B.S. MATHEMATICS · UT AUSTIN — MAY 2027",
  location: "Austin, TX",
  sides: "/resume/Vignesh_Winner_Resume.pdf",
  availability: "AVAILABLE FOR BOOKING — SUMMER 2027",
};

export const CONTACT = [
  { label: "vigneshwinner@utexas.edu", href: "mailto:vigneshwinner@utexas.edu", role: "EMAIL" },
  { label: "469-369-4441", href: "tel:+14693694441", role: "PHONE" },
  { label: "/in/vigneshwinner", href: "https://linkedin.com/in/vigneshwinner", role: "LINKEDIN" },
  { label: "/vigneshwinner", href: "https://github.com/vigneshwinner", role: "GITHUB" },
];

/* The hero. A formatted script page whose stage directions are quant output.
   type: "scene" | "action" | "character" | "paren" | "dialogue" */
export const COLD_OPEN = [
  { type: "scene", text: "INT. SUPPLY, TRADING & SHIPPING — 05:40 CT" },
  { type: "action", text: "Six screens. The forward curve is in contango. A model finishes fitting; residuals settle inside the band." },
  { type: "character", text: "Vignesh Winner" },
  { type: "paren", text: "(reading the backtest)" },
  { type: "dialogue", text: "Sharpe one-point-one. Ship it." },
  { type: "action", text: "He does not look up." },
];

/* Script revision stock, in industry order. Index 0 is the original draft. */
export const REVISIONS = [
  { label: "PRODUCTION WHITE", stock: "#F2F2EE" },
  { label: "BLUE PAGES", stock: "#B9CEDE" },
  { label: "PINK PAGES", stock: "#E9BFCB" },
  { label: "YELLOW PAGES", stock: "#E7D89B" },
  { label: "GREEN PAGES", stock: "#B7CFB7" },
  { label: "GOLDENROD PAGES", stock: "#E0A83C" },
  { label: "BUFF PAGES", stock: "#E4D6B4" },
  { label: "SALMON PAGES", stock: "#EFB9A6" },
  { label: "CHERRY PAGES", stock: "#C8455B" },
];

/* Slate log along the foot of the dark acts. Script-supervisor notation. */
export const CONTINUITY = [
  "SHARPE 1.10", "SORTINO 1.30", "OLS FAIR VALUE ×5", "XGBOOST OOS 57.8%",
  "CAGR 13.0%", "WALK-FORWARD 498 FOLDS", "ETF MEDIAN SHARPE +1.04",
  "N-BEATS WTI 3M", "MONTE CARLO 10,000 PATHS", "VaR/CVaR −5/−20/−40",
  "DOWNLINK +82%", "DRAG −12%", "GPA 3.88",
];

export const EDUCATION = {
  slug: "INT. THE UNIVERSITY OF TEXAS AT AUSTIN — 2023–2027",
  school: "The University of Texas at Austin",
  meta: "Austin, TX · Graduating May 2027",
  degrees: [
    "B.S. Computational Engineering (Honors)",
    "B.S. Mathematics — Statistics & Probability Pathway",
    "Minor in Business",
  ],
  stats: [
    { label: "GPA", value: "3.88", of: "/4.0" },
    { label: "SAT", value: "1570", of: "/1600" },
    { label: "ACT", value: "35", of: "/36" },
  ],
};

export const COURSEWORK = [
  "Software Engineering/Design", "Probability/Statistics", "Computational Programming",
  "Engineering Computation", "Scientific Computation", "Linear Algebra/Matrix Theory",
  "Scientific Engineering", "Real Analysis", "Computational Fluid Dynamics",
  "Computational Methods for Structural Analysis",
];

/* Newest first. Revision color is assigned from the bottom up at render time:
   the oldest role prints on production white, the newest on the latest stock. */
export const EXPERIENCE = [
  {
    slug: "INT. BP — SUPPLY, TRADING & SHIPPING",
    role: "Trading Analyst Intern",
    org: "bp — Supply, Trading & Shipping",
    period: "May 2026 — Present",
    current: true,
    tags: ["Dataiku", "Power BI", "OLS", "Backtesting"],
    bullets: [
      "Created and deployed a Power BI dashboard displaying model decompositions and coefficients across Low Carbon products, used daily by the trading desk.",
      "Developed 5 OLS fair value models across Biogas and Low Carbon markets — RINs, LCFS, and spread products — on the Fundamentals Modeling & Innovation team, engineering predictive features and building end-to-end Dataiku pipelines from data ingestion through production deployment.",
      "Built and backtested systematic trading strategies on pricing signals over 10-year horizons; achieved a Sharpe of ~1.1 and Sortino of ~1.3.",
      "Gained cross-desk exposure to crude oil and refined products through weekly analytics discussions, strategy reviews, trading simulations, and mock cases.",
    ],
  },
  {
    slug: "INT. TEXAS MARKETRICS — QUANT RESEARCH",
    role: "Quantitative Finance Director",
    org: "Texas Marketrics",
    period: "August 2025 — Present",
    current: true,
    tags: ["ARIMA", "CVXPY", "Monte Carlo", "VaR/CVaR"],
    bullets: [
      "Designed quant curriculum spanning Python, probability/statistics, derivatives, risk modeling, backtesting, attribution, and regime stress-testing.",
      "Built a 6-phase pipeline combining ARIMA forecasting, Markowitz optimization via CVXPY, and 10,000-path Monte Carlo simulations; stress-tested under −5%/−20%/−40% shocks with VaR/CVaR and backtested across 4 equities reporting Sharpe, Sortino, Calmar, and max drawdown.",
    ],
  },
  {
    slug: "INT. GRADESOAR — ENGINEERING",
    role: "Software Engineering Intern",
    org: "Gradesoar",
    period: "May 2025 — August 2025",
    tags: ["Next.js", "React", "MongoDB", "REST"],
    bullets: [
      "Engineered a modular question bank and course creation system in Next.js and React, shipping 6 major production features for dynamic content generation.",
      "Designed RESTful APIs with MongoDB for data storage across assignments, question metadata, and user inputs, reducing data retrieval latency by ~24%.",
      "Built full-stack JAMstack architecture across backend routing, layout logic, and unit testing frameworks to ensure seamless platform flow.",
    ],
  },
  {
    slug: "INT. TEXAS ENERGY TRADING — THE DESK",
    role: "Quantitative Trading Lead",
    org: "Texas Energy Trading",
    period: "January 2025 — Present",
    current: true,
    tags: ["N-BEATS", "NeuralForecast", "EIA API", "Arbitrage"],
    bullets: [
      "Built an N-BEATS forecasting model using NeuralForecast, pandas, and EIA API pipelines to predict WTI crude oil futures 3 months ahead.",
      "Designed a multi-leg arbitrage strategy for a case competition using WTI/WTS spreads, contango futures, and pipeline congestion to optimize margins.",
      "Coordinated case competitions, trading firm networking events, and guest speaker series while developing derivatives pricing and ML curriculum.",
    ],
  },
  {
    slug: "EXT. TEXAS SPACECRAFT LABORATORIES — LOW EARTH ORBIT",
    role: "Flight Dynamics Lead",
    org: "Texas Spacecraft Laboratories",
    period: "January 2024 — Present",
    current: true,
    tags: ["ANSYS STK", "Python", "GNSS", "ADCS"],
    bullets: [
      "Led CubeSat mission analysis in ANSYS STK and Python across imaging, communications, sensor placement, and constraints within orbital configurations.",
      "Conducted orbital trade studies comparing 500 km 28.5° and Sun-Synchronous (97°) profiles, finding 82% greater cumulative annual downlink time for the 28.5° orbit and identifying a −105° YPR star tracker mounting configuration achieving 0% obscuration.",
      "Owned GNSS and ADCS subsystem testing, including OEM7600 receiver validation, pointing budgets, deorbit simulations, and interference analysis.",
    ],
  },
  {
    slug: "EXT. LONGHORN RACING SOLAR — THE PADDOCK",
    role: "Aerodynamics Engineer — Wheel Cover Lead",
    org: "Formula SAE · Longhorn Racing Solar",
    period: "August 2023 — May 2025",
    tags: ["SolidWorks", "ANSYS CFD", "Composites"],
    bullets: [
      "Led design and simulation of aerodynamic wheel covers using SolidWorks and ANSYS CFD, resulting in a 12% drag reduction in TACC simulations.",
      "Fabricated structural components, including carbon-fiber aeroshell panels, bulkheads, and a dual-sided canopy latch to improve safety and egress speed.",
    ],
  },
];

/* Tearsheets. `curve: true` only where there is a real backtested equity
   curve behind the numbers — the others get metrics without a chart. */
export const PROJECTS = [
  {
    name: "Weather-Signal Commodity Forecasting",
    period: "Fall 2025",
    curve: true,
    metrics: [
      { label: "CAGR", value: "13.0%" },
      { label: "OOS ACC.", value: "57.8%" },
      { label: "CV FOLDS", value: "498" },
      { label: "FEATURES", value: "100+" },
    ],
    tags: ["XGBoost", "Optuna", "Walk-Forward CV", "NASA POWER"],
    bullets: [
      "Engineered 100+ features from NASA POWER weather anomalies, EIA inventory deltas, and price data to forecast weekly commodity futures returns.",
      "Led a team of 4; trained XGBoost (Optuna-tuned) on 498-fold walk-forward CV across 5 futures — Brent, Henry Hub, ERCOT, Copper, Corn — reaching 57.8% out-of-sample directional accuracy with confidence-scaled LONG/SHORT/FLAT signals under a magnitude-threshold policy.",
      "Built vectorized backtesting with transaction costs, slippage, and volatility regimes, yielding 13% CAGR and positive rolling Sharpe over 3+ years.",
    ],
  },
  {
    name: "ML-Driven ETF Signal Research System",
    period: "Spring 2026",
    curve: true,
    metrics: [
      { label: "MED. SHARPE", value: "+1.04" },
      { label: "UNIVERSE", value: "25 ETF" },
      { label: "COMBOS", value: "250" },
      { label: "SIZING", value: "½-KELLY" },
    ],
    tags: ["Alpha Research", "Purged CV", "Half-Kelly", "SHAP"],
    bullets: [
      "Engineered cross-sectional and temporal features across 25 ETFs, improving signal stability under walk-forward validation and purged CV evaluation.",
      "Identified and corrected lookahead bias inflating Sharpe to 16; validated signals across 15 ETFs with a median Sharpe of +1.04 on holdout folds.",
      "Applied Half-Kelly sizing and Benjamini-Hochberg correction across 250 model/ticker combinations with IC decay and SHAP feature diagnostics.",
    ],
  },
  {
    name: "Tax Deductibility ML Classifier",
    period: "Summer 2025",
    metrics: [
      { label: "ACCURACY", value: "89%" },
      { label: "MODEL", value: "LOGREG" },
      { label: "FEATURES", value: "TF-IDF" },
    ],
    tags: ["Flask", "scikit-learn", "TF-IDF"],
    bullets: [
      "Built and deployed a Flask-based ML pipeline using pandas and scikit-learn to classify tax-deductible purchase transactions with 89% accuracy.",
      "Engineered a TF-IDF feature extraction process and trained a logistic regression model with confidence scoring and reasoning logic for classifications.",
    ],
  },
  {
    name: "Space Launch Analytics API",
    period: "Spring 2025",
    metrics: [
      { label: "LAUNCHES", value: "4,300+" },
      { label: "CROSSOVER", value: "1995" },
      { label: "ORCHESTRATION", value: "K8s" },
    ],
    tags: ["Kubernetes", "Redis", "REST", "Flask"],
    bullets: [
      "Built a containerized Flask API with Redis to analyze 4,300+ Kaggle-based space launches via REST endpoints for timelines, maps, and sector trends.",
      "Developed a modular Kubernetes-orchestrated job queue and caching system with Redis workers for async plot generation and scalable streaming.",
      "Automated ingestion and analysis of launch data via Python requests, revealing a 1995 crossover to private missions using crossover and frequency plots.",
    ],
  },
];

/* Closes Act III. The one project where both halves of the résumé are the
   same project — rendered full width, without a metric row. */
export const CLOSER = {
  name: "Rehearse.AI",
  period: "Summer 2025",
  kicker: "THE PART THAT EXPLAINS THE REST",
  tags: ["LLM", "Flask", "Redis", "Docker"],
  bullets: [
    "Developed an LLM-powered web app that analyzes uploaded scripts, infers character intent, and generates adaptive scene prompts for actor feedback.",
    "Built a real-time speech analysis pipeline to evaluate tone, pitch, pacing, and emotional delivery using voice-processing libraries.",
    "Engineered backend infrastructure using Flask, Redis, and Docker Compose for low-latency inference and production-ready deployment.",
  ],
};

// Badge files live in images/certifications/ and are served from /certifications/.
// A missing file falls back to a text tile automatically.
export const CERTIFICATIONS = [
  { name: "Dataiku Advanced Designer", issuer: "Dataiku", img: "/certifications/dataiku-advanced-designer.png" },
  { name: "Dataiku Core Designer", issuer: "Dataiku", img: "/certifications/dataiku-core-designer.png" },
  { name: "IBM Data Science", issuer: "IBM", img: "/certifications/ibm-data-science.png" },
  { name: "Google Data Analytics", issuer: "Google", img: "/certifications/google-data-analytics.png" },
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "C/C++", "Java", "JavaScript", "MATLAB", "SQL", "R", "Ruby", "HTML/CSS"] },
  { group: "Web & Backend", items: ["React", "Next.js", "Node.js", "Flask", "MongoDB", "Redis", "REST APIs"] },
  { group: "Infrastructure", items: ["Docker", "Docker Compose", "Kubernetes", "Jenkins", "Linux", "Git", "TACC"] },
  { group: "Quant & Data", items: ["Dataiku", "Bloomberg", "Kpler", "Enverus"] },
  { group: "Simulation & CAD", items: ["ANSYS", "OpenFOAM", "Abaqus", "SOLIDWORKS", "Simulink", "Ansys STK"] },
];

export const AWARDS = [
  "Eagle Scout",
  "Survivor Texas (S7) Winner",
  "2nd Degree Black Belt",
  "National Qualifier — Duet Scene & Solo Monologue Acting",
];

export const INTERESTS = [
  "Theatre/Acting", "Speedcubing", "Ultimate Frisbee", "Derivatives Trading",
  "Poker", "Charlotte/Kansas City Sports", "Theta Tau", "Delta Epsilon Psi",
];

/* The scene list. `act` is the roman numeral shown in the rail. */
export const NAV = [
  { id: "cold-open", act: "—", label: "Cold Open" },
  { id: "act-i", act: "I", label: "Training" },
  { id: "act-ii", act: "II", label: "The Roles" },
  { id: "act-iii", act: "III", label: "The Models" },
  { id: "act-iv", act: "IV", label: "The Instrument" },
  { id: "end-credits", act: "—", label: "End Credits" },
];
