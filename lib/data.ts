export { projects, type Project, type Flow } from "./projects";

export const site = {
  name: "Murodjon Berdimurodov",
  role: "Financial regulation and data",
  email: "murodjonberdimurodov123@gmail.com",
  linkedin: "https://www.linkedin.com/in/murodjonberdimurodov/",
  github: "https://github.com/smb202",
  location: "Giessen, Germany",
  url: "https://murodjonberdimurodov.xyz",
  headline: "I work where financial regulation meets data.",
  intro:
    "Currently in Regulatory Correspondence and Compliance at Clearstream (Deutsche Börse Group), after trade finance and payments compliance at two banks. MSc candidate in Economics of Global Risk.",
  description:
    "Regulatory correspondence and compliance at Clearstream, after trade finance and payments compliance at two banks. SQL, Python, Power BI and econometrics.",
};

export type Role = { id: string; period: string; role: string; org: string; points: string[] };

/** Each skill points at the place it was used. */
export const skills: { name: string; proof: string; href: string }[] = [
  { name: "Regulatory correspondence", proof: "Submissions to CSSF, ESMA and the Central Bank of Luxembourg, Clearstream", href: "/experience#clearstream" },
  { name: "KYC, AML and sanctions screening", proof: "Cross-border payments, Xalq Banki", href: "/projects/kyc-compliance-process-optimization" },
  { name: "Trade finance", proof: "Letters of credit and guarantees, Asakabank", href: "/experience#asakabank" },
  { name: "SQL (PostgreSQL, MySQL, T-SQL)", proof: "Client analysis for EBRD and ADB proposals", href: "/projects/trade-finance-reporting-client-analysis" },
  { name: "Power BI and DAX", proof: "More than 20 dashboards, FZD Global", href: "/experience#fzd" },
  { name: "Microsoft Fabric and dbt", proof: "Data pipelines and models, FZD Global", href: "/experience#fzd" },
  { name: "Python (pandas, NumPy)", proof: "Inflation and risk models, JLU Giessen", href: "/experience#jlu" },
  { name: "Econometrics (VAR, OLS, Stata)", proof: "Faculty working papers, JLU Giessen", href: "/experience#jlu" },
  { name: "Power Automate and SharePoint", proof: "Quarterly access revalidation, last internship", href: "/projects/process-automation-power-automate-ai-agents" },
  { name: "AI agents and LLM integration", proof: "Access revalidation report, last internship", href: "/projects/process-automation-power-automate-ai-agents" },
];

export const certifications = [
  { name: "Bloomberg Market Concepts", issuer: "Bloomberg" },
  { name: "Bloomberg Finance Fundamentals", issuer: "Bloomberg" },
  { name: "dbt Fundamentals", issuer: "dbt Labs" },
  { name: "Data Analyst in Power BI", issuer: "DataCamp" },
  { name: "SQL (database design, data manipulation, relational databases)", issuer: "DataCamp" },
];

export const languages = [
  { name: "Uzbek", level: "Native" },
  { name: "English", level: "Full professional, IELTS 7.5" },
  { name: "Russian", level: "Full professional" },
  { name: "German", level: "B1 (upper), working towards B2" },
];

export const education = [
  {
    period: "Sep 2024 – Present",
    school: "Justus Liebig University Giessen",
    degree: "MSc in Economics of Global Risk, Applied Economics",
    detail: "Financial risk modelling, inflation dynamics and applied econometrics.",
  },
  {
    period: "2020 – 2024",
    school: "Westminster International University in Tashkent",
    degree: "BSc in Economics and Finance, Upper Second Class Honours (2:1)",
    detail:
      "Degree awarded by the University of Westminster, London. Thesis: “The Impact of COVID-19 on G7 Financial Markets: Evidence from Granular Data.”",
  },
];

/** Places on the career map, in the order they happened. */
export const careerStops = [
  { place: "Tashkent", years: "2020 – 2024", text: "Economics degree, plus trade finance and payments compliance at two banks." },
  { place: "Giessen", years: "Since 2024", text: "Master’s degree, with research on inflation and financial risk." },
  { place: "Heidelberg", years: "2026", text: "Dashboards and data pipelines at FZD Global." },
  { place: "Luxembourg", years: "Since October 2026", text: "Regulatory correspondence and compliance at Clearstream." },
];

export const experience: Role[] = [
  {
    id: "clearstream",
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
    id: "fzd",
    period: "Mar 2026 – Sep 2026",
    role: "Data Science & Reporting Intern",
    org: "FZD Global GmbH · Heidelberg, Germany",
    points: [
      "Built and maintained more than 20 Power BI dashboards and management reports for department leads and senior management.",
      "Wrote and optimised SQL queries to extract, transform, and validate data, supporting recurring reporting workflows and ad hoc analytical requests.",
      "Applied dbt for data transformation and modelling within the analytics pipeline, ensuring reproducibility and version control of data logic.",
      "Built and managed end-to-end data pipelines in Microsoft Fabric, bringing separate data sources into one place.",
      "Automated a recurring report from end to end, cutting turnaround from days to the same day.",
      "Worked with teams across the company to define KPIs and reporting requirements.",
    ],
  },
  {
    id: "jlu",
    period: "May 2025 – Oct 2026",
    role: "Research Assistant — Applied Economics",
    org: "Justus Liebig University Giessen · Giessen, Germany",
    points: [
      "Conducted quantitative research on inflation dynamics and financial risk using VAR and OLS regression methods.",
      "Developed and executed statistical models in Python and Stata over macroeconomic and financial time-series datasets.",
      "Prepared data visualisations, regression tables, and research summaries for faculty working papers and presentations.",
      "Collected and cleaned data from central bank databases, World Bank, and Bloomberg Terminal for analytical reproducibility.",
    ],
  },
  {
    id: "xalq-banki",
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
    id: "asakabank",
    period: "Sep 2022 – Aug 2023",
    role: "Trade Finance Specialist",
    org: "Asakabank · Tashkent, Uzbekistan",
    points: [
      "Structured and processed about 25 long-term letters of credit, along with bank guarantees and documentary collections, for corporate and institutional clients.",
      "Coordinated international grant disbursement and investment workflows with EBRD and the Asian Development Bank.",
      "Served as primary point of contact for trade finance clients across the full transaction lifecycle.",
    ],
  },
  {
    id: "asakabank-it",
    period: "May 2021 – Sep 2021",
    role: "Information Technology Intern",
    org: "Asakabank · Tashkent, Uzbekistan",
    points: [
      "Monitored performance and stability of core banking software across 8 branches, supporting reduced system downtime.",
      "Participated in User Acceptance Testing (UAT) for new banking software releases.",
      "Wrote basic SQL queries to pull and cross-check account records for the IT team's daily monitoring reports.",
      "Maintained Excel trackers for logging system incidents and test results across branches.",
      "Helped write scripts to automate repetitive data-checking tasks, under guidance from senior IT staff.",
    ],
  },
];
