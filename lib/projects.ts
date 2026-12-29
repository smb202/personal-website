/** A left-to-right process: each stage holds one or more boxes. */
export type Flow = { label?: string; stages: { title: string; boxes: string[] }[] };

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
  sample?: { title: string; note: string; code: string };
  featured?: boolean;
  /** Drawn from the case study itself. A diagram, never a product screenshot. */
  flows: Flow[];
};

export const projects: Project[] = [
  {
    slug: "aml-transaction-monitoring-lakehouse",
    period: "2026 – Ongoing",
    title: "AML / Transaction Monitoring Lakehouse",
    sector: "Self-initiated, synthetic data",
    summary:
      "A transaction-monitoring prototype that looks for smurfing, layering and structuring, and checks names against live OFAC, EU and UN sanctions lists. Self-initiated, built on synthetic data.",
    tags: ["Python", "SQL", "Microsoft Fabric", "Power BI"],
    problem:
      "Laundering patterns such as smurfing, layering and structuring only show up across many transactions, and real transaction data cannot be shared publicly. This self-initiated project uses IBM's synthetic AML dataset, where laundering cases are labelled, to build and check monitoring logic in the open.",
    approach: [
      "Loaded the synthetic transactions into a medallion lakehouse (Bronze, Silver, Gold) in Microsoft Fabric.",
      "Wrote detection logic for smurfing, layering and structuring in T-SQL and validated it against the labelled cases.",
      "Matched names against live OFAC, EU and UN sanctions lists using fuzzy matching.",
      "Built a Power BI layer for alerts and case review.",
    ],
    outcome:
      "An ongoing working prototype that runs from raw synthetic transactions to an analyst-facing alert view. It is a practice project on synthetic data and has not been used in a bank.",
    featured: true,
    sample: {
      title: "What a structuring rule looks like",
      note: "Simplified T-SQL written to explain the idea. The thresholds are examples, not the ones used in the project.",
      code: `-- Accounts with three or more payments just under 10,000 within three days
WITH near_limit AS (
  SELECT account_id, txn_date, amount
  FROM   silver.transactions
  WHERE  amount >= 8000 AND amount < 10000
),
window_start AS (
  SELECT DISTINCT account_id, txn_date FROM near_limit
)
SELECT   s.account_id,
         s.txn_date    AS window_start,
         COUNT(*)      AS payments,
         SUM(n.amount) AS total
FROM     window_start s
JOIN     near_limit n
  ON     n.account_id = s.account_id
 AND     n.txn_date  >= s.txn_date
 AND     n.txn_date  <  DATEADD(day, 3, s.txn_date)
GROUP BY s.account_id, s.txn_date
HAVING   COUNT(*) >= 3;`,
    },
    flows: [
      {
        stages: [
          { title: "Sources", boxes: ["IBM synthetic data", "OFAC / EU / UN lists"] },
          { title: "Bronze", boxes: ["Raw"] },
          { title: "Silver", boxes: ["Cleaned"] },
          { title: "Gold", boxes: ["Analytics-ready"] },
          { title: "Detection", boxes: ["T-SQL rules", "Fuzzy name match"] },
          { title: "Power BI", boxes: ["Alerts", "Case review"] },
        ],
      },
    ],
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
    featured: true,
    flows: [
      {
        stages: [
          { title: "Intake", boxes: ["Onboarding documents"] },
          { title: "SharePoint", boxes: ["Classified by metadata"] },
          { title: "Power Automate", boxes: ["Review", "Approval"] },
          { title: "Power BI", boxes: ["Throughput", "Bottlenecks"] },
        ],
      },
    ],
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
    flows: [
      {
        label: "Before",
        stages: [
          { title: "Transaction", boxes: ["Processed"] },
          { title: "Later, separately", boxes: ["Sanctions check"] },
        ],
      },
      {
        label: "After",
        stages: [
          { title: "Transaction", boxes: ["Received"] },
          { title: "Built-in screening", boxes: ["KYC", "OFAC / EU lists"] },
          { title: "Decision", boxes: ["Cleared", "Escalated"] },
          { title: "Record", boxes: ["Audit trail"] },
        ],
      },
    ],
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
    featured: true,
    flows: [
      {
        stages: [
          { title: "Source", boxes: ["Transaction exports"] },
          { title: "SQL", boxes: ["Volume", "Product mix", "Repayment"] },
          { title: "Excel", boxes: ["Recurring dashboards"] },
          { title: "Proposals", boxes: ["EBRD", "ADB"] },
        ],
      },
    ],
  },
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
    flows: [
      {
        stages: [
          { title: "Inputs", boxes: ["SharePoint", "Excel"] },
          { title: "Power Automate", boxes: ["Document routing", "Approvals", "Consolidation"] },
          { title: "AI agents", boxes: ["Copilot", "Claude", "Gemini"] },
          { title: "Output", boxes: ["Reports"] },
        ],
      },
    ],
  },
  {
    slug: "international-investment-funding-management",
    period: "Sep 2022 – Aug 2023",
    title: "International Investment & Funding Management",
    sector: "Trade Finance / International Banking",
    summary:
      "Coordinated documentation and pipeline tracking for cross-border investment and funding programs with EBRD and ADB.",
    tags: ["EBRD/ADB", "SWIFT", "Compliance", "Reporting"],
    problem:
      "Cross-border investment and grant funding with EBRD and ADB depends on complete documentation and a clear view of where each program stands, from first paperwork to disbursement.",
    approach: [
      "Coordinated the documentation for investment and funding programs with EBRD and ADB.",
      "Tracked the program pipeline through to disbursement.",
      "Handled the compliance requirements that apply to development-finance transactions.",
    ],
    outcome:
      "Documentation and pipeline status were followed in one process from preparation to disbursement.",
    flows: [
      {
        stages: [
          { title: "Preparation", boxes: ["Program documents"] },
          { title: "Compliance", boxes: ["Requirements check"] },
          { title: "Tracking", boxes: ["Pipeline status"] },
          { title: "Disbursement", boxes: ["EBRD", "ADB"] },
        ],
      },
    ],
  },
  {
    slug: "banking-software-monitoring-qa",
    period: "May 2021 – Sep 2021",
    title: "Banking Software Monitoring & QA",
    sector: "Banking / IT",
    summary:
      "Monitored core banking software across a nationwide branch network and supported pre-rollout testing of new releases.",
    tags: ["QA Testing", "Issue Tracking", "Excel", "Banking Systems"],
    problem:
      "Branches rely on core banking software all day, so instability or a faulty release reaches customers directly.",
    approach: [
      "Monitored the performance and stability of core banking software across 8 branches in central Uzbekistan.",
      "Logged system incidents and test results in Excel trackers.",
      "Took part in User Acceptance Testing of new releases, in test and production conditions, before rollout.",
    ],
    outcome:
      "Supported IT operations in reducing system downtime, and new releases were checked by users before they reached branches.",
    flows: [
      {
        label: "Monitoring",
        stages: [
          { title: "Branches", boxes: ["8 branches"] },
          { title: "Checks", boxes: ["Performance", "Stability"] },
          { title: "Tracker", boxes: ["Incidents"] },
          { title: "Follow-up", boxes: ["IT operations"] },
        ],
      },
      {
        label: "Release testing",
        stages: [
          { title: "Release", boxes: ["New version"] },
          { title: "UAT", boxes: ["Test", "Production conditions"] },
          { title: "Rollout", boxes: ["Branches"] },
        ],
      },
    ],
  },
  {
    slug: "branch-operations-process-optimization",
    period: "May 2021 – Sep 2021",
    title: "Requirements Analysis & Process Optimization for Branch Operations",
    sector: "Banking / IT — Branch Operations",
    summary:
      "Collected structured feedback from branch staff and translated it into requirement specs that improved daily banking operations.",
    tags: ["Process Analysis", "Requirements", "Stakeholder Coordination", "Excel"],
    problem:
      "Branch staff knew where daily work was slow, but that knowledge did not reach developers in a form they could build from.",
    approach: [
      "Collected structured feedback and operational requirements from branch staff.",
      "Translated the feedback into written requirement specifications.",
      "Passed the specifications to the development team and coordinated between both sides.",
    ],
    outcome:
      "The development team received written specifications grounded in how branches actually worked.",
    flows: [
      {
        stages: [
          { title: "Branch staff", boxes: ["Structured feedback"] },
          { title: "Analysis", boxes: ["Process review"] },
          { title: "Specification", boxes: ["Written requirements"] },
          { title: "Development team", boxes: ["Improvements"] },
        ],
      },
    ],
  },
];

/** How the projects page groups them. Every slug appears once. */
export const projectGroups = [
  {
    title: "Compliance and controls",
    slugs: ["aml-transaction-monitoring-lakehouse", "kyc-compliance-process-optimization"],
  },
  {
    title: "Automation",
    slugs: ["document-management-digitalization", "process-automation-power-automate-ai-agents"],
  },
  {
    title: "Trade finance and funding",
    slugs: ["trade-finance-reporting-client-analysis", "international-investment-funding-management"],
  },
  {
    title: "Banking systems",
    slugs: ["banking-software-monitoring-qa", "branch-operations-process-optimization"],
  },
].map(({ title, slugs }) => ({
  title,
  id: title.toLowerCase().replaceAll(" ", "-"),
  projects: slugs.map((slug) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) throw new Error(`Unknown project in projectGroups: ${slug}`);
    return project;
  }),
}));
