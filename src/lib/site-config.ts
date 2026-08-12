import { googleReviewStats } from "@/lib/google-reviews";

export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  description:
    "Fincera is a US-wide accounting firm for founders, operators and property managers who need a dedicated bookkeeper and CPA oversight, not a shared support queue. Bookkeeping, AP/AR, payroll, and fractional CFO built around the software you already use.",
  url: "https://finceraaccounting.com",
  phone: "(646) 347-4827",
  email: "info@finceraaccounting.com",
  address: "1178 Broadway, 3rd Floor #247, New York, NY 10001",
  hours: "Mon, Tue, Wed & Fri · 8am–6pm ET",
  hoursDetail: {
    weekdays: "Mon, Tue, Wed & Fri: 8 AM – 6 PM",
    thursday: "Thu: Closed",
    weekend: "Sat & Sun: Closed",
  },
  location: "New York",
  promo:
    "Limited onboarding slots — dedicated bookkeeper with CPA oversight",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    "https://calendly.com/finceraaccounting/discovery-call",
  social: {
    facebook: "https://www.facebook.com/finceraaccounting",
    instagram: "https://www.instagram.com/finceraaccounting",
    linkedin: "https://www.linkedin.com/company/fincera-accounting",
    youtube: "https://www.youtube.com/@finceraaccounting",
  },
  reviewLinks: {
    google:
      "https://www.google.com/maps/place/Fincera+Accounting/@40.745264,-73.988382,17z/data=!3m1!5s0x89c259a60f43ee5f:0x1bc56a0e8bbfa86b!4m8!3m7!1s0x89c259070d440705:0x354cb99446a10760!8m2!3d40.745264!4d-73.988382!9m1!1b1!16s%2Fg%2F11wyb014p5?entry=ttu",
    googleMaps:
      "https://www.google.com/maps/place/Fincera+Accounting/@40.745264,-73.988382,17z/data=!3m1!5s0x89c259a60f43ee5f:0x1bc56a0e8bbfa86b!4m8!3m7!1s0x89c259070d440705:0x354cb99446a10760!8m2!3d40.745264!4d-73.988382!9m1!1b1!16s%2Fg%2F11wyb014p5?entry=ttu",
    birdeye: "https://reviews.birdeye.com/fincera-accounting-173877138248731",
    provenExpert: "https://www.provenexpert.com/en-us/fincera-accounting/",
    rating: "5.0",
    count: 14,
  },
} as const;

/*
  Two destinations only. Everything else now lives on the homepage as a
  section, so the nav names the two places that are genuinely separate reads.
  The CTA carries the booking action rather than a nav item.
*/
export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const footerLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/pricing", label: "How pricing works" },
  { href: "/#tools", label: "Free tools" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

/** Homepage story beats — narrative, not feature lists */
export const storyBeats = {
  hero: {
    /*
      The client's own positioning line. It is split across two elements so
      the second half can be the animated half: "precision" is the system,
      "partnership" is the person, and the whole pitch is that Fincera is both.
    */
    titleLead: "Where precision",
    titleAccent: "meets partnership.",
    /*
      What the firm does, in three sentences, in the order a founder cares:
      who is on your account, who checks the work, and what is covered.
    */
    body: "From bookkeeping to payroll, one dedicated QuickBooks ProAdvisor learns your business inside out, while a Big-4 CPA ensures every close is flawless. Trusted financial clarity, tailored for founders and operators nationwide.",
    /** The primary action Saad asked to lead with. */
    callLabel: "Book a 30-minute call with a CPA",
    callNote: "With a CPA, not a sales rep. No charge, no pitch deck.",
    closeCard: {
      label: "What lands in your inbox",
      period: "By the 15th",
      items: [
        {
          title: "Reconciled accounts",
          detail:
            "Every bank and credit-card account matched line by line, so the balance sheet is something you can build on.",
        },
        {
          title: "P&L, balance sheet, cash flow",
          detail:
            "The three statements, on the same date each month, in a format a lender or a board already recognises.",
        },
        {
          title: "AR and AP aging",
          detail:
            "Who owes you, who you owe, and what is old enough to need chasing this week rather than next quarter.",
        },
        {
          title: "A CPA's review note",
          detail:
            "Anything material flagged in plain language before it reaches you, by the person who signed the close off.",
        },
      ],
    },
  },
  founderQuestions: {
    title: "Questions your reports should answer without a phone call.",
    reassurance:
      "Most owners can read a P&L. What they cannot do is get one early enough to act on. Fincera fixes the timing first. Then the reporting is worth reading.",
    questions: [
      {
        q: "Revenue is up. Why is the bank balance flat?",
        a: "A cash view that separates timing from performance, so you can see whether it is a receivables problem or a margin problem.",
      },
      {
        q: "Can we take on this hire in Q3?",
        a: "Runway against committed payroll, not a gut check the week before the offer goes out.",
      },
      {
        q: "Are the sales tax and payroll filings actually current, in every state we operate in?",
        a: "A compliance calendar your bookkeeper owns, with filings tracked rather than remembered.",
      },
      {
        q: "Would a lender trust this in a data room?",
        a: "Reconciled, accrual-ready statements with a CPA's review behind them, in the format diligence expects.",
      },
    ],
  },
} as const;

export const services = [
  {
    slug: "bookkeeping",
    title: "Online Bookkeeping",
    tagline: "Books that stay current while you run the company",
    description:
      "Transaction categorization, bank and credit-card reconciliation, and a clean monthly close—reviewed by experts who live in QuickBooks, Xero, or Wave the way your team already does.",
    icon: "BookOpen",
  },
  {
    slug: "accounts-payable",
    title: "Accounts Payable",
    tagline: "Vendors paid correctly, on schedule",
    description:
      "Bill intake, approval workflows, and payment runs that protect vendor relationships and keep surprises out of your cash forecast.",
    icon: "Receipt",
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable",
    tagline: "Invoices that turn into cash faster",
    description:
      "Accurate invoicing, disciplined follow-up, and AR aging you can act on—so revenue isn't trapped in someone's inbox.",
    icon: "TrendingUp",
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    tagline: "Numbers that inform the next hire and the next raise",
    description:
      "Cash forecasting, KPI packages, and board-ready narratives from a finance partner who already knows how your books are built.",
    icon: "LineChart",
  },
  {
    slug: "property-management",
    title: "Property Management Accounting",
    tagline: "Owner statements, trust accounts, and a rent roll that agrees",
    description:
      "Per-property books kept inside AppFolio, Buildium, or Rent Manager: owner statements and draws, trust and security-deposit reconciliation, rent roll tied back to the ledger, CAM true-ups, and annual 1099 filing.",
    icon: "Building2",
  },
  {
    slug: "payroll",
    title: "Payroll",
    tagline: "On-time pay, multi-state compliance",
    description:
      "Payroll processing with the accuracy your team and state rules expect—so payday is routine, not a scramble.",
    icon: "Users",
  },
] as const;

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const industries = [
  "Startups",
  "SaaS Companies",
  "E-Commerce",
  "Law Firms",
  "Doctors",
  "Dentists",
  "Nonprofits",
  "Small Businesses",
  "Independent Contractors",
  "Property Managers",
  "Real Estate Agents",
  "Construction Companies",
  "Insurance Agencies",
  "Healthcare",
] as const;

/*
  The same claims the old four-up metric grid carried, written as one
  sentence. `strong` marks the figure so it still lands without needing the
  oversized-number treatment.
*/
export const statLine = [
  { text: "Your close lands by the ", strong: false },
  { text: "15th", strong: true },
  { text: ", questions come back inside ", strong: false },
  { text: "24 hours", strong: true },
  { text: ", and the work is done by a team carrying ", strong: false },
  { text: "50+ years", strong: true },
  { text: " of U.S. accounting and a ", strong: false },
  { text: `${googleReviewStats.rating.toFixed(1)} rating`, strong: true },
  {
    text: ` across ${googleReviewStats.count} verified Google reviews.`,
    strong: false,
  },
] as const;

/*
  Software we work inside rather than replace.

  Deliberately kept separate from `certificationBadges`: those are credentials
  the firm holds and can evidence. These are tools, and listing them as
  wordmarks rather than brand logos avoids implying a partner or reseller
  relationship we have not verified.
*/
/*
  The trust lanes.

  One section replaces four bands that each said a version of "here is what we
  are certified in and what we work inside": the credentials strip, the
  platform wordmark rail, the badge grid and the client rail. Splitting them
  across the page made the same claim four times and cost four scroll depths.

  Three lanes, three speeds, alternating directions. A single rail moving at
  one speed reads as a widget; lanes at different rates read as a field of
  things in motion, and the eye can rest on any one of them.

  `image` is a real logo file on disk. Where a brand has no file yet the item
  renders as a wordmark instead — a hand-approximated Stripe or Shopify mark
  would be both wrong and a trademark problem, and a wordmark is what those
  companies' own brand guidelines offer when the mark is unavailable. Dropping
  the SVG into public/logos/ and adding `image` here is the whole change.
*/
export type TrustLaneItem = {
  name: string;
  image?: string;
  /** Wordmarks and square marks cannot share one height without one looking stranded. */
  wide?: boolean;
};

export type TrustLane = {
  id: string;
  label: string;
  /** Seconds for one full pass. Different per lane, on purpose. */
  duration: number;
  reverse?: boolean;
  items: TrustLaneItem[];
};

export const trustLanes: TrustLane[] = [
  {
    id: "credentials",
    label: "Certified and supervised",
    duration: 52,
    items: [
      { name: "QuickBooks ProAdvisor", image: "/badges/quickbooks.svg", wide: true },
      { name: "CPA supervised", image: "/badges/cpa.svg" },
      { name: "Ernst & Young alumni", image: "/badges/ey.svg" },
      { name: "AICPA", image: "/badges/aicpa.svg" },
      { name: "Better Business Bureau", image: "/badges/bbb.svg", wide: true },
      { name: "Google verified reviews", image: "/badges/google.svg", wide: true },
      { name: "Bank-grade security", image: "/badges/security.svg" },
    ],
  },
  {
    id: "books",
    label: "Books, payroll and spend",
    duration: 38,
    reverse: true,
    items: [
      { name: "QuickBooks Online", image: "/badges/quickbooks.svg", wide: true },
      { name: "Xero" },
      { name: "Wave" },
      { name: "Gusto" },
      { name: "Rippling", image: "/badges/rippling.svg", wide: true },
      { name: "Bill.com", image: "/badges/bill.svg", wide: true },
      { name: "Ramp" },
      { name: "Expensify" },
      { name: "Dext", image: "/badges/dext.svg", wide: true },
    ],
  },
  {
    id: "property",
    label: "Property and commerce",
    duration: 45,
    items: [
      { name: "AppFolio", image: "/badges/appfolio.svg", wide: true },
      { name: "Buildium", image: "/badges/buildium.svg", wide: true },
      { name: "Rent Manager" },
      { name: "Stripe" },
      { name: "Shopify" },
      { name: "Expensify" },
    ],
  },
];

export const stackTools = [
  "QuickBooks Online",
  "Xero",
  "Wave",
  "AppFolio",
  "Buildium",
  "Gusto",
  "Bill.com",
  "Ramp",
  "Stripe",
  "Shopify",
  "Rent Manager",
  "Expensify",
] as const;


export const trustBadges = [
  {
    title: "QuickBooks ProAdvisor",
    body: "Every bookkeeper is a QuickBooks ProAdvisor with multi-year U.S. accounting experience.",
    image: "/badges/quickbooks.svg",
    width: 140,
    height: 36,
  },
  {
    title: "Big-4 CPA Supervised",
    body: "Work reviewed under CPA oversight rooted in Ernst & Young LLP experience.",
    image: "/badges/cpa.svg",
    width: 48,
    height: 48,
  },
  {
    title: "Google Verified Reviews",
    body: "Every review on our Google listing is from a client we have worked with, published unedited.",
    image: "/badges/google-g.svg",
    width: 48,
    height: 48,
  },
  {
    title: "Bank-Grade Security",
    body: "256-bit encryption and multi-factor authentication around your financial data.",
    image: "/badges/security.svg",
    width: 48,
    height: 48,
  },
] as const;

export const certificationBadges = [
  {
    id: "quickbooks",
    name: "QuickBooks ProAdvisor",
    shortName: "QB ProAdvisor",
    confirmed: true,
    href: "https://quickbooks.intuit.com/accountants/proadvisor/",
    image: "/badges/quickbooks.svg",
    width: 130,
    height: 34,
  },
  {
    id: "google",
    name: "Google Business Reviews",
    shortName: "Google",
    confirmed: true,
    href: "https://www.google.com/maps/place/Fincera+Accounting/@40.745264,-73.988382,17z",
    image: "/badges/google.svg",
    width: 90,
    height: 30,
  },
  {
    id: "ey",
    name: "Ernst & Young Alumni Network",
    shortName: "EY Alumni",
    confirmed: true,
    href: "https://www.ey.com/",
    image: "/badges/ey.svg",
    width: 69,
    height: 69,
    imageClassName: "h-9",
  },
  {
    id: "appfolio",
    name: "AppFolio Certified",
    shortName: "AppFolio",
    confirmed: true,
    href: "https://www.appfolio.com/",
    image: "/badges/appfolio.svg",
    width: 82,
    height: 21,
    imageClassName: "h-5",
  },
  {
    id: "buildium",
    name: "Buildium Certified",
    shortName: "Buildium",
    confirmed: true,
    href: "https://www.buildium.com/",
    image: "/badges/buildium.svg",
    width: 189,
    height: 60,
    imageClassName: "h-8",
  },
  {
    id: "rippling",
    name: "Rippling Certified",
    shortName: "Rippling",
    confirmed: true,
    href: "https://www.rippling.com/",
    image: "/badges/rippling.svg",
    width: 127,
    height: 18,
    imageClassName: "h-4",
  },
  {
    id: "dext",
    name: "Dext Certified",
    shortName: "Dext",
    confirmed: true,
    href: "https://dext.com/",
    image: "/badges/dext.svg",
    width: 620,
    height: 384,
    imageClassName: "h-8",
  },
  {
    id: "bill",
    name: "Bill.com Certified",
    shortName: "Bill.com",
    confirmed: true,
    href: "https://www.bill.com/",
    image: "/badges/bill.svg",
    width: 53,
    height: 35,
    imageClassName: "h-7",
  },
  {
    id: "aicpa",
    name: "AICPA Member Firm",
    shortName: "AICPA",
    confirmed: false,
    href: "https://www.aicpa-cima.com/",
    image: "/badges/aicpa.svg",
    width: 100,
    height: 28,
  },
  {
    id: "bbb",
    name: "BBB Accredited Business",
    shortName: "BBB",
    confirmed: false,
    href: "https://www.bbb.org/",
    image: "/badges/bbb.svg",
    width: 100,
    height: 34,
  },
] as const;

export const pricingPreview = {
  title: "What this costs depends on your books.",
  subtitle:
    "We do not sell packages, so there is no list price to quote you. Five things set the number, we walk all five on a free health check, and the flat monthly rate that comes out of it does not move unless the work does.",
} as const;

export const serviceFlow = [
  {
    slug: "bookkeeping",
    label: "Bookkeeping",
    icon: "BookOpen",
    inputs: ["Bank & card feeds", "Receipts and bills", "Last year's ledger"],
    outputs: ["Reconciled accounts", "P&L and balance sheet", "A close date you can plan around"],
  },
  {
    slug: "accounts-payable",
    label: "Accounts payable",
    icon: "Receipt",
    inputs: ["Vendor bills", "Approval rules", "Payment calendar"],
    outputs: ["Scheduled payment runs", "AP aging you can act on", "Vendor relationships intact"],
  },
  {
    slug: "accounts-receivable",
    label: "Accounts receivable",
    icon: "TrendingUp",
    inputs: ["Contracts and rates", "Billing schedule", "Customer terms"],
    outputs: ["Invoices out on time", "Disciplined follow-up", "AR aging, oldest first"],
  },
  {
    slug: "payroll",
    label: "Payroll",
    icon: "Users",
    inputs: ["Hours and salaries", "State registrations", "Benefit deductions"],
    outputs: ["On-time pay runs", "Multi-state filings", "Year-end W-2s and 1099s"],
  },
  {
    slug: "property-management",
    label: "Property management",
    icon: "Building2",
    inputs: ["Rent roll", "Trust & deposit accounts", "Owner agreements"],
    outputs: ["Owner statements and draws", "Trust accounts reconciled", "CAM true-ups and 1099s"],
  },
  {
    slug: "nonprofit",
    label: "Nonprofit",
    icon: "HeartHandshake",
    inputs: ["Grants and restrictions", "Donations and pledges", "Program budgets"],
    outputs: ["Fund accounting that holds", "Restriction tracking", "Board and Form 990 pack"],
  },
  {
    slug: "fractional-cfo",
    label: "Fractional CFO",
    icon: "LineChart",
    inputs: ["Clean monthly books", "Hiring and growth plan", "Runway questions"],
    outputs: ["Cash forecast", "KPI package", "Board-ready narrative"],
  },
] as const;

export type ServiceFlow = (typeof serviceFlow)[number];

/** The two constants in the middle of the diagram, whatever the service. */
export const serviceFlowSpine = [
  {
    title: "Your dedicated bookkeeper",
    body: "A QuickBooks ProAdvisor who learns your vendors, your rhythm and your quirks. The same person, every month.",
  },
  {
    title: "Big-4 CPA review",
    body: "Checked before it reaches you, with anything material flagged in plain language.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    body: "A short call with a CPA. We map your stack, transaction volume, industry needs, and what “caught up” should mean for you.",
  },
  {
    step: "02",
    title: "Access & diagnosis",
    body: "We review your current books and software, flag cleanup if needed, and agree on a close calendar you can live with.",
  },
  {
    step: "03",
    title: "Meet your accountant",
    body: "Your dedicated bookkeeper joins early—learns your vendors, payroll rhythm, and the questions you ask every month.",
  },
  {
    step: "04",
    title: "Stabilize the system",
    body: "Chart of accounts, bank feeds, and workflows get tightened so the next close is quieter than the last.",
  },
  {
    step: "05",
    title: "Ongoing partnership",
    body: "Steady closes, proactive flags, and a direct line when something material changes in the business.",
  },
] as const;

/*
  Engagement shapes, not price points. Every quote is scoped on the books
  health check, so publishing "from $499" advertised a package the firm does
  not actually sell — and the old OfferCatalog schema asserted that price to
  search engines as a live, in-stock offer. Names and scope stay; figures go.
*/
export const engagementTiers = [
  {
    name: "Essentials",
    scope: "Solo operators and lean teams",
    description:
      "Clean monthly books and a dedicated bookkeeper, closed on a date you can plan around.",
    features: [
      "Monthly bookkeeping & reconciliation",
      "Dedicated bookkeeper",
      "Standard financial statements",
      "Email support (under 24h response)",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    scope: "Hiring, raising, or heavy AP and AR",
    description:
      "Everything in Essentials, plus payables and receivables run as a process rather than a scramble.",
    features: [
      "Everything in Essentials",
      "AP & AR management",
      "Cash flow reporting",
      "Bi-weekly check-ins",
      "QuickBooks / Xero optimization",
    ],
    highlighted: true,
  },
  {
    name: "Executive",
    scope: "Board, lender, or investor reporting",
    description:
      "A fractional CFO partnership when forecasting and strategy sit alongside the books.",
    features: [
      "Everything in Growth",
      "Fractional CFO advisory",
      "Board & investor reporting",
      "Financial modeling & forecasting",
      "Priority same-day support",
    ],
    highlighted: false,
  },
] as const;

/** What actually moves a quote up or down, shown in place of a price table. */
export const pricingFactors = [
  {
    title: "Transaction volume",
    body: "How many bank, card, and payment-processor lines land each month. This is the single biggest driver.",
  },
  {
    title: "Accounts and entities",
    body: "One company with two accounts is not the same job as four entities with intercompany activity.",
  },
  {
    title: "AP and AR load",
    body: "Whether we are also running bill intake, approvals, payment runs, and collections follow-up.",
  },
  {
    title: "Payroll headcount",
    body: "Number of employees and contractors, and how many states you run payroll in.",
  },
  {
    title: "Starting condition",
    body: "Books that are current cost less to take over than books needing a catch-up. Cleanup is quoted separately and up front.",
  },
] as const;

/*
  The standard every engagement is held to.

  This replaced a founder block built around one named person. The claim the
  firm actually wants to make is about the review discipline, not about who
  runs it — and a page that leans on a single name reads smaller than a firm
  that can say the standard holds regardless of who is on the file.
*/
export const reviewStandard = {
  title: "Every close is signed off by a Big-4 CPA.",
  body: "Your bookkeeper does the day-to-day. A CPA trained in Big-4 review checks it before it reaches you — the same discipline used on audits, applied to a small company's month end.",
  pillars: [
    {
      title: "One person, not a queue",
      body: "A dedicated QuickBooks ProAdvisor who learns your vendors, your payroll rhythm and the questions you ask every month. You email a person, not a shared inbox.",
    },
    {
      title: "A close date you can plan around",
      body: "Kickoff, cleanup where it is needed, then a steady cycle. Statements land on the same date each month, so the number you act on is never last quarter's.",
    },
    {
      title: "Your software, not ours",
      body: "QuickBooks, Xero, Wave, AppFolio, Buildium. We tighten the workflow around what your team already opens instead of charging you to migrate.",
    },
    {
      title: "Reviewed before you see it",
      body: "Anything material is flagged in plain language by the CPA who signed the close off, ahead of the meeting where it would otherwise surface.",
    },
  ],
  specializations: [
    "Real estate & property management",
    "E-commerce",
    "Nonprofits",
    "Hospitality",
    "Medical",
    "Professional services",
  ],
} as const;

export const faqs = [
  {
    question: "How do I know your remote bookkeepers are qualified?",
    answer:
      "Every bookkeeper is a QuickBooks ProAdvisor with multi-year U.S. accounting experience, supervised by a CPA with Big-4 (Ernst & Young LLP) background. We run background checks and ongoing training—not a free-for-all contractor pool.",
  },
  {
    question: "Is my financial data safe with you?",
    answer:
      "Yes. We use 256-bit encryption and multi-factor authentication. Access is limited to the people working your engagement.",
  },
  {
    question: "What if I need help outside business hours?",
    answer:
      "Our core hours are Mon–Wed & Fri, 8am–6pm ET (closed Thursday). For urgent items, your dedicated bookkeeper can arrange coverage outside that window when the work requires it.",
  },
  {
    question: "How does your pricing work? Are there hidden fees?",
    answer:
      "There is no package price, because every set of books is different. A flat monthly rate is scoped to your transaction volume, entities, AP/AR load, payroll headcount, and the starting condition of your books. The free consultation produces that number and a clear scope, with cleanup quoted separately and up front.",
  },
  {
    question: "Can you handle my industry-specific accounting needs?",
    answer:
      "Yes. We work across e-commerce, professional services, healthcare, real estate, nonprofits, law firms, startups, SaaS, and more—with charts of accounts and workflows matched to how those businesses actually earn and spend.",
  },
  {
    question: "What if my current books are a mess?",
    answer:
      "Cleanup is a normal first chapter. We organize history, migrate what matters, and lock in a close process so you are not stuck in permanent catch-up.",
  },
  {
    question: "How quickly can you get started?",
    answer:
      "Most clients begin within one to two business days after access is granted, with a plan that minimizes disruption to your operations.",
  },
  {
    question: "What if I'm not tech-savvy?",
    answer:
      "You do not need to become a QuickBooks power user. Your bookkeeper guides setup and can deliver monthly reports by email if you prefer not to live in the software.",
  },
] as const;

export const contactPage = {
  eyebrow: "Start with a conversation",
  title: "Free books health check with a CPA",
  subtitle:
    "Thirty minutes to map your software, transaction volume, and which plan fits. Send a note instead and we typically reply within a day.",
  calendlyNote:
    "30-minute books health check. Web conferencing details provided upon confirmation. Google Meet invite sent after booking.",
  /*
    Replaces Calendly's own event-details panel, which we hide via
    hide_event_type_details — its footer link renders flush against the panel
    edge and cannot be restyled from outside the cross-origin iframe.
  */
  callFacts: [
    { icon: "Clock", label: "30 minutes", body: "Long enough to scope, short enough to fit in a normal week." },
    { icon: "Video", label: "Google Meet", body: "The invite lands in your inbox the moment you pick a slot." },
    { icon: "UserCheck", label: "With a CPA", body: "You talk to the person who reviews the work, not a sales rep." },
  ],
  callCovers: [
    "The software and bank feeds your books already run on",
    "Monthly transaction volume and where the time actually goes",
    "Whether cleanup is needed, and roughly what it would cost",
    "A flat monthly number for ongoing work",
  ],
  reachTitle: "Talk to us directly",
  techTitle: "We work inside your tools",
  techBody:
    "QuickBooks Online, Xero, Wave, and the banks and apps already feeding your books. The goal is less tool sprawl—not another login to manage.",
} as const;
