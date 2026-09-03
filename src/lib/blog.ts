/*
  Article registry and article bodies.

  Deliberately typed data rather than MDX. Three reasons: the bodies are
  authored once and edited rarely, a union of block types keeps the rendering
  surface small enough to guarantee the heading order and the contrast rules,
  and it adds no dependency to a marketing site that currently has none for
  content.

  Heading contract, enforced by convention because the type system cannot:
  the page renders the article title as the only `h1`, every `heading` block
  as `h2`, and every `steps` item title as `h3`. A `steps` block must
  therefore sit after a `heading` block, never before the first one.
*/

export type ArticleBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "steps"; items: readonly { title: string; body: string }[] }
  | { kind: "callout"; title: string; text: string };

export type ArticleCategory =
  | "Month-end close"
  | "Working with an accountant"
  | "Tax and compliance";

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** Index card copy, and the hero standfirst on the article page. */
  excerpt: string;
  /** ISO calendar date (UTC). Drives `<time>` and `datePublished`. */
  published: string;
  /** Set only when the body materially changes. */
  updated?: string;
  /**
   * Who wrote it.
   *
   * The firm, not a person, and deliberately so: attributing a piece to one of
   * the names on the about page would be asserting that a specific individual
   * wrote it, and those names are placeholders. A house byline is the honest
   * one for a firm that writes in "we" throughout.
   */
  author?: string;
  metaTitle: string;
  metaDescription: string;
  keywords: readonly string[];
  body: readonly ArticleBlock[];
  /** Recap rendered under the body. Not a substitute for reading it. */
  takeaways: readonly string[];
  relatedSlugs: readonly string[];
};

export function blogPath(slug: string) {
  return `/blog/${slug}`;
}

/*
  Ordinary adult reading speed for expository prose sits either side of this;
  the figure exists to set an expectation, not to be precise, so it is a
  single constant rather than a per-article override.
*/
const WORDS_PER_MINUTE = 225;

function blockWords(block: ArticleBlock): string[] {
  switch (block.kind) {
    case "paragraph":
    case "heading":
      return block.text.split(/\s+/);
    case "list":
      return block.items.flatMap((item) => item.split(/\s+/));
    case "steps":
      return block.items.flatMap((item) =>
        `${item.title} ${item.body}`.split(/\s+/)
      );
    case "callout":
      return `${block.title} ${block.text}`.split(/\s+/);
  }
}

export function articleWordCount(article: Article) {
  return article.body.reduce(
    (total, block) => total + blockWords(block).filter(Boolean).length,
    0
  );
}

export function articleReadingTime(article: Article) {
  return Math.max(1, Math.round(articleWordCount(article) / WORDS_PER_MINUTE));
}

/*
  Fixed to UTC on purpose. `published` is a calendar date with no time zone,
  so formatting it in the server's local zone would render the previous day
  for anyone west of Greenwich and mismatch the server-rendered markup.
*/
const ARTICLE_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(isoDate: string) {
  return ARTICLE_DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

/** The house byline, used wherever an article does not name its own author. */
export const DEFAULT_AUTHOR = "The Fincera team";

export function articleAuthor(article: Article) {
  return article.author ?? DEFAULT_AUTHOR;
}

/*
  Anchors for the contents list.

  Derived from the heading text rather than stored, because a stored id is a
  second thing to keep in sync with the heading it names — and these bodies are
  edited by hand. Collisions are resolved by appending the index, so two
  identically-worded headings in one piece still get distinct targets rather
  than silently sharing one.
*/
export function headingSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type ArticleHeading = { id: string; text: string };

/** Every `heading` block in order, with the anchor the page renders for it. */
export function articleHeadings(article: Article): ArticleHeading[] {
  const seen = new Map<string, number>();

  return article.body.flatMap((block, index) => {
    if (block.kind !== "heading") return [];
    const base = headingSlug(block.text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return [{ id: count === 0 ? base : `${base}-${index}`, text: block.text }];
  });
}

const monthEndClose: Article = {
  slug: "month-end-close-checklist",
  title: "A month-end close checklist you can actually run",
  category: "Month-end close",
  excerpt:
    "Most close checklists are written for a finance department of six. This one is written for whoever is doing it at eight in the evening on the third of the month — in the order the work actually has to happen.",
  published: "2026-07-29",
  metaTitle: "A month-end close checklist you can actually run",
  metaDescription:
    "A month-end close checklist built for small companies: cut-off, cash and processor reconciliation, accruals, the balance sheet review, and what to triage when the month gets away from you.",
  keywords: [
    "month end close checklist",
    "small business monthly close",
    "bank reconciliation checklist",
    "payment processor reconciliation",
    "balance sheet review",
  ],
  body: [
    {
      kind: "paragraph",
      text: "Every close checklist you can find online was written for a finance department: a controller, a staff accountant, someone in accounts payable. If you run a five-person company, the person closing the books is you, or one bookkeeper who also answers the phone. The checklist has to survive a month where two other things caught fire.",
    },
    {
      kind: "paragraph",
      text: "What follows is the short version, in the order the work has to happen. The sequence matters more than the length.",
    },
    { kind: "heading", text: "Pick a close date and defend it" },
    {
      kind: "paragraph",
      text: "The date you choose matters less than whether you hold it. Pick a working day — the tenth, the fifteenth, whatever fits your bank and payroll timing — and treat it as the day the month is finished, not the day you start looking at it.",
    },
    {
      kind: "paragraph",
      text: "That needs a cut-off. State a time after which nothing else posts to the closed month. A vendor bill arriving on the twelfth for work done in June gets accrued into June if it is material and booked in July if it is not. What it does not do is reopen a month you have reported on — that is how you end up with three versions of the same profit and loss statement and no idea which one you sent the bank.",
    },
    { kind: "heading", text: "Reconcile cash before you look at anything else" },
    {
      kind: "paragraph",
      text: "Every other number depends on this one. Reconciled means each line is matched to a real statement, the ending balance agrees to the penny, and nothing is sitting uncleared since March. An uncleared check from eight months ago is not a reconciling item, it is a question.",
    },
    {
      kind: "paragraph",
      text: "Payment processors need their own pass. The deposit that lands in your bank is net — fees taken out, refunds netted off, sometimes a reserve held back — and it arrives days after the sale. Book that deposit as revenue and you have understated both your sales and your costs, and your books will never agree with what the processor reports at year end.",
    },
    {
      kind: "paragraph",
      text: "Pull one payout report per processor per month and record the pieces separately: gross sales, refunds, chargebacks, processing fees, anything held back, and the net that actually moved. It takes ten minutes a month, and it is the most common thing we find wrong in a set of books we inherit.",
    },
    {
      kind: "heading",
      text: "Bring in what happened but has not moved money yet",
    },
    {
      kind: "list",
      items: [
        "Payroll earned in the month but paid in the next one, taken from the provider's report rather than the bank debit — along with the employer taxes that go with it.",
        "Bills that arrived after month end for work performed inside it.",
        "Money you have taken for work not yet delivered, which is a liability rather than a sale.",
        "Work you have delivered but not yet invoiced, which is a sale even though nothing has moved.",
        "Annual prepayments — insurance, software, professional fees — spread across the months they actually cover.",
      ],
    },
    {
      kind: "paragraph",
      text: "Prepaids are where small companies lose an evening. Set a materiality floor, write it down, and hold to it: below the number, expense it when paid and move on. Amortizing a four-hundred-dollar subscription over twelve months is not accuracy, it is a hobby.",
    },
    { kind: "heading", text: "The balance sheet is the actual test" },
    {
      kind: "paragraph",
      text: "Everyone reviews the profit and loss, because it is the interesting part. It is also the easy part. If the balance sheet is wrong, the profit figure is wrong in a way you cannot see from the profit figure itself.",
    },
    {
      kind: "paragraph",
      text: "Go down it line by line and ask what supports each number. Cash agrees to the statements. Receivables agree to the aging report. The loan balance agrees to the lender's statement, with the month's payment split correctly between interest and principal. Anything sitting in undeposited funds, in opening balance equity, or in an account named after the phrase you use when you do not know where something goes, gets cleared or explained before you file the month.",
    },
    {
      kind: "paragraph",
      text: "Owner activity belongs here too: personal spending on the company card, transfers that were really draws, money you put in to cover a payroll. If a balance is owed in either direction, you should be able to say what it is made of.",
    },
    {
      kind: "callout",
      title: "One rule worth keeping",
      text: "If you cannot explain a balance sheet line in a sentence, the profit figure above it is a guess. Fix the line first, then read the statement.",
    },
    { kind: "heading", text: "Two comparisons before you send anything" },
    {
      kind: "paragraph",
      text: "Put this month next to last month, and next to the same month a year ago or your budget if you keep one. Set a threshold in dollars rather than percentages — on small numbers a percentage swing tells you nothing — and explain every line that moves more than it.",
    },
    {
      kind: "paragraph",
      text: "Most of what you find will be a coding error, caught before it reached a report. The rest is the genuinely useful part of the close: a variance you cannot explain is something happening in the business that you did not know about.",
    },
    { kind: "heading", text: "Then read it like an outsider" },
    {
      kind: "paragraph",
      text: "Close the software and answer three questions from the statements alone.",
    },
    {
      kind: "list",
      items: [
        "Did the business make money this month, and does the movement in cash agree with that answer? Where it does not, the gap is timing — and timing has a name: receivables, inventory, a tax payment, a loan repayment.",
        "Who owes us money that is old enough to chase this week rather than next quarter?",
        "What is committed for next month that these numbers do not show yet — a hire, a renewal, a quarterly tax payment?",
      ],
    },
    { kind: "heading", text: "Write it down, with names on it" },
    {
      kind: "paragraph",
      text: "A close that lives in one person's head is not a process, it is a dependency. The checklist fits on a page: each task, who does it, which working day it normally lands on, and where the supporting file gets saved. The first month that feels like bureaucracy. The second it takes half as long, because nobody is trying to remember what they did last time.",
    },
    { kind: "heading", text: "And when the month gets away from you" },
    {
      kind: "paragraph",
      text: "Some months you will not have the time. Triage honestly rather than stopping wherever you run out of evening. Cash reconciliation and payroll are never optional — those are the numbers other people rely on, and the ones that compound quietly when wrong. Prepaid amortization and immaterial accruals can wait a month and be caught up, provided you note that you did.",
    },
    {
      kind: "paragraph",
      text: "What you should not do is skip the reconciliation to hit the promised date. Then you have a report that is on time and wrong, which is worse than one that is late and right, because you will act on it.",
    },
  ],
  takeaways: [
    "Hold one close date and one cut-off, and accrue late items rather than reopening a month you have already reported.",
    "Reconcile bank, card, and payment-processor activity first, recording processor gross sales, fees, and refunds separately from the net deposit.",
    "Review the balance sheet line by line before you read the profit and loss — the line you cannot explain is the one that makes the profit figure a guess.",
  ],
  relatedSlugs: [
    "when-to-stop-doing-your-own-books",
    "ecommerce-sales-tax-and-1099-basics",
  ],
};

const stopDoingYourOwnBooks: Article = {
  slug: "when-to-stop-doing-your-own-books",
  title: "When to stop doing your own books",
  category: "Working with an accountant",
  excerpt:
    "The signals that actually mean something, what handing the books over costs you beyond the invoice, and the options in between that nobody selling the service will mention.",
  published: "2026-07-08",
  metaTitle: "When to stop doing your own books",
  metaDescription:
    "Honest signals that DIY bookkeeping has stopped working, what you give up when you hand the books over, the failure modes of outsourcing badly, and the middle options between the two.",
  keywords: [
    "when to hire a bookkeeper",
    "DIY bookkeeping",
    "outsourced bookkeeping",
    "small business accounting help",
    "bookkeeping versus accounting",
  ],
  body: [
    {
      kind: "paragraph",
      text: "Plenty of founders should carry on doing their own books, and the advice to hand them over on day one usually comes from someone who sells the service. The question is not whether bookkeeping is a good use of your time in the abstract. It is whether your books have started failing at the job they exist to do.",
    },
    {
      kind: "paragraph",
      text: "Here are the signals that actually mean something — and, because nobody puts this in the sales call, what you give up when you act on them.",
    },
    { kind: "heading", text: "The signals that actually mean something" },
    {
      kind: "steps",
      items: [
        {
          title: "The number arrives after the decision",
          body: "You close the month on the twenty-fifth. You made the hiring call on the eighth. Whatever the statements said, they said it too late to change anything — you are not managing with your financials, you are auditing your own history. This is the signal that matters most, and the one people discount, because the books are technically accurate.",
        },
        {
          title: "You are steering on the bank balance",
          body: "The bank balance nets out a payroll run that has not left yet, a tax payment due Friday, and a customer prepayment that is not yours to spend. It is useful for exactly one thing: not bouncing a payment. If it is what you check before setting a price, making a hire, or placing an order, you are using the only number that arrives fast enough — and the wrong one.",
        },
        {
          title: "Other people's money is passing through your accounts",
          body: "Sales tax you collected. Payroll withholding. Client retainers, tenant security deposits, funds held for a property owner. That money is held in trust, and the cost of an error stops being an ugly month and becomes a penalty — in many states, one the person responsible for the finances can be held personally liable for. The bar for good enough moves the day this becomes true of your business.",
        },
        {
          title: "Complexity turned up between one quarter and the next",
          body: "A second entity. Payroll in a second state. Inventory. Deferred revenue. A line of credit. Each of these adds a rule you now have to get right every month rather than once. Most DIY books do not degrade gradually; they break the quarter after something structural changed.",
        },
        {
          title: "Someone outside is about to read them",
          body: "A lender, an investor, an acquirer, a grantor, a new board member, an insurer. They read the balance sheet before the profit and loss, and they form a view of how the company is run from what they find there. Cleaning up in the four weeks before diligence is possible. It is also the most expensive version of this work.",
        },
        {
          title: "You have stopped being able to answer questions about your own numbers",
          body: "Someone asks what your gross margin is and the honest answer is that you would have to check. That is not yet a bookkeeping problem. It is the point at which more bookkeeping effort from you stops being the fix.",
        },
      ],
    },
    { kind: "heading", text: "What handing it over actually costs" },
    {
      kind: "paragraph",
      text: "The invoice is the part you can see. These are the parts you cannot.",
    },
    {
      kind: "paragraph",
      text: "You lose proximity. Doing your own books is an unglamorous but genuine education: you notice the vendor whose invoice quietly doubled, you know which customer always pays late, you can feel the shape of the cost base. Hand it over and that knowledge does not transfer by itself. The founders who keep it read the monthly reports and ask one question about them. The ones who stop reading find out about problems a quarter later than they used to.",
    },
    {
      kind: "paragraph",
      text: "The first two months are more work, not less. Onboarding means access to every account, decisions about the chart of accounts, and a long list of questions about what a given vendor is and why you pay them. Relief arrives in month three. Anyone who promises it in week one is describing a different service.",
    },
    {
      kind: "paragraph",
      text: "Cleanup is usually a separate cost, and it should be quoted up front. Be careful with anyone who quotes a monthly rate before looking at what they are taking over: either the cleanup surfaces later as a surprise, or it never happens and you are paying someone to maintain a mess.",
    },
    {
      kind: "paragraph",
      text: "And a bookkeeper is not a tax preparer, and neither of them is a CFO. Those are three jobs. One clean set of books serves all three, but buying one of them does not buy the others, and being told otherwise is a reason to ask more questions.",
    },
    { kind: "heading", text: "The failure mode nobody warns you about" },
    {
      kind: "paragraph",
      text: "Outsourcing badly leaves you further from your numbers than doing it badly yourself: the delay now has someone else's name on it, and you have stopped looking. In the first three months, watch for these.",
    },
    {
      kind: "list",
      items: [
        "Transactions parked in a suspense account, or in one named after a question, instead of being asked about.",
        "Reconciliations described as in progress two months running.",
        "A different name replying each time, which means nobody is carrying your context.",
        "A close date that slips without anyone telling you before it slips.",
        "Reports that arrive with no commentary at all — if nothing is ever worth flagging, nobody senior is reading them.",
      ],
    },
    { kind: "heading", text: "The options in between" },
    {
      kind: "paragraph",
      text: "Handing over everything is not the only move, and it is often not the first one.",
    },
    {
      kind: "list",
      items: [
        "Fix the system and keep the work. Clean bank feeds, categorization rules that hold, a chart of accounts that matches how you actually think about the business, and one protected hour a week. A surprising number of DIY setups are slow because they were never set up, not because the owner is doing them wrong.",
        "Keep the data entry, buy the review. Someone senior looks at the books quarterly and at year end, catches the structural mistakes, and leaves the routine with you.",
        "Hand over the parts with deadlines attached. Payroll filings and sales tax returns first — they carry penalties, and they do not wait for a quiet week.",
      ],
    },
    { kind: "heading", text: "When to keep doing it yourself" },
    {
      kind: "paragraph",
      text: "If you have one bank account, one card, no payroll, modest transaction volume, and a year end that is a tax return you already understand, keep the money and put it somewhere that grows revenue. Same answer if you are genuinely quick at it and the whole month takes you an hour.",
    },
    {
      kind: "paragraph",
      text: "The test is not headcount and it is not revenue. It is whether the books are still telling you things you did not already know, and whether they arrive early enough for that to matter. When the answer to both is no, the bookkeeping has stopped being an admin task and started being a blind spot.",
    },
  ],
  takeaways: [
    "The strongest signal is timing: statements that land after the decisions they should have informed are not doing their job, however accurate they are.",
    "Handing the books over costs you proximity and two months of onboarding before it saves you anything — budget for both, and keep reading the reports.",
    "Before outsourcing everything, consider fixing the setup, buying review only, or handing over just the filings that carry deadlines.",
  ],
  relatedSlugs: [
    "month-end-close-checklist",
    "ecommerce-sales-tax-and-1099-basics",
  ],
};

const ecommerceCompliance: Article = {
  slug: "ecommerce-sales-tax-and-1099-basics",
  title: "Sales tax and 1099s for e-commerce sellers",
  category: "Tax and compliance",
  excerpt:
    "Where a sales tax obligation actually comes from, what your marketplace is and is not doing for you, and the vendor paperwork that is far easier to collect in March than in January.",
  published: "2026-06-17",
  metaTitle: "Sales tax and 1099 basics for e-commerce sellers",
  metaDescription:
    "Nexus, marketplace facilitator rules, registration and remittance, and the 1099 and 1099-K work that catches online sellers out — written for operators, not for tax advisers.",
  keywords: [
    "ecommerce sales tax",
    "economic nexus",
    "marketplace facilitator sales tax",
    "1099-NEC contractor reporting",
    "1099-K reconciliation",
  ],
  body: [
    {
      kind: "paragraph",
      text: "Two compliance jobs catch online sellers out more than any others. Both are boring. Both are cheap to get right in advance and expensive to fix afterwards. Neither is a reason to panic, and neither is something you can safely leave until your accountant asks.",
    },
    {
      kind: "paragraph",
      text: "What follows is the operator's version. It is not tax advice for your specific facts, and where a rule varies by state, that is said rather than smoothed over.",
    },
    { kind: "heading", text: "Sales tax starts with nexus, not with sales" },
    {
      kind: "paragraph",
      text: "Nexus is the connection with a state that obliges you to register, collect tax from buyers there, and file returns. It comes in two flavors.",
    },
    {
      kind: "list",
      items: [
        "Physical presence: an office, an employee, in some states a contractor, and — the one sellers forget — inventory stored in the state, including inventory a marketplace moved into a warehouse on your behalf.",
        "Economic presence: since the 2018 Supreme Court decision in South Dakota v. Wayfair, a state may require collection based on your sales into that state alone, with no physical footprint at all.",
      ],
    },
    {
      kind: "paragraph",
      text: "Every state sets its own economic threshold, some pair a dollar figure with a transaction count, and those rules change. Do not carry one state's number in your head as though it were federal. The part that stings is that nexus is assessed state by state, and the obligation begins when you cross the line, not when you notice you crossed it.",
    },
    { kind: "heading", text: "What the marketplace does and does not do for you" },
    {
      kind: "paragraph",
      text: "Marketplace facilitator laws make the platform responsible for collecting and remitting sales tax on the sales made through it. If you sell on a large marketplace, that is real relief and you should take it. It does not do three things.",
    },
    {
      kind: "list",
      items: [
        "It does not cover your own store. Sales through your own checkout are yours to collect on, in every state where you have nexus.",
        "In several states, marketplace sales still count toward your economic threshold. You can be pushed over the line by sales you never had to collect on, and then owe registration and returns on your direct sales.",
        "Once registered, you may still have to file a return reporting the marketplace sales, even though someone else remitted the tax. A zero-liability return is still a return, and missing it still earns a penalty.",
      ],
    },
    { kind: "heading", text: "Register, then collect, then remit — in that order" },
    {
      kind: "paragraph",
      text: "Collecting tax in a state where you are not registered is not a head start; in most states it is illegal. Register first, then turn collection on for that state in your platform's tax settings.",
    },
    {
      kind: "paragraph",
      text: "Let the tax engine calculate, but spot-check it. Product taxability genuinely differs: clothing, groceries, supplements, digital goods, and subscriptions are all treated differently from one state to the next, and whether shipping is taxable can turn on how you present it on the invoice. If you sell wholesale, collect the resale or exemption certificate at the time of the sale and keep it — an auditor asks for the certificate, not for your recollection of the conversation.",
    },
    {
      kind: "callout",
      title: "The tax you collect is not revenue",
      text: "It belongs to the state from the moment the customer pays it, and it should sit in a liability account until you remit. Booking it to sales inflates your revenue and hides an obligation you are holding in trust.",
    },
    {
      kind: "paragraph",
      text: "Once you are registered, the state assigns your filing frequency — monthly, quarterly, or annually, and it can change as your volume changes. You file on that schedule even in months with nothing to report.",
    },
    { kind: "heading", text: "If you are already behind" },
    {
      kind: "paragraph",
      text: "Registering today and collecting from tomorrow fixes the future. It does not clear the past, and in some states registering draws attention to it.",
    },
    {
      kind: "paragraph",
      text: "Most states run a voluntary disclosure program: approach them before they contact you and you can generally agree a limited look-back period with penalties abated. Once a nexus questionnaire arrives in your inbox, that option narrows considerably. You also do not have to fix everything at once — rank the states by exposure, deal with the largest first, and work down.",
    },
    { kind: "heading", text: "1099s: the January problem you solve in March" },
    {
      kind: "paragraph",
      text: "Payments to contractors and certain vendors are reported to the IRS on Form 1099-NEC, which is due to both the recipient and the IRS at the end of January. That deadline is the reason this work has to happen during the year rather than after it.",
    },
    {
      kind: "paragraph",
      text: "The dollar threshold that triggers a 1099 has been changed by recent legislation, so confirm the current figure for the tax year you are filing rather than the number you memorized. In the meantime the practical rule does not depend on it: collect a Form W-9 from every vendor before you make their first payment. At the point you pay someone you have no idea whether they will cross the threshold by December, and a contractor who has moved on is far harder to chase in January than in March.",
    },
    {
      kind: "list",
      items: [
        "Payments to corporations are generally excluded, but there are exceptions — legal fees are the one that catches people out. The W-9 tells you the entity type, which is precisely why you collect it.",
        "Payments made by credit card or through a third-party settlement network are reported by the processor on a Form 1099-K. You do not also issue a 1099-NEC for those, and doing so creates a real problem for the recipient. Sort your vendor payments by method, not only by amount.",
        "If a vendor will not provide a W-9, backup withholding may apply to their payments. Making the W-9 a condition of the first payment avoids the whole conversation.",
      ],
    },
    { kind: "heading", text: "The 1099-K reconciliation every seller hits" },
    {
      kind: "paragraph",
      text: "The 1099-K you receive from a payment processor or marketplace reports gross amounts processed — before fees, before refunds, before chargebacks — and on the processor's timing rather than the date the money reached your bank.",
    },
    {
      kind: "paragraph",
      text: "Your books, if they were built from bank deposits, show net. Those two figures will never agree, and the difference is not an error you can find in an afternoon in April. Record gross sales, then fees, refunds, and chargebacks as separate lines, every month. It is fifteen minutes with the monthly payout report, and it turns a year-end reconciliation into a formality.",
    },
    {
      kind: "paragraph",
      text: "Both of these obligations get more expensive with time. Nexus keeps accruing whether or not you are watching it, and missing W-9s get harder to collect the longer you leave them. An afternoon on a nexus review and a tidy vendor file is the cheapest compliance work you will ever do.",
    },
  ],
  takeaways: [
    "Review nexus state by state at least once a year, and remember that inventory a marketplace holds for you can create it.",
    "Marketplace facilitator collection does not cover your own store, may still count toward your thresholds, and does not remove your filing obligation once you are registered.",
    "Collect a W-9 before the first payment to every vendor, and record processor gross sales, fees, and refunds separately so the 1099-K reconciles.",
  ],
  relatedSlugs: [
    "month-end-close-checklist",
    "when-to-stop-doing-your-own-books",
  ],
};

/** Newest first — the index and the sitemap both rely on this order. */
const catchUpBookkeeping: Article = {
  slug: "catch-up-bookkeeping-what-it-costs",
  title: "What catch-up bookkeeping costs, and why it is quoted separately",
  category: "Working with an accountant",
  excerpt:
    "Catch-up is not ordinary bookkeeping done late. It is reconstruction, the evidence decays while you wait, and folding it into a monthly fee hides the one number you actually need before you start.",
  published: "2026-08-31",
  metaTitle: "What catch-up bookkeeping costs, and why it is quoted separately",
  metaDescription:
    "Why catch-up bookkeeping is priced apart from a monthly fee: what drives the number, how evidence decay raises it, what prior filings do to the scope, and what you should receive at the end.",
  keywords: [
    "catch up bookkeeping cost",
    "clean up bookkeeping services",
    "behind on bookkeeping",
    "bookkeeping catch up pricing",
    "reconstruct business books",
  ],
  body: [
    {
      kind: "paragraph",
      text: "A fair number of the companies we take on arrive the same way: the books were current in February, something got busy in March, and it is now September. Nobody decided to stop. It simply stopped, and every month since has made the next one harder.",
    },
    {
      kind: "paragraph",
      text: "The first question is almost always what it costs to fix. The honest answer is that it is a separate job from the monthly work, priced separately, and quoted before anyone starts — and the reasons why are worth understanding, because they are also the reasons the number moves.",
    },
    { kind: "heading", text: "It is reconstruction, not late data entry" },
    {
      kind: "paragraph",
      text: "Ordinary bookkeeping is forward work. The month happened, you have the statements, and the questions are fresh enough that somebody remembers what the payment to the unfamiliar vendor was for. The work is mechanical because the context is still in the room.",
    },
    {
      kind: "paragraph",
      text: "Catch-up is the opposite. Nobody remembers the March transfer. The contractor who was paid in April has changed bank details twice since. Whether the deposit in May was a customer payment, a loan, or the owner moving money is now a question that has to be researched rather than recalled, and it has to be answered before the year makes any sense.",
    },
    {
      kind: "paragraph",
      text: "That research is most of the cost. The data entry is fast; deciding what a transaction actually was, eighteen months after the fact, is not.",
    },
    { kind: "heading", text: "What actually drives the number" },
    {
      kind: "steps",
      items: [
        {
          title: "How many months are open",
          body: "The obvious one, and the least interesting. Twelve months of clean transactions is a smaller job than four months of tangled ones, so the count matters less than what is inside it.",
        },
        {
          title: "How many transactions a month carries",
          body: "The same driver as the monthly fee, and for the same reason. A consultancy with sixty lines a month and an e-commerce seller with four thousand are not the same year of work, however similar the calendar looks.",
        },
        {
          title: "What state the evidence is in",
          body: "Whether the bank feed still reaches back that far, whether receipts exist for anything, whether there is a prior file to start from or a folder of exports. This is the driver that most often doubles a quote.",
        },
        {
          title: "How many accounts and entities are in scope",
          body: "Every additional bank account, card, processor, and loan is another statement series to reconcile. Two entities with money moving between them is more than twice the work of one.",
        },
        {
          title: "Whether anything has already been filed",
          body: "If a return went out on numbers that turn out to be wrong, correcting the books and correcting the filing are two different jobs, and the second one has to be decided deliberately rather than discovered.",
        },
      ],
    },
    { kind: "heading", text: "Evidence decays, and it decays on a schedule" },
    {
      kind: "paragraph",
      text: "This is the part that surprises people, and it is the reason waiting is rarely cheaper. Banks and card issuers keep downloadable history for a limited window — often a year or two, sometimes less — and accounting software feeds usually reach back far less than that. Past the window you are ordering statements, sometimes on paper, sometimes for a fee per statement, and always on somebody else's timetable.",
    },
    {
      kind: "paragraph",
      text: "Payment processors behave the same way. Detailed payout reports that reconcile gross sales, refunds, and fees are readily available for recent months and progressively less so for old ones. A closed account is worse again: once it is closed, the history can be genuinely gone.",
    },
    {
      kind: "callout",
      title: "Export what you can before you call anyone",
      text: "Whatever else you do, download every bank, card, and processor statement you can still reach, along with the detailed processor payout reports, and keep them somewhere that is not the account itself. It costs an hour, it is useful whoever ends up doing the work, and it protects you from the one version of this problem that cannot be solved with money.",
    },
    { kind: "heading", text: "The part that is not bookkeeping at all" },
    {
      kind: "paragraph",
      text: "If the open period covers a year for which something has already been filed, the scope stops being a bookkeeping question. Corrected books may change a return that has been submitted, and whether to amend is a judgement with a cost on both sides — one that belongs to whoever signs the return, informed by the corrected numbers rather than in advance of them.",
    },
    {
      kind: "paragraph",
      text: "The same applies to information returns. Contractors paid above the threshold in a prior year still needed a 1099, and a missing W-9 is much harder to collect from somebody you no longer work with than from somebody you are about to pay. Catch-up frequently surfaces both.",
    },
    {
      kind: "paragraph",
      text: "None of this is a reason to delay. It is a reason for the quote to name it explicitly rather than leaving it to be discovered in month two.",
    },
    { kind: "heading", text: "How it should be quoted" },
    {
      kind: "list",
      items: [
        "As a separate fee from the monthly rate, so you can see what the history costs and what the going-forward service costs.",
        "After somebody has actually looked — at the account list, a transaction count, and the state of the evidence — rather than from a description over the phone.",
        "With the scope written down: which months, which accounts, which entities, and what happens if something material turns up inside them.",
        "With prior filings named as in or out of scope, not left ambiguous.",
        "As a fixed number wherever the scope can be pinned down, so the incentive is to finish rather than to bill hours.",
      ],
    },
    { kind: "heading", text: "What you should have at the end" },
    {
      kind: "paragraph",
      text: "Not just a file that balances. You should end with every bank, card, and processor account reconciled to a statement through the last closed month, a balance sheet where you can say what supports each line, and a written note of the judgement calls somebody made on your behalf — the transactions that were categorised on an assumption, and what the assumption was.",
    },
    {
      kind: "paragraph",
      text: "That last document is the one people skip and the one that matters in a year, when somebody asks why a number is what it is. If a catch-up finishes without it, the work is not actually finished.",
    },
  ],
  takeaways: [
    "Catch-up is reconstruction rather than late data entry, and the research into what old transactions actually were is most of the cost.",
    "Evidence decays on a schedule: bank, card, and processor history drops out of reach with time, so waiting usually raises the price rather than deferring it.",
    "Insist on a written scope quoted separately from the monthly fee, with prior filings explicitly named as in or out of it.",
  ],
  relatedSlugs: ["when-to-stop-doing-your-own-books", "handing-over-your-books"],
};

const multiStatePayroll: Article = {
  slug: "multi-state-payroll-registration",
  title: "Where multi-state payroll actually bites",
  category: "Tax and compliance",
  excerpt:
    "Hiring one person in another state is a payroll registration, not a payroll setting. Here is the sequence that has to happen before their first payday, and the parts that catch people afterwards.",
  published: "2026-08-24",
  metaTitle: "Where multi-state payroll actually bites",
  metaDescription:
    "What a remote hire in another state actually requires: withholding and unemployment registration, which state gets the unemployment tax, reciprocity, local taxes, and year-end W-2 reporting.",
  keywords: [
    "multi state payroll",
    "remote employee payroll registration",
    "state withholding registration",
    "state unemployment insurance account",
    "payroll tax nexus remote worker",
  ],
  body: [
    {
      kind: "paragraph",
      text: "A founder hires an excellent candidate who happens to live two states away, adds them in the payroll system, picks their state from a dropdown, and runs payroll. The system accepts it. Nothing appears to be wrong for about a quarter.",
    },
    {
      kind: "paragraph",
      text: "What that dropdown did not do is register the company in that state. Payroll software will happily calculate a tax you have no account to remit it to, and the first sign of trouble is usually a notice, months later, with penalties already attached.",
    },
    { kind: "heading", text: "An employee in a state is a presence in that state" },
    {
      kind: "paragraph",
      text: "For payroll purposes, where the work is physically performed is what generally matters, not where the company is incorporated and not where the paperwork was signed. An employee working from their home in another state is normally performing work in that state, which is what creates the obligation.",
    },
    {
      kind: "paragraph",
      text: "That obligation is usually two separate registrations with two separate agencies: income tax withholding with the revenue department, and unemployment insurance with the labor or workforce agency. They are different accounts, obtained through different processes, and having one does not give you the other.",
    },
    {
      kind: "paragraph",
      text: "Several states also want a registration with the secretary of state before the tax accounts will issue — a foreign qualification, which brings its own annual report and often a registered agent. It is not a payroll form, but it frequently sits in front of the payroll forms.",
    },
    { kind: "heading", text: "The sequence, in the order it has to happen" },
    {
      kind: "steps",
      items: [
        {
          title: "Confirm where the work is actually performed",
          body: "Not where they were hired, and not where the offer letter went. Ask where they will be sitting, and ask again if they move — a relocation nobody told payroll about is one of the most common ways this breaks.",
        },
        {
          title: "Check whether a foreign qualification is needed first",
          body: "Where it is, start there, because the tax registrations may depend on it and it is the slowest step.",
        },
        {
          title: "Register for withholding and unemployment",
          body: "Both, with lead time. Account numbers can take days or weeks depending on the state, and payroll providers need the real numbers before they will file on your behalf.",
        },
        {
          title: "Set the deposit and filing frequencies",
          body: "Assigned by the state and not always the same as your home state. Getting this wrong produces late deposits even when the money was set aside.",
        },
        {
          title: "Check for local taxes underneath the state ones",
          body: "Some states carry city, county, or school district taxes with their own registrations and returns. Ohio and Pennsylvania are the usual examples, and the local layer is easy to miss because the state layer looks complete.",
        },
      ],
    },
    { kind: "heading", text: "Which state gets the unemployment tax" },
    {
      kind: "paragraph",
      text: "This is where multi-state payroll stops being clerical. Unemployment tax for one employee is generally reported to one state, and when someone works across state lines that state is determined by a sequence of tests — where the work is localised, and where the base of operations sits if it is not localised anywhere.",
    },
    {
      kind: "paragraph",
      text: "For a fully remote employee who works from home in one state, that is normally straightforward. For a regional salesperson covering four states from a home office, it needs a deliberate decision, documented at the time. Splitting one person's unemployment wages across states because the calendar looked that way is the wrong answer and creates a mess that surfaces at year end.",
    },
    {
      kind: "callout",
      title: "Reciprocity affects withholding, not registration",
      text: "Some neighbouring states have reciprocal agreements letting an employee pay income tax to their home state instead of the work state, on the strength of a certificate the employee signs. It is genuinely useful — and it only ever touches income tax withholding. It does not remove the unemployment registration, and it does not apply until you have the signed certificate on file.",
    },
    { kind: "heading", text: "What catches people after the first payroll" },
    {
      kind: "list",
      items: [
        "Employees who move mid-year, which can mean a new registration, a stopped one, and two states on one W-2.",
        "State-specific requirements that are not tax at all: paid family leave programmes, disability insurance, retirement mandates, and pay statement rules that differ by state.",
        "Accounts left open after the last employee in a state leaves — most states expect returns to keep arriving, zero or not, until the account is formally closed.",
        "New hire reporting, which is a separate filing in every state and has a short deadline.",
        "Workers compensation, which is a state-by-state matter and does not follow the payroll registration.",
      ],
    },
    { kind: "heading", text: "Year end is where the year gets graded" },
    {
      kind: "paragraph",
      text: "A W-2 has to show the right wages against the right state, and reconcile to the returns actually filed in that state during the year. If registrations were late, if an employee moved, or if unemployment was reported to the wrong state, that reconciliation is where it becomes undeniable — and January is the worst month to discover it.",
    },
    {
      kind: "paragraph",
      text: "The cheapest version of this is a short review each time you hire outside your home state, and a standing question in the process: where will this person actually be sitting. Nearly every expensive version of it began with somebody assuming the answer.",
    },
  ],
  takeaways: [
    "A remote hire in another state usually needs withholding and unemployment registrations, and sometimes a foreign qualification before either will issue.",
    "Unemployment tax generally goes to one state per employee, decided by where the work is localised — a decision to make and document deliberately, not to split across states.",
    "Reciprocity agreements only affect income tax withholding, and only once the employee certificate is on file; registration obligations remain.",
  ],
  relatedSlugs: [
    "ecommerce-sales-tax-and-1099-basics",
    "catch-up-bookkeeping-what-it-costs",
  ],
};

const handingOverBooks: Article = {
  slug: "handing-over-your-books",
  title: "How to hand your books over without losing a month",
  category: "Working with an accountant",
  excerpt:
    "Most bad transitions are not caused by the new bookkeeper. They are caused by an unclear cut-over: nobody agreed which month was the last one the old process owned, so it was owned twice or not at all.",
  published: "2026-08-17",
  metaTitle: "How to hand your books over without losing a month",
  metaDescription:
    "A practical handover sequence for changing bookkeepers: agreeing the cut-over month, keeping ownership of your own accounts, what to transfer, and the checks that prove the transition actually worked.",
  keywords: [
    "changing bookkeepers",
    "switching accountants",
    "bookkeeping handover checklist",
    "transition accounting records",
    "quickbooks access transfer",
  ],
  body: [
    {
      kind: "paragraph",
      text: "Changing bookkeepers has a reputation for going badly, and the stories are usually the same shape: a month that nobody closed, a balance that nobody could explain, an access request that took three weeks. Almost none of it is about competence. It is about a cut-over that was never actually agreed.",
    },
    { kind: "heading", text: "Name the last month the old process owns" },
    {
      kind: "paragraph",
      text: "This is the whole thing, and it takes one sentence. Decide which month is the final one the outgoing bookkeeper closes, in writing, with a date they will deliver it by. Everything after that month belongs to the new arrangement, and everything before it does not.",
    },
    {
      kind: "paragraph",
      text: "Without that sentence you get one of two failures. Either both parties assume the other has July, and July is never reconciled — which you discover in October. Or both do it, and you pay twice for a month that now exists in two versions that do not agree.",
    },
    {
      kind: "paragraph",
      text: "Pick the last month that is already complete rather than the one in progress. Handing over mid-month means splitting a reconciliation across two people, which is the single hardest way to do this.",
    },
    { kind: "heading", text: "Own your own accounts before you need to" },
    {
      kind: "paragraph",
      text: "The accounting file, the payroll account, the bill payment platform, and the document storage should all be subscribed and owned by the company, with a company email as the primary administrator. Access is granted to whoever does the work, and revoked when they stop.",
    },
    {
      kind: "paragraph",
      text: "Where the outgoing provider owns the subscription, the transfer is a request rather than a setting, and it moves at their pace. This is worth fixing while the relationship is still good, not during the exit — and it is worth fixing even if you have no plans to change anyone.",
    },
    {
      kind: "callout",
      title: "Do not let the handover be the first time you check this",
      text: "Log in to your accounting software today and look at who the billing contact and primary administrator are. If either is a person outside your company, that is a dependency you have without knowing it, and it is far easier to change on an ordinary Tuesday than during a transition.",
    },
    { kind: "heading", text: "What actually has to move" },
    {
      kind: "list",
      items: [
        "Administrative access to the accounting file, with the old provider removed only after the new one has confirmed they are in and it is the right file.",
        "Payroll and any state tax agency logins, which are the slowest to reissue and the most disruptive to be locked out of.",
        "Bank and card feed connections, which frequently break on a permissions change and are best re-tested immediately rather than at month end.",
        "The last closed trial balance, plus the reconciliation reports supporting cash, cards, and processors for that month.",
        "Whatever documentation exists on how things have been treated — recurring journals, allocations, the way owner draws have been handled.",
      ],
    },
    { kind: "heading", text: "Expect an overlap, and budget for it" },
    {
      kind: "paragraph",
      text: "The first month a new bookkeeper runs is slower and noisier than the steady state. They will ask questions about vendors you have not thought about in years, because they are learning what is normal for your business rather than following a pattern they already know.",
    },
    {
      kind: "paragraph",
      text: "That is the work being done properly, not a bad sign. It is also finite: the volume of questions should drop sharply by the second month and be near zero by the third. If it is not, that is worth raising early rather than tolerating.",
    },
    {
      kind: "paragraph",
      text: "Where the outgoing provider is willing, a short handover conversation between the two of them is worth more than any document. Twenty minutes covering the odd treatments and the things that always go wrong will save both of you a week.",
    },
    { kind: "heading", text: "The check that proves it worked" },
    {
      kind: "paragraph",
      text: "One test settles it. The opening balances in the new arrangement must agree exactly to the closing balances of the last month the old process owned — every line of the balance sheet, not just cash.",
    },
    {
      kind: "paragraph",
      text: "If they do not agree, find out why now, while somebody still remembers. A difference that goes unexplained at handover does not resolve itself; it sits in the balance sheet and turns up a year later as a number nobody can support, usually in the middle of preparing a return.",
    },
    {
      kind: "paragraph",
      text: "Ask for that comparison explicitly, as a document. A transition that cannot produce it has not finished, whatever the calendar says.",
    },
  ],
  takeaways: [
    "Agree in writing which month is the last one the outgoing bookkeeper closes — most bad handovers are a month owned twice or not at all.",
    "The company should own the accounting, payroll, and document subscriptions with a company email as administrator, so access is granted rather than transferred.",
    "Prove the transition by reconciling opening balances to the last closed month line by line, and resolve any difference while people still remember.",
  ],
  relatedSlugs: [
    "when-to-stop-doing-your-own-books",
    "catch-up-bookkeeping-what-it-costs",
  ],
};

const chartOfAccounts: Article = {
  slug: "chart-of-accounts-that-works",
  title: "What a chart of accounts should actually look like",
  category: "Month-end close",
  excerpt:
    "Most charts of accounts are too long, and they got that way one well-meant account at a time. The test is not whether it is detailed — it is whether it answers a question you actually ask.",
  published: "2026-08-10",
  metaTitle: "What a chart of accounts should actually look like",
  metaDescription:
    "How to build a chart of accounts a small company can actually run: how much detail belongs in accounts, when to use classes or departments instead, and how to clean one up without losing comparability.",
  keywords: [
    "chart of accounts small business",
    "chart of accounts best practices",
    "clean up chart of accounts",
    "quickbooks chart of accounts",
    "bookkeeping account structure",
  ],
  body: [
    {
      kind: "paragraph",
      text: "Nobody sets out to build a bad chart of accounts. They get built one reasonable decision at a time: somebody wants to see software spend separately, so an account appears. Then one for a particular subscription. Then one for the annual conference, because that year it mattered. Three years later there are two hundred accounts, eleven of them are used twice a year, and four have names that only make sense to somebody who has left.",
    },
    {
      kind: "paragraph",
      text: "The cost is not tidiness. It is that the profit and loss statement stops being readable, categorisation becomes a series of judgement calls, and the same expense lands in three different places depending on who booked it. At that point the detail has made the numbers less reliable rather than more.",
    },
    { kind: "heading", text: "The test for a new account" },
    {
      kind: "paragraph",
      text: "Before adding one, ask what decision the separate line would change. If seeing it apart from everything else would make you act differently — spend less, renegotiate, price something else — it earns an account. If the honest answer is that it would be interesting to know, it does not.",
    },
    {
      kind: "paragraph",
      text: "The second test is whether it will still be used in a year. Accounts created for a single event stay on the report forever, showing zero, quietly making everything else harder to read.",
    },
    {
      kind: "paragraph",
      text: "Most small companies are well served by something in the range of forty to eighty active accounts. That is not a rule, and a business with genuinely distinct cost structures will need more. It is a signal: past a hundred, it is worth asking which of them anybody actually looks at.",
    },
    { kind: "heading", text: "Accounts answer what, dimensions answer where" },
    {
      kind: "paragraph",
      text: "This is the distinction that keeps a chart of accounts small. The account says what the money was — rent, software, contractor labour. Anything about which part of the business it belongs to is a different question, and accounting systems have a separate tool for it: classes, departments, locations, tags, depending on the software.",
    },
    {
      kind: "paragraph",
      text: "Once you start encoding the second question into account names, the chart multiplies. Three offices and twenty expense types become sixty accounts, and adding a fourth office means creating twenty more. Keep the twenty accounts, add the office as a dimension, and you can report either way without touching the structure.",
    },
    {
      kind: "paragraph",
      text: "The same applies to anything you are tempted to put in a name after a hyphen. If an account name contains a place, a person, a project, or a year, it is usually a dimension wearing an account costume.",
    },
    { kind: "heading", text: "Structure that pays for itself" },
    {
      kind: "list",
      items: [
        "Direct costs separated from operating expenses, so gross margin is a real number rather than one somebody assembles in a spreadsheet.",
        "Payroll split enough to be useful — wages, employer taxes, benefits — but not one account per pay component.",
        "Owner activity in its own clearly named accounts, so draws, contributions, and personal spending on the company card are never mixed into operating results.",
        "A small number of parent accounts with sub-accounts underneath them, so the report can be read at either depth without being re-cut.",
        "Account names that describe the expense rather than the vendor, because vendors change and the report should not have to.",
      ],
    },
    {
      kind: "callout",
      title: "The account named after not knowing",
      text: "Almost every file we inherit has one: Ask My Accountant, Uncategorised, Miscellaneous, or a variant. Having a holding account is fine and genuinely useful. Having a balance in it at the point you close the month is not — that balance is a question you have chosen not to answer, and it is the first thing to check before filing a month.",
    },
    { kind: "heading", text: "Cleaning one up without losing your history" },
    {
      kind: "paragraph",
      text: "The instinct is to delete, and it is the wrong first move. Deleting or merging accounts rewrites how prior periods are presented, and this year stops being comparable to last year — which is the main thing a small company uses its own history for.",
    },
    {
      kind: "paragraph",
      text: "Make accounts inactive rather than deleting them, so their history stays where it was and nothing new can land there. Merge only where two accounts genuinely mean the same thing and always meant it. And make the change at a period boundary, ideally the start of a year, with a note of what changed and when, so the step in the comparatives has an explanation attached.",
    },
    {
      kind: "paragraph",
      text: "Then leave it alone. A chart of accounts is infrastructure, and its value comes from being stable enough that this year and last year can be read side by side. The best one is not the most detailed — it is the one that answers your actual questions and has not been rebuilt in three years.",
    },
  ],
  takeaways: [
    "Add an account only when seeing that line separately would change a decision, and expect most small companies to need forty to eighty active accounts.",
    "Accounts describe what the money was; use classes, departments, or tags for which part of the business it belongs to, or the chart multiplies.",
    "Clean up by making accounts inactive at a period boundary rather than deleting or merging, so prior years stay comparable.",
  ],
  relatedSlugs: [
    "month-end-close-checklist",
    "catch-up-bookkeeping-what-it-costs",
  ],
};

export const articles: readonly Article[] = [
  monthEndClose,
  stopDoingYourOwnBooks,
  ecommerceCompliance,
  catchUpBookkeeping,
  multiStatePayroll,
  handingOverBooks,
  chartOfAccounts,
];

const articlesBySlug = new Map(articles.map((article) => [article.slug, article]));

export function getAllArticleSlugs() {
  return articles.map((article) => article.slug);
}

export function getArticle(slug: string) {
  return articlesBySlug.get(slug);
}

export function getRelatedArticles(article: Article) {
  return article.relatedSlugs
    .map((slug) => articlesBySlug.get(slug))
    .filter((related): related is Article => Boolean(related));
}
