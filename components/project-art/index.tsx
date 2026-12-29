import type { ReactNode } from "react";
import { AmlTypologies } from "./AmlTypologies";
import { FundingArt, MonitoringArt, RequirementsArt, TradeFinanceArt } from "./BankingArt";
import { AutomationArt, DocumentArt, KycArt } from "./ComplianceArt";

const ART_BY_SLUG: Record<string, () => ReactNode> = {
  "document-management-digitalization": DocumentArt,
  "kyc-compliance-process-optimization": KycArt,
  "trade-finance-reporting-client-analysis": TradeFinanceArt,
  "process-automation-power-automate-ai-agents": AutomationArt,
  "international-investment-funding-management": FundingArt,
  "banking-software-monitoring-qa": MonitoringArt,
  "branch-operations-process-optimization": RequirementsArt,
};

/** The drawing for one project. The AML project has a wide one of its own. */
export function ProjectArt({ slug, className = "" }: { slug: string; className?: string }) {
  if (slug === "aml-transaction-monitoring-lakehouse") return <AmlTypologies />;
  const Art = ART_BY_SLUG[slug];
  if (!Art) return null;
  return <div className={`bg-panel p-3 sm:p-5 ${className}`}><Art /></div>;
}
