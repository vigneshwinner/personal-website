/* =========================================================================
   CONTENT — the only file you edit to update the site.
   Every section renders from these arrays.

   Structure follows a stage playbill: acts, scenes, and a cast of roles.
   EXPERIENCE is ordered newest-first; the marker color of each role is
   derived from its position, so adding a job at the top just works.
   ========================================================================= */

export const PROFILE = {
  name: "Vignesh Winner",
  initials: "VW",
  photo: "/profile/profile.png",
  billing: "B.S. COMPUTATIONAL ENGINEERING · B.S. MATHEMATICS · UT AUSTIN",
  resume: "/resume/Vignesh_Winner_Resume.pdf",
};

/* `icon` picks the glyph drawn in index.astro. */
export const CONTACT = [
  { icon: "mail", label: "Email", href: "mailto:vigneshwinner@utexas.edu" },
  { icon: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/vigneshwinner" },
  { icon: "github", label: "GitHub", href: "https://github.com/vigneshwinner" },
];

export const EDUCATION = {
  slug: "THE UNIVERSITY OF TEXAS AT AUSTIN",
  school: "The University of Texas at Austin",
  meta: "Austin, TX",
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
  "Probability/Statistics", "Stochastic Processes", "Predictive Analytics",
  "Game Theory", "Time Series/Regression", "Linear Algebra/Matrix Theory",
  "Multivariable Calculus", "Real Analysis", "Macro/Microeconomics",
  "Computational Programming", "Software Engineering/Design", "Engineering Computation",
  "Scientific Computation", "Scientific Engineering", "Computational Fluid Dynamics",
  "Computational Methods for Structural Analysis",
];

/* Newest first. The marker beside each role is inked from the bottom up at
   render time: the earliest role prints faintest, the current one strongest. */
export const EXPERIENCE = [
  {
    slug: "BP — SUPPLY, TRADING & SHIPPING",
    role: "Quantitative Analyst Intern",
    org: "bp — Supply, Trading & Shipping",
    period: "May 2026 — August 2026",
    tags: ["Dataiku", "Power BI", "OLS", "Jenkins", "Backtesting"],
    bullets: [
      "Developed 5 Python-based OLS and time-series fair value models across multiple low-carbon products, translating regulatory, supply-demand, compliance, and fuel-market fundamentals into pricing signals that supported $5M+ in trading decisions.",
      "Built a Power BI dashboard used by 20+ traders and analysts, centralizing fair values, model decompositions, coefficients, and market drivers while saving 2–3 hours of analysis per week.",
      "Backtested systematic trading strategies using model-derived pricing signals across 10+ years of historical data, achieving 27% annualized return and a 1.3 Sharpe ratio under out-of-sample and regime-based validation.",
      "Engineered end-to-end Dataiku pipelines for data ingestion and feature engineering through model validation and production deployment via Jenkins.",
      "Gained cross-commodity exposure to crude and refined products through strategy reviews, trading simulations, and real-world case exercises.",
    ],
  },
  {
    slug: "TEXAS MARKETRICS",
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
    slug: "GRADESOAR",
    role: "Software Engineering Intern",
    org: "Gradesoar",
    period: "May 2025 — August 2025",
    tags: ["Next.js", "React", "MongoDB", "REST"],
    bullets: [
      "Architected and shipped 6 full-stack production features in Next.js and React, including reusable question-bank and course-creation systems used by thousands of students and instructors.",
      "Optimized RESTful APIs, MongoDB schemas, and data-access patterns across assignment and curriculum workflows, reducing retrieval latency by approximately 24%.",
      "Strengthened platform reliability through backend routing, validation, and automated testing, increasing test coverage by 80% and reducing production defects by 15%.",
    ],
  },
  {
    slug: "TEXAS ENERGY TRADING",
    role: "Quantitative Trading Lead",
    org: "Texas Energy Trading",
    period: "January 2025 — Present",
    current: true,
    tags: ["N-BEATS", "NeuralForecast", "EIA API", "Arbitrage"],
    bullets: [
      "Built an N-BEATS forecasting model using NeuralForecast, pandas, and EIA API pipelines to predict WTI crude oil futures 3 months ahead.",
      "Designed a multi-leg arbitrage strategy for a case competition using WTI/WTS spreads, contango futures, and pipeline congestion to optimize margins.",
      "Led analyst training, case competitions, and trading-firm events while developing curriculum in derivatives pricing, energy fundamentals, and machine-learning applications to trading.",
    ],
  },
  {
    slug: "TEXAS SPACECRAFT LABORATORIES",
    role: "Flight Dynamics Lead",
    org: "Texas Spacecraft Laboratories",
    period: "August 2024 — May 2026",
    tags: ["ANSYS STK", "Python", "GNSS", "ADCS"],
    bullets: [
      "Led CubeSat mission analysis in ANSYS STK and Python across imaging, communications, sensor placement, and constraints within orbital configurations.",
      "Conducted orbital trade studies comparing 500 km 28.5° and Sun-Synchronous (97°) profiles, finding 82% greater cumulative annual downlink time for the 28.5° orbit and identifying a −105° YPR star tracker mounting configuration achieving 0% obscuration.",
      "Owned GNSS and ADCS subsystem testing, including OEM7600 receiver validation, pointing budgets, deorbit simulations, and interference analysis.",
    ],
  },
  {
    slug: "LONGHORN RACING SOLAR",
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
   curve behind the work. `github` — paste a repo URL to make the card a link;
   leave it empty and the card stays plain text. */
export const PROJECTS = [
  {
    name: "Weather-Signal Commodity Forecasting",
    period: "Fall 2025",
    curve: true,
    github: "https://github.com/vigneshwinner/TET-Weather",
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
    github: "https://github.com/AugustG123/Trading-Project",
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
    github: "https://github.com/vigneshwinner/tax-deductibility-classifier",
    tags: ["Flask", "scikit-learn", "TF-IDF"],
    bullets: [
      "Built and deployed a Flask-based ML pipeline using pandas and scikit-learn to classify tax-deductible purchase transactions with 89% accuracy.",
      "Engineered a TF-IDF feature extraction process and trained a logistic regression model with confidence scoring and reasoning logic for classifications.",
    ],
  },
  {
    name: "Space Launch Analytics API",
    period: "Spring 2025",
    github: "https://github.com/wxssbxss0/space_launches",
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
  github: "https://github.com/vigneshwinner/rehearse.ai",
  tags: ["LLM", "Flask", "Redis", "Docker"],
  bullets: [
    "Developed an LLM-powered web app that analyzes uploaded scripts, infers character intent, and generates adaptive scene prompts for actor feedback.",
    "Built a real-time speech analysis pipeline to evaluate tone, pitch, pacing, and emotional delivery using voice-processing libraries.",
    "Engineered backend infrastructure using Flask, Redis, and Docker Compose for low-latency inference and production-ready deployment.",
  ],
};

// Each one prints a drawn seal; `mark` is the two or three letters inside it.
// Logos live in images/certificates/ and are served from /certificates/.
// `mark` is the text tile shown if a logo file ever goes missing.
export const CERTIFICATIONS = [
  { name: "Columbia Financial Engineering & Risk Management", issuer: "Columbia", mark: "CFE" },
  { name: "Dataiku Advanced Designer", issuer: "Dataiku", mark: "ADV", img: "/certificates/dataiku_logo.jpg" },
  { name: "Dataiku Core Designer", issuer: "Dataiku", mark: "CORE", img: "/certificates/dataiku_logo.jpg" },
  { name: "IBM Data Science", issuer: "IBM", mark: "IBM", img: "/certificates/ibm_logo.png" },
  { name: "Google Data Analytics", issuer: "Google", mark: "GA", img: "/certificates/google_logo.jpg" },
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "C/C++", "Java", "JavaScript", "MATLAB", "SQL", "R", "Ruby", "HTML/CSS"] },
  { group: "Web & Backend", items: ["React", "Next.js", "Node.js", "Flask", "MongoDB", "Redis", "REST APIs"] },
  { group: "Infrastructure", items: ["Docker", "Docker Compose", "Kubernetes", "Jenkins", "Linux", "Git", "TACC"] },
  { group: "Quant & Data", items: ["Dataiku", "Bloomberg", "Kpler", "Enverus", "Power BI"] },
  { group: "Simulation & CAD", items: ["ANSYS", "OpenFOAM", "Abaqus", "SOLIDWORKS", "Simulink", "Ansys STK"] },
];

export const AWARDS = [
  "Eagle Scout",
  "Survivor Texas (S7) Winner",
  "2nd Degree Black Belt",
  "National Qualifier — Duet Scene & Solo Monologue Acting",
];

export const INTERESTS = [
  "Theatre/Acting", "Speedcubing", "Ultimate Frisbee", "Biking to Alaska",
  "Derivatives Trading", "Poker", "Codenames", "Charlotte/Kansas City Sports",
  "Theta Tau", "Delta Epsilon Psi",
];

/* The scene list. `act` is the roman numeral shown in the rail. */
export const NAV = [
  { id: "opening", act: "—", label: "Opening Titles" },
  { id: "act-i", act: "I", label: "Training" },
  { id: "act-ii", act: "II", label: "The Roles" },
  { id: "act-iii", act: "III", label: "The Projects" },
  { id: "act-iv", act: "IV", label: "The Craft" },
  { id: "end-credits", act: "—", label: "End Credits" },
];
