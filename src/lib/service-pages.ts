import { services } from "@/lib/site-config";

export type ServiceDetail = (typeof services)[number] & {
  metaDescription: string;
  keywords: string[];
  intro: string;
  deliverables: string[];
  idealFor: string[];
  process: { title: string; body: string }[];
  relatedSlugs: string[];
};

const extended: Record<
  (typeof services)[number]["slug"],
  Omit<
    ServiceDetail,
    keyof (typeof services)[number]
  >
> = {
  bookkeeping: {
    metaDescription:
      "Dedicated online bookkeeping with monthly close, bank reconciliation, and QuickBooks ProAdvisor support. CPA-supervised, for businesses across the US.",
    keywords: [
      "online bookkeeping services",
      "monthly bookkeeping New York",
      "QuickBooks bookkeeper",
      "remote bookkeeping USA",
      "bank reconciliation service",
    ],
    intro:
      "Your books should reflect reality every month—not three weeks after you needed the number. Fincera pairs you with a dedicated bookkeeper who learns your chart of accounts, reconciles every account that matters, and delivers statements you can trust for hiring, pricing, and runway decisions.",
    deliverables: [
      "Transaction categorization aligned to your chart of accounts",
      "Bank and credit-card reconciliation every month",
      "Monthly financial statements (P&L, balance sheet, cash flow)",
      "QuickBooks, Xero, or Wave setup and cleanup as needed",
      "CPA review of close quality and material flags",
    ],
    idealFor: [
      "Founders still reconciling on weekends",
      "Teams outgrowing DIY QuickBooks",
      "Businesses preparing for investors or lenders",
      "Operators who want one dedicated accountant, not a ticket queue",
    ],
    process: [
      {
        title: "Map your stack",
        body: "We review your software, bank feeds, and transaction volume on a short CPA discovery call—then scope the right monthly rhythm.",
      },
      {
        title: "Stabilize the ledger",
        body: "Catch-up or cleanup if needed, then tighten categorization rules so each close is quieter than the last.",
      },
      {
        title: "Close on schedule",
        body: "A predictable monthly close with statements delivered while the month still matters for decisions.",
      },
    ],
    relatedSlugs: ["accounts-payable", "accounts-receivable", "fractional-cfo"],
  },
  "accounts-payable": {
    metaDescription:
      "Accounts payable outsourcing with bill intake, approval workflows, and on-time vendor payments—managed by a dedicated Fincera bookkeeper.",
    keywords: [
      "accounts payable outsourcing",
      "AP management services",
      "bill payment service",
      "vendor payment processing",
    ],
    intro:
      "Late payments strain vendor relationships. Duplicate bills and missing approvals drain cash you did not plan to spend. Fincera runs AP with a clear intake process, approval paths your team controls, and payment runs that keep vendors paid on time.",
    deliverables: [
      "Bill intake and coding to the right expense accounts",
      "Approval workflows matched to how your team actually signs off",
      "Scheduled payment runs with cash-forecast visibility",
      "Vendor file maintenance and 1099-ready tracking",
      "Aging and exception reports you can act on weekly",
    ],
    idealFor: [
      "Teams with growing vendor lists and manual bill entry",
      "Founders who discover surprise payables at month-end",
      "Businesses scaling headcount and spend without AP staff",
      "Operators who need cash visibility before payment runs",
    ],
    process: [
      {
        title: "Design the workflow",
        body: "We map how bills arrive—email, portal, or upload—and who approves what before money moves.",
      },
      {
        title: "Centralize intake",
        body: "Bills land in one queue, coded consistently, with duplicates and exceptions flagged early.",
      },
      {
        title: "Pay on rhythm",
        body: "Payment runs align to your cash position and vendor terms—no scramble, no surprises.",
      },
    ],
    relatedSlugs: ["bookkeeping", "accounts-receivable", "payroll"],
  },
  "accounts-receivable": {
    metaDescription:
      "Accounts receivable management—accurate invoicing, collections follow-up, and AR aging reports from a dedicated Fincera accounting team.",
    keywords: [
      "accounts receivable services",
      "invoice management outsourcing",
      "AR collections service",
      "receivables aging reports",
    ],
    intro:
      "Revenue stuck in someone's inbox is not revenue you can use. Fincera handles invoicing, follow-up, and aging discipline so cash arrives on a rhythm your forecast can trust.",
    deliverables: [
      "Accurate invoicing from your contracts or sales data",
      "Collections follow-up with a documented cadence",
      "AR aging reports updated weekly or monthly",
      "Customer account reconciliation and credit memos",
      "Cash-application support tied to your bank deposits",
    ],
    idealFor: [
      "Service businesses waiting on client payments",
      "Teams sending invoices manually from spreadsheets",
      "Founders who do not know true DSO until month-end",
      "Companies scaling sales without AR headcount",
    ],
    process: [
      {
        title: "Invoice correctly",
        body: "We align invoice timing, terms, and line items to how you actually sell—reducing disputes before they start.",
      },
      {
        title: "Follow up with process",
        body: "A consistent collections cadence so overdue accounts do not depend on whoever has time that week.",
      },
      {
        title: "Report what matters",
        body: "Aging and cash forecasts updated on a schedule you can plan around—not after the quarter closes.",
      },
    ],
    relatedSlugs: ["bookkeeping", "accounts-payable", "fractional-cfo"],
  },
  "fractional-cfo": {
    metaDescription:
      "Fractional CFO services for growth businesses—cash forecasting, KPI packages, and board-ready reporting from a CPA-supervised Fincera partner.",
    keywords: [
      "fractional CFO New York",
      "part-time CFO services",
      "startup CFO advisory",
      "financial forecasting services",
    ],
    intro:
      "When the question shifts from \"are the books clean?\" to \"can we afford the next hire?\" you need a finance partner who already knows how your numbers are built. Fincera fractional CFO work sits on top of books we maintain—forecasting, KPIs, and narratives ready for boards, banks, and investors.",
    deliverables: [
      "13-week and rolling cash forecasts",
      "KPI packages tailored to your business model",
      "Board and investor reporting decks",
      "Scenario modeling for hiring, pricing, and runway",
      "Strategic finance calls on a cadence that matches your pace",
    ],
    idealFor: [
      "Startups raising or preparing for diligence",
      "SMBs hiring fast and needing runway clarity",
      "Founders presenting to boards or lenders monthly",
      "Teams that outgrew bookkeeper-only support",
    ],
    process: [
      {
        title: "Ground in clean books",
        body: "CFO advisory builds on ledgers we know—no parallel spreadsheets fighting your source of truth.",
      },
      {
        title: "Define the metrics",
        body: "We agree on the handful of numbers that actually drive decisions for your stage and industry.",
      },
      {
        title: "Report and advise",
        body: "Regular packages plus direct access when something material changes in the business.",
      },
    ],
    relatedSlugs: ["bookkeeping", "accounts-receivable", "payroll"],
  },
  "property-management": {
    metaDescription:
      "Property management accounting across the US: owner statements and draws, trust and security-deposit reconciliation, rent roll tied to the ledger, CAM true-ups, and 1099 filing. CPA-supervised, inside AppFolio, Buildium, or Rent Manager.",
    keywords: [
      "property management accounting",
      "property management bookkeeping New York",
      "trust account reconciliation",
      "owner statement preparation",
      "AppFolio bookkeeper",
      "Buildium accounting services",
      "CAM reconciliation",
      "rent roll reconciliation",
    ],
    intro:
      "Property books fail in specific ways. Trust money drifts toward operating. Owner statements go out late and get questioned. The rent roll and the general ledger quietly stop agreeing, and nobody can say which one is right. Fincera works inside the system you already run and keeps those three things tied together, with a CPA reviewing every close.",
    deliverables: [
      "Owner statements and draws prepared on a fixed monthly date",
      "Trust and security-deposit accounts reconciled separately from operating funds",
      "Rent roll reconciled to the general ledger, with tenant AR aging you can act on",
      "CAM reconciliation and year-end true-ups for commercial and mixed-use",
      "1099-NEC and 1099-MISC preparation for vendors and owners",
      "Per-property and portfolio-level P&L, not just one combined ledger",
    ],
    idealFor: [
      "Managers running doors across several entities or owners",
      "Firms whose trust reconciliation only happens once a year, under pressure",
      "Portfolios where the rent roll and the ledger have drifted apart",
      "Commercial and mixed-use operators facing CAM true-ups",
    ],
    process: [
      {
        title: "Map the portfolio",
        body: "We review your entities, bank and trust accounts, and how properties and owners are structured in AppFolio, Buildium, or Rent Manager.",
      },
      {
        title: "Separate and reconcile",
        body: "Trust and operating funds are reconciled independently, and the rent roll is brought back into agreement with the ledger.",
      },
      {
        title: "Close on a schedule",
        body: "Owner statements, draws, and per-property reporting go out on a date you can commit to, reviewed by a CPA first.",
      },
    ],
    relatedSlugs: ["bookkeeping", "accounts-payable", "fractional-cfo"],
  },
  payroll: {
    metaDescription:
      "Payroll processing with multi-state compliance, accurate runs, and CPA-supervised oversight from Fincera Accounting, serving employers nationwide.",
    keywords: [
      "payroll processing services",
      "small business payroll",
      "multi-state payroll compliance",
      "outsourced payroll USA",
    ],
    intro:
      "Payday should be routine—not a scramble of last-minute fixes and state-rule anxiety. Fincera processes payroll with the accuracy your team expects and the compliance multi-state growth demands.",
    deliverables: [
      "Full-cycle payroll processing on your schedule",
      "Multi-state tax withholding and filing support",
      "Employee onboarding and deduction management",
      "Payroll tax deposits and quarterly filings coordination",
      "Integration with books so labor hits the right accounts",
    ],
    idealFor: [
      "Teams hiring across states without in-house payroll staff",
      "Founders who want payroll tied cleanly to the ledger",
      "Businesses tired of portal errors and missed deadlines",
      "Companies adding contractors and W-2 staff together",
    ],
    process: [
      {
        title: "Set up cleanly",
        body: "Employee records, tax jurisdictions, and deduction rules configured before the first live run.",
      },
      {
        title: "Run on rhythm",
        body: "Payroll processed on schedule with previews and approvals your team controls.",
      },
      {
        title: "Reconcile to the books",
        body: "Labor costs flow to the right GL accounts so month-end close stays coherent.",
      },
    ],
    relatedSlugs: ["bookkeeping", "accounts-payable", "fractional-cfo"],
  },
};

export const serviceDetails: ServiceDetail[] = services.map((service) => ({
  ...service,
  ...extended[service.slug],
}));

export function servicePath(slug: string) {
  return `/services/${slug}`;
}

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}

export function getAllServiceSlugs() {
  return services.map((service) => service.slug);
}
