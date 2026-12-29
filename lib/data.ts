export const site = {
  name: "Murodjon Berdimurodov",
  shortName: "Murodjon B.",
  role: "Financial Data Analyst",
  email: "murodjonberdimurodov123@gmail.com",
  linkedin: "https://www.linkedin.com/in/murodjonberdimurodov/",
  github: "https://github.com/smb202",
  location: "Giessen, Hesse, Germany",
  languages: "English · Russian · Uzbek · German",
  url: "https://murodjonberdimurodov.xyz",
  description:
    "Financial Data Analyst specializing in SQL, Python, Power BI, and econometric modeling — bridging banking domain expertise with data-driven decision-making.",
  intro:
    "Finance professional with 2+ years of banking experience in trade finance, international transactions, and regulatory compliance — now specializing in financial data analytics. I combine an MSc in Economics of Global Risk with hands-on data science work, applying SQL, Python, Power BI, and econometric modeling to solve problems in the financial sector. Bloomberg-certified, with a track record of bridging banking domain expertise and quantitative analysis into data-driven decisions.",
  subtitles: [
    "Financial Data Analyst",
    "MSc Economics of Global Risk",
    "SQL · Python · Power BI · Econometrics",
    "Bloomberg-certified",
  ],
};

export const tickerStats = [
  { label: "BANKING EXP", value: "2+ YRS", delta: "▲" },
  { label: "DEGREE", value: "MSC ECON — GLOBAL RISK", delta: "●" },
  { label: "BLOOMBERG", value: "BMC CERTIFIED", delta: "▲" },
  { label: "SQL", value: "POSTGRES / MYSQL", delta: "●" },
  { label: "PYTHON", value: "PANDAS / NUMPY", delta: "▲" },
  { label: "BI", value: "POWER BI / DAX", delta: "●" },
  { label: "AUTOMATION", value: "POWER AUTOMATE / AI AGENTS", delta: "▲" },
  { label: "ECONOMETRICS", value: "VAR / OLS / STATA", delta: "▲" },
  { label: "LANGUAGES", value: "EN · RU · UZ · DE", delta: "●" },
  { label: "BASE", value: "GIESSEN, DE", delta: "●" },
];

export { projects, type Project, type Flow } from "./projects";

export const skills = [
  {
    group: "Automation & AI",
    items: [
      "Process Automation (Power Automate, Power Platform)",
      "AI Agents & LLM Integration (Copilot, Claude, Gemini)",
      "Workflow & Approval Design",
      "SharePoint",
    ],
  },
  {
    group: "Data & Analytics",
    items: [
      "SQL (PostgreSQL, MySQL)",
      "Python (Pandas, NumPy)",
      "Power BI / DAX",
      "dbt",
      "Microsoft Fabric",
      "Excel (Advanced)",
      "Data Visualization",
    ],
  },
  {
    group: "Finance & Banking",
    items: [
      "Trade Finance / Letters of Credit",
      "KYC / AML Compliance",
      "Sanctions Screening (OFAC/EU)",
      "Financial Modeling",
      "Bloomberg Terminal",
      "Transaction Banking",
    ],
  },
  {
    group: "Research & Methods",
    items: [
      "Econometrics (VAR, OLS)",
      "Stata",
      "Financial Risk Analysis",
      "Time-Series Analysis",
      "Database Design / RDBMS",
      "Statistical Modeling",
    ],
  },
];

export const certifications = [
  "Bloomberg Market Concepts (BMC) — Bloomberg",
  "Bloomberg Finance Fundamentals — Bloomberg",
  "dbt Fundamentals — dbt Labs",
  "Microsoft Fabric — Udemy",
  "Data Analyst in Power BI — DataCamp",
  "SQL Certifications (Database Design, Data Manipulation, Relational Databases) — DataCamp",
  "SQL Certificate — HackerRank",
  "IELTS Academic — Band 7.5 — British Council",
];

export const languages = [
  "English (Full Professional — IELTS 7.5)",
  "Russian (Full Professional)",
  "Uzbek (Native)",
  "German (Intermediate)",
];

export const education = [
  {
    period: "Sep 2024 – Present",
    school: "Justus Liebig University Giessen",
    degree: "MSc in Economics of Global Risk — Applied Economics",
    detail:
      "Focus: financial risk modeling, inflation dynamics, applied econometrics. Tools: Python, Stata, Bloomberg Terminal.",
  },
  {
    period: "2020 – 2024",
    school: "Westminster International University in Tashkent",
    degree: "BSc in Economics and Finance — Upper Second Class Honors (2:1)",
    detail:
      "UK-accredited curriculum (University of Westminster, London). Coursework: Financial Economics, Econometrics, Corporate Finance, Investment Analysis.",
  },
];

export const experience = [
  {
    period: "Oct 2026 – Apr 2027",
    role: "Intern — Regulatory Correspondence and Compliance",
    org: "Clearstream Luxembourg (Deutsche Börse Group) · Luxembourg",
    points: [
      "Supported the consolidation of internal stakeholder input for communications with supervisory authorities including CSSF, ESMA and the Central Bank of Luxembourg.",
      "Coordinated the reception of internal information, organised workshops and conducted quality assessments on submissions to regulators.",
      "Ensured timely submission of reports, surveys and regulatory materials in accordance with defined deadlines.",
      "Updated and maintained internal tracking and information management systems following established procedures.",
      "Monitored uniformity and consistency of external communications and regulatory commitments.",
      "Prepared analytical materials, presentations and meeting minutes for engagements with internal and external partners.",
    ],
  },
  {
    period: "Mar 2026 – Sep 2026",
    role: "Data Science & Reporting Intern",
    org: "FZD Global GmbH · Heidelberg, Germany",
    points: [
      "Built and maintained interactive Power BI dashboards and management reports, translating raw operational and financial data into actionable insights for senior stakeholders.",
      "Wrote and optimized SQL queries to extract, transform, and validate data, supporting recurring reporting workflows and ad hoc analytical requests.",
      "Applied dbt for data transformation and modeling within the analytics pipeline, ensuring reproducibility and version control of data logic.",
      "Used Microsoft Fabric to build and manage end-to-end data pipelines, integrating and centralizing data sources for streamlined analytics and reporting.",
      "Collaborated cross-functionally to define KPIs and automate manual data processes, improving turnaround time on deliverables.",
    ],
  },
  {
    period: "May 2025 – Oct 2026",
    role: "Research Assistant — Applied Economics",
    org: "Justus Liebig University Giessen · Giessen, Germany",
    points: [
      "Conducted quantitative research on inflation dynamics and financial risk using VAR and OLS regression methods.",
      "Developed and executed statistical models in Python and Stata over macroeconomic and financial time-series datasets.",
      "Prepared data visualizations, regression tables, and research summaries for faculty working papers and presentations.",
      "Collected and cleaned data from central bank databases, World Bank, and Bloomberg Terminal for analytical reproducibility.",
    ],
  },
  {
    period: "May 2024 – Sep 2024",
    role: "Leading Expert — Transaction Department",
    org: "Xalq Banki (People's Bank of Uzbekistan) · Tashkent, Uzbekistan",
    points: [
      "Managed end-to-end processing of international payment transactions across correspondent banking networks with a zero-violation compliance record.",
      "Verified cross-border transfers against OFAC/EU/UN sanctions lists and KYC/AML requirements.",
      "Initiated and led implementation of an electronic documentation system, reducing manual processing time and improving audit traceability.",
    ],
  },
  {
    period: "Sep 2022 – Aug 2023",
    role: "Trade Finance Specialist",
    org: "Asakabank · Tashkent, Uzbekistan",
    points: [
      "Processed and structured trade finance instruments — letters of credit, bank guarantees, documentary collections — for corporate and institutional clients.",
      "Coordinated international grant disbursement and investment workflows with EBRD and the Asian Development Bank.",
      "Served as primary point of contact for trade finance clients across the full transaction lifecycle.",
    ],
  },
  {
    period: "May 2021 – Sep 2021",
    role: "Information Technology Intern",
    org: "Asakabank · Tashkent, Uzbekistan",
    points: [
      "Monitored performance and stability of core banking software across branches, supporting reduced system downtime.",
      "Participated in User Acceptance Testing (UAT) for new banking software releases.",
      "Wrote basic SQL queries to pull and cross-check account records for the IT team's daily monitoring reports.",
      "Maintained Excel trackers for logging system incidents and test results across branches.",
      "Helped write scripts to automate repetitive data-checking tasks, under guidance from senior IT staff.",
    ],
  },
];
