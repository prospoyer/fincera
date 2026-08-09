/**
 * The scoping questionnaire that replaced the price table.
 *
 * It returns a *scope*, never a figure. Fincera quotes on the books health
 * check, so inventing a number here would recreate the problem removing the
 * price table solved. What it can do honestly is tell someone which shape of
 * engagement they are looking at and what it would cover.
 */

export type ScopeQuestion = {
  id: "entities" | "volume" | "apar" | "payroll" | "condition";
  question: string;
  help: string;
  options: { value: string; label: string; weight: number }[];
};

export const scopeQuestions: ScopeQuestion[] = [
  {
    id: "entities",
    question: "How many companies are we keeping books for?",
    help: "Separate legal entities, not bank accounts.",
    options: [
      { value: "1", label: "Just one", weight: 0 },
      { value: "2-3", label: "Two or three", weight: 2 },
      { value: "4+", label: "Four or more", weight: 4 },
    ],
  },
  {
    id: "volume",
    question: "Roughly how many transactions land each month?",
    help: "Across every bank, card, and payment processor combined.",
    options: [
      { value: "<100", label: "Under 100", weight: 0 },
      { value: "100-500", label: "100 to 500", weight: 2 },
      { value: "500-2000", label: "500 to 2,000", weight: 4 },
      { value: "2000+", label: "More than 2,000", weight: 6 },
    ],
  },
  {
    id: "apar",
    question: "Should we run payables and receivables too?",
    help: "Bill intake and payment runs, invoicing and collections follow-up.",
    options: [
      { value: "none", label: "No, books only", weight: 0 },
      { value: "ap", label: "Payables only", weight: 2 },
      { value: "ar", label: "Receivables only", weight: 2 },
      { value: "both", label: "Both", weight: 4 },
    ],
  },
  {
    id: "payroll",
    question: "How many people are on payroll?",
    help: "Employees and regular contractors.",
    options: [
      { value: "0", label: "Nobody yet", weight: 0 },
      { value: "1-10", label: "1 to 10", weight: 1 },
      { value: "11-50", label: "11 to 50", weight: 3 },
      { value: "50+", label: "More than 50", weight: 5 },
    ],
  },
  {
    id: "condition",
    question: "What state are the books in today?",
    help: "An honest answer here keeps the quote honest too.",
    options: [
      { value: "current", label: "Current and reconciled", weight: 0 },
      { value: "behind", label: "A few months behind", weight: 2 },
      { value: "messy", label: "A year or more behind, or never set up", weight: 4 },
    ],
  },
];

export type ScopeAnswers = Partial<Record<ScopeQuestion["id"], string>>;

export type ScopeResult = {
  tier: "Essentials" | "Growth" | "Executive";
  headline: string;
  summary: string;
  includes: string[];
  cleanup: boolean;
};

export function scoreScope(answers: ScopeAnswers): ScopeResult {
  const total = scopeQuestions.reduce((sum, q) => {
    const chosen = q.options.find((o) => o.value === answers[q.id]);
    return sum + (chosen?.weight ?? 0);
  }, 0);

  const cleanup = answers.condition === "behind" || answers.condition === "messy";
  const runsApAr = answers.apar && answers.apar !== "none";
  const multiEntity = answers.entities === "2-3" || answers.entities === "4+";

  const includes = ["Monthly bookkeeping, reconciliation and close by the 15th"];
  if (multiEntity) includes.push("Per-entity books, closed separately");
  if (answers.apar === "ap" || answers.apar === "both")
    includes.push("Payables: bill intake, approvals and payment runs");
  if (answers.apar === "ar" || answers.apar === "both")
    includes.push("Receivables: invoicing, follow-up and aging you can act on");
  if (answers.payroll && answers.payroll !== "0")
    includes.push("Payroll processing with multi-state compliance");
  includes.push("A dedicated bookkeeper, and a CPA review before anything reaches you");
  if (cleanup)
    includes.push("Catch-up work, quoted separately and agreed before it starts");

  if (total >= 13) {
    return {
      tier: "Executive",
      headline: "This looks like an Executive engagement.",
      summary:
        "At this volume and complexity the books are only half the job. Engagements this size usually want forecasting and board-ready reporting sitting on top of the close.",
      includes: [...includes, "Fractional CFO advisory and investor reporting"],
      cleanup,
    };
  }

  if (total >= 5 || runsApAr) {
    return {
      tier: "Growth",
      headline: "This looks like a Growth engagement.",
      summary:
        "There is enough moving through the business that payables, receivables and cash reporting need to run as a process rather than something someone catches up on.",
      includes,
      cleanup,
    };
  }

  return {
    tier: "Essentials",
    headline: "This looks like an Essentials engagement.",
    summary:
      "A clean monthly close, a dedicated bookkeeper, and statements you can trust. Enough to stop reconciling on weekends without paying for scope you do not need yet.",
    includes,
    cleanup,
  };
}

/** Plain-text summary handed to the contact form so nobody retypes it. */
export function describeAnswers(answers: ScopeAnswers, result: ScopeResult) {
  const lines = scopeQuestions.map((q) => {
    const chosen = q.options.find((o) => o.value === answers[q.id]);
    return `- ${q.question} ${chosen?.label ?? "Not answered"}`;
  });
  // "an Essentials", "an Executive", but "a Growth".
  const article = /^[AEIOU]/.test(result.tier) ? "an" : "a";
  return [
    `From the scoping tool, this looks like ${article} ${result.tier} engagement.`,
    "",
    ...lines,
    "",
    result.cleanup
      ? "Books need catch-up, so please include cleanup in the quote."
      : "Books are current.",
  ].join("\n");
}

export const SCOPE_STORAGE_KEY = "fincera:scope-summary";
