/** Registry for the interactive tools, so nav, hub and sitemap stay in sync. */
export const tools = [
  {
    slug: "scope",
    title: "Scope your engagement",
    tagline: "Five questions, and you know what you are buying",
    description:
      "Entities, transaction volume, payables and receivables, payroll and the state of the books. Returns the shape of engagement that fits and what it would cover.",
    minutes: "30 seconds",
    icon: "ClipboardList",
  },
  {
    slug: "books-health",
    title: "Books health check",
    tagline: "Find out what shape your books are actually in",
    description:
      "Six questions on reconciliation, close timing, receivables, filings and account hygiene. Returns the specific risks worth fixing first, ranked.",
    minutes: "1 minute",
    icon: "Stethoscope",
  },
  {
    slug: "close-date",
    title: "Close date calculator",
    tagline: "See when your first close would land",
    description:
      "Pick a start date and see the first close date, plus what happens in each week leading up to it.",
    minutes: "15 seconds",
    icon: "CalendarClock",
  },
] as const;

export type ToolSlug = (typeof tools)[number]["slug"];

export function toolPath(slug: string) {
  return `/tools/${slug}`;
}

export function getTool(slug: string) {
  return tools.find((t) => t.slug === slug);
}

/* ---------------------------------------------------------------------------
   Books health check
   ------------------------------------------------------------------------ */

export type HealthQuestion = {
  id: string;
  question: string;
  help: string;
  /** Higher score = healthier. Risk copy fires when the answer scores low. */
  options: { value: string; label: string; score: number; risk?: string }[];
};

export const healthQuestions: HealthQuestion[] = [
  {
    id: "reconciled",
    question: "When were your bank and card accounts last reconciled?",
    help: "Reconciled means matched line by line, not just downloaded.",
    options: [
      { value: "month", label: "Last month", score: 3 },
      { value: "quarter", label: "Some time this quarter", score: 2, risk: "Reconciliation is slipping. Errors get cheaper to fix the sooner they are caught." },
      { value: "older", label: "Longer ago than that", score: 0, risk: "Unreconciled accounts mean the balance sheet cannot be trusted, and neither can anything built on it." },
      { value: "unsure", label: "I am not sure", score: 0, risk: "If nobody can say when accounts were last reconciled, treat the books as unreconciled." },
    ],
  },
  {
    id: "closeTiming",
    question: "How long after month end do you get financials?",
    help: "From the last day of the month to statements in your inbox.",
    options: [
      { value: "2w", label: "Within two weeks", score: 3 },
      { value: "month", label: "Around a month", score: 1, risk: "By the time the P&L lands, the decision it was needed for has usually been made." },
      { value: "longer", label: "Longer, or irregularly", score: 0, risk: "Reporting this late is a historical record, not a management tool." },
      { value: "never", label: "We do not get them", score: 0, risk: "Without monthly statements there is no way to see a problem before it reaches the bank balance." },
    ],
  },
  {
    id: "ar",
    question: "How much of your receivables is over 60 days?",
    help: "Invoices raised more than two months ago and still unpaid.",
    options: [
      { value: "none", label: "Almost none", score: 3 },
      { value: "some", label: "Some, we chase it", score: 2 },
      { value: "lots", label: "A fair amount", score: 0, risk: "Aged receivables are cash you have already earned and are financing for someone else." },
      { value: "unknown", label: "I could not tell you", score: 0, risk: "If the aging is not visible, collections are running on memory rather than process." },
    ],
  },
  {
    id: "filings",
    question: "Are your sales tax and payroll filings current?",
    help: "Filed and paid on time, every period.",
    options: [
      { value: "yes", label: "Yes, all current", score: 3 },
      { value: "mostly", label: "Mostly, with the odd late one", score: 1, risk: "Late filings attract penalties and interest that compound quietly." },
      { value: "behind", label: "We are behind", score: 0, risk: "Filing arrears are the item most likely to become an urgent, expensive problem." },
      { value: "na", label: "Not applicable to us", score: 3 },
    ],
  },
  {
    id: "separation",
    question: "Are business and personal funds fully separate?",
    help: "Separate accounts and cards, with no mixed spending.",
    options: [
      { value: "yes", label: "Completely separate", score: 3 },
      { value: "mostly", label: "Mostly, with occasional crossover", score: 1, risk: "Mixed transactions make the books slower to close and weaken the corporate veil." },
      { value: "no", label: "They are mixed", score: 0, risk: "Commingled funds complicate every close and are a common audit and liability flag." },
    ],
  },
  {
    id: "owner",
    question: "Who owns the books day to day?",
    help: "The person who would notice if something was wrong.",
    options: [
      { value: "pro", label: "A bookkeeper or accountant", score: 3 },
      { value: "staff", label: "Someone in-house, alongside another job", score: 1, risk: "Books kept as a side task tend to be current right up until the week they are not." },
      { value: "me", label: "Me, the owner", score: 0, risk: "Owner-kept books cost you the hours you should be spending on the business itself." },
      { value: "nobody", label: "Nobody, really", score: 0, risk: "With no owner, small errors compound until a deadline forces a cleanup." },
    ],
  },
];

export type HealthAnswers = Record<string, string>;

export type HealthResult = {
  score: number;
  max: number;
  band: "Healthy" | "Slipping" | "Needs attention";
  headline: string;
  summary: string;
  risks: string[];
};

export function scoreHealth(answers: HealthAnswers): HealthResult {
  const max = healthQuestions.length * 3;
  let score = 0;
  const risks: string[] = [];

  for (const q of healthQuestions) {
    const chosen = q.options.find((o) => o.value === answers[q.id]);
    if (!chosen) continue;
    score += chosen.score;
    if (chosen.risk) risks.push(chosen.risk);
  }

  const pct = max > 0 ? score / max : 0;

  if (pct >= 0.8) {
    return {
      score,
      max,
      band: "Healthy",
      headline: "Your books are in good shape.",
      summary:
        "Nothing here suggests a cleanup. At this point the value of a bookkeeper is time back and a close you never have to chase, rather than fixing anything broken.",
      risks,
    };
  }

  if (pct >= 0.5) {
    return {
      score,
      max,
      band: "Slipping",
      headline: "Mostly sound, with a few things drifting.",
      summary:
        "Nothing here is an emergency, but the items below are the ones that quietly get more expensive the longer they sit.",
      risks,
    };
  }

  return {
    score,
    max,
    band: "Needs attention",
    headline: "There is real cleanup work here.",
    summary:
      "Several of the fundamentals are not in place. That is common and fixable, but it is worth scoping properly rather than patching one month at a time.",
    risks,
  };
}

/** Plain-text summary handed to the contact form so nobody retypes it. */
export function describeHealth(answers: HealthAnswers, result: HealthResult) {
  const lines = healthQuestions.map((q) => {
    const chosen = q.options.find((o) => o.value === answers[q.id]);
    return `- ${q.question} ${chosen?.label ?? "Not answered"}`;
  });
  return [
    `From the books health check: ${result.band} (${result.score} of ${result.max}).`,
    "",
    ...lines,
    ...(result.risks.length
      ? ["", "Flagged:", ...result.risks.map((r) => `- ${r}`)]
      : []),
  ].join("\n");
}

export const HEALTH_STORAGE_KEY = "fincera:health-summary";
