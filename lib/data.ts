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

export type Project = {
  slug: string;
  period: string;
  title: string;
  sector: string;
  summary: string;
  tags: string[];
  problem: string;
  approach: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "process-automation-power-automate-ai-agents",
    period: "Ongoing",
    title: "Process Automation with Power Automate & AI Agents",
    sector: "Operations / Process Automation",
    summary:
      "Built and deployed Power Automate workflows and AI-powered agents to streamline repetitive operational processes and accelerate reporting.",
    tags: ["Power Automate", "Power Platform", "AI Agents", "Copilot", "Claude", "Gemini", "SharePoint", "Excel"],
    problem:
      "Repetitive operational processes — document routing, approvals and cross-department data consolidation — relied on manual handling, slowing turnaround and tying up time in low-value work.",
    approach: [
      "Built and deployed workflow automations in Microsoft Power Automate to take over repetitive operational steps.",
      "Designed automated flows for document routing, approval workflows and data consolidation across departments, using SharePoint and Excel as the data layer.",
      "Integrated AI agents (Copilot, Claude, Gemini) into reporting and data processing pipelines.",
    ],
    outcome:
      "Reduced manual handling and improved turnaround time on routine processes, while AI-assisted pipelines accelerated insight generation and cut manual effort in reporting.",
  },
  {
    slug: "document-management-digitalization",
    period: "May 2024 – Sep 2024",
    title: "Document Management Digitalization",
    sector: "Banking Sector",
    summary:
      "Replaced paper-based document workflows with an electronic DMS, automating onboarding and cutting manual processing time.",
    tags: ["SharePoint", "Power Automate", "Power BI", "Excel", "MS Office"],
    problem:
      "Client onboarding and internal document handling ran on paper: physical signatures, manual filing, and no searchable record of document status. Processing was slow, error-prone, and impossible to monitor.",
    approach: [
      "Mapped the end-to-end document lifecycle and identified the manual handoffs responsible for most delays.",
      "Designed an electronic document management structure in SharePoint with metadata-driven classification.",
      "Built Power Automate flows to route documents for review and approval automatically.",
      "Created a Power BI monitoring view so management could track throughput and bottlenecks.",
    ],
    outcome:
      "Onboarding paperwork moved fully electronic, manual processing time dropped significantly, and document status became visible in real time instead of living in filing cabinets.",
  },
  {
    slug: "kyc-compliance-process-optimization",
    period: "May 2024 – Sep 2024",
    title: "KYC / Compliance Process Optimization",
    sector: "Banking Sector — Compliance",
    summary:
      "Reviewed and tightened KYC screening workflows, embedding sanctions-list checks directly into daily transaction processing.",
    tags: ["Compliance", "KYC/AML", "Sanctions Screening", "Excel", "Reporting"],
    problem:
      "KYC screening and sanctions checks (OFAC/EU lists) ran as separate, partly manual steps outside the daily transaction flow — creating compliance risk and duplicated effort.",
    approach: [
      "Audited the existing KYC screening workflow against regulatory requirements and internal policy.",
      "Embedded sanctions-list checks directly into daily transaction processing rather than as an after-the-fact review.",
      "Standardized escalation paths and documentation for flagged cases.",
      "Built structured Excel reporting so compliance officers could evidence every screening decision.",
    ],
    outcome:
      "Screening became a built-in step of transaction processing instead of a parallel task, reducing the risk of missed checks and giving the compliance team a clean audit trail.",
  },
  {
    slug: "trade-finance-reporting-client-analysis",
    period: "Sep 2022 – Aug 2023",
    title: "Trade Finance Reporting & Client Analysis",
    sector: "Trade Finance / International Banking",
    summary:
      "Built SQL-driven reporting on transaction data to surface high-performing clients and support investment proposals to EBRD and ADB.",
    tags: ["SQL", "Excel", "Dashboards", "PowerPoint", "Client Analytics"],
    problem:
      "The trade finance desk needed evidence-based client analysis to back investment proposals to development banks (EBRD, ADB) — but transaction data sat in raw exports with no systematic reporting.",
    approach: [
      "Wrote SQL queries over transaction data to segment clients by volume, product mix, and repayment behavior.",
      "Built recurring Excel dashboards tracking letter-of-credit and trade finance activity.",
      "Identified high-performing clients suitable for inclusion in funding proposals.",
      "Packaged the analysis into PowerPoint materials used in proposals to EBRD and ADB.",
    ],
    outcome:
      "Client selection for investment proposals moved from judgment calls to transaction-level evidence, strengthening the bank's case in front of EBRD and ADB.",
  },
];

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
    period: "May 2024 – Sep 2024",
    role: "Banking Operations & Compliance",
    org: "Banking Sector",
    points: [
      "Drove document management digitalization, replacing paper workflows with an electronic DMS.",
      "Optimized KYC screening, embedding sanctions-list checks into daily transaction processing.",
      "Built Power BI and Excel reporting for management oversight.",
    ],
  },
  {
    period: "Sep 2022 – Aug 2023",
    role: "Trade Finance Analyst",
    org: "International Banking",
    points: [
      "Built SQL-driven reporting on trade finance transaction data.",
      "Surfaced high-performing clients to support investment proposals to EBRD and ADB.",
      "Handled letters of credit, international transactions, and client analytics.",
    ],
  },
];
