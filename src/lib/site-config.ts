import { googleReviewStats } from "@/lib/google-reviews";

export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  description:
    "Fincera is a New York-based accounting firm serving founders and property managers across the United States who need a dedicated bookkeeper and CPA oversight, not a shared support queue. Bookkeeping, AP/AR, payroll, and fractional CFO built around the software you already use.",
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
  "Pricing" was replaced with "Tools" once fixed pricing came off the site: a
  nav item promising prices that no longer exist is a broken promise. Pricing
  stays reachable as the last item of the Tools menu, so the pricing-intent
  path is not lost.
*/
export const navLinks = [
  { href: "/services", label: "Services" },
  {
    href: "/tools",
    label: "Tools",
    children: [
      { href: "/tools/books-health", label: "Books health check" },
      { href: "/tools/scope", label: "Scope your engagement" },
      { href: "/tools/close-date", label: "Close date calculator" },
      { href: "/pricing", label: "How pricing works" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/book", label: "Book a Call" },
] as const;

export const footerLinks = [
  { href: "/resources", label: "Resources" },
  { href: "/reviews", label: "Google Reviews" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

/** Homepage story beats — narrative, not feature lists */
export const storyBeats = {
  hero: {
    title: "Books closed by the 15th.",
    /*
      Typed and cycled under the fixed first line: the page's one motion
      moment. Kept short on purpose — the block reserves the tallest phrase to
      avoid reflow, so a long phrase would leave a visible hole while typing.
    */
    titleRotating: [
      "Reviewed by a CPA.",
      "Ready for a lender.",
      "Reconciled in full.",
    ],
    body: "Fincera runs bookkeeping, AP, AR, payroll, and fractional CFO for founders and operators across the US. One dedicated QuickBooks ProAdvisor learns your business. A Big-4-trained CPA signs off on every close.",
    bullets: [
      "Close lands by the 15th. That date is in the engagement, not a hope",
      "The same bookkeeper every month, by name, who knows your vendors",
      "Questions answered in under 24 hours, not routed to a queue",
    ],
    /*
      Hero card. Deliberately a plain statement of what the client receives,
      not a mock dashboard: the brief rules out fake live metrics and product
      chrome, and inventing figures like "12/12 reconciled" would be both.
    */
    closeCard: {
      label: "What lands in your inbox",
      period: "By the 15th",
      items: [
        "Reconciled bank and credit-card accounts",
        "P&L, balance sheet, and cash flow",
        "AR and AP aging, with what needs chasing",
        "A CPA's note on anything material",
      ],
    },
  },
  founderQuestions: {
    title: "Four questions your reports should answer without a phone call.",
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
        q: "Are the NY sales tax and payroll filings actually current?",
        a: "A compliance calendar your bookkeeper owns, with filings tracked rather than remembered.",
      },
      {
        q: "Would a lender trust this in a data room?",
        a: "Reconciled, accrual-ready statements with a CPA's review behind them, in the format diligence expects.",
      },
    ],
  },
  recognition: {
    title: "Most weeks start the same way",
    body: "A founder opens the bank feed, skims unpaid invoices, and wonders whether last month's close is even trustworthy. The business is growing. The books are not.",
    /*
      Paired, not two parallel lists. Each entry is one thing that changes, so
      the markup can put the before and after on the same row and the reader
      never has to work out which line answers which.
    */
    shifts: [
      {
        theme: "Cash",
        before: {
          title: "Cash feels like a mystery",
          body: "Money moves. You only learn where it went after the month ends, if then.",
        },
        after: {
          title: "Cash you can act on",
          body: "Weekly visibility into position and burn without building the spreadsheet yourself.",
        },
      },
      {
        theme: "Payables & receivables",
        before: {
          title: "AP and AR eat the week",
          body: "Vendors chase you. Clients delay. Nobody owns the aging report.",
        },
        after: {
          title: "Payables and receivables that run",
          body: "Bills paid on time, invoices chased with a process, aging that stays current.",
        },
      },
      {
        theme: "Reporting cadence",
        before: {
          title: "Reports arrive too late",
          body: "By the time the P&L lands, the decision you needed it for is already made.",
        },
        after: {
          title: "Close that keeps pace",
          body: "Statements delivered while the month still matters for pricing, hiring, and runway.",
        },
      },
      {
        theme: "Your time",
        before: {
          title: "You are the bottleneck",
          body: "Every number still routes through the person who should be selling, hiring, or leading.",
        },
        after: {
          title: "A partner on the books",
          body: "One accountant who knows your stack, your industry quirks, and your goals.",
        },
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
    imageAlt: "QuickBooks ProAdvisor",
    width: 140,
    height: 36,
  },
  {
    title: "Big-4 CPA Supervised",
    body: "Work reviewed under CPA oversight rooted in Ernst & Young LLP experience.",
    image: "/badges/cpa.svg",
    imageAlt: "CPA supervised",
    width: 48,
    height: 48,
  },
  {
    title: "Google Verified Reviews",
    body: "5.0 average from real clients on Google—responsive, accurate, fairly priced.",
    image: "/badges/google-g.svg",
    imageAlt: "Google reviews",
    width: 48,
    height: 48,
  },
  {
    title: "Bank-Grade Security",
    body: "256-bit encryption and multi-factor authentication around your financial data.",
    image: "/badges/security.svg",
    imageAlt: "Bank-grade security",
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

export const whyChoose = [
  {
    title: "One accountant who stays with you",
    subtitle: "Continuity",
    body: "You work with a dedicated bookkeeper who learns your vendors, payroll rhythm, and quirks, not a rotating inbox of whoever is free.",
  },
  {
    title: "Full-stack back office, one relationship",
    subtitle: "Coverage",
    body: "Bookkeeping, AP, AR, payroll, and CFO guidance under one roof so handoffs don't leak context between firms.",
  },
  {
    title: "Big-4 discipline, boutique attention",
    subtitle: "Quality",
    body: "CPA review culture shaped by Ernst & Young experience—applied with the responsiveness of a small partner team.",
  },
  {
    title: "Your stack, already fluent",
    subtitle: "Fit",
    body: "We meet you in QuickBooks Online, Xero, or Wave and tighten the workflow around how your team actually works.",
  },
  {
    title: "Built for the next stage, not last year's books",
    subtitle: "Scale",
    body: "Engagements flex when you hire, raise, add entities, or expand markets—without restarting from scratch.",
  },
] as const;

export const pricingPreview = {
  title: "What this costs depends on your books.",
  subtitle:
    "We do not sell packages, so there is no list price to quote you. Five things set the number, we walk all five on a free health check, and the flat monthly rate that comes out of it does not move unless the work does.",
} as const;

export const edgePillars = [
  {
    title: "People first",
    subtitle: "The relationship",
    body: "You work with a dedicated bookkeeper who learns your vendors and close rhythm. Software handles the repetitive work; your bookkeeper handles the rest.",
  },
  {
    title: "A clear operating rhythm",
    subtitle: "The cadence",
    body: "Kickoff, cleanup if needed, then a steady close cycle. Check-ins match how fast your business moves: weekly when cash is tight, monthly when you are stable.",
  },
  {
    title: "Your software, not ours",
    subtitle: "The stack",
    body: "We work in QuickBooks, AppFolio, Xero, or Wave. We tighten the workflow around what you already use instead of forcing a platform change.",
  },
] as const;

export const caseStudies = [
  {
    industry: "E-Commerce",
    problem:
      "Hundreds of daily channel transactions left cash position unclear and month-end always late.",
    solution:
      "Automated reconciliation, channel-aware reporting, and a weekly cash snapshot the founder could trust.",
    result:
      "Books stayed investor-ready. The operator stopped guessing where the week's cash had gone.",
    quote:
      "For the first time, I feel fully in control of my numbers—and that peace of mind is priceless.",
    author: "Rana Mujtaba",
    role: "E-commerce operator",
  },
  {
    industry: "Nonprofit",
    problem:
      "Restricted funds and grant tracking created board-report delays and compliance anxiety.",
    solution:
      "Nonprofit chart of accounts, restricted-fund workflows, and an audit-minded monthly close.",
    result:
      "Board packages arrived on time with a clear story for every donor dollar.",
    quote:
      "They're knowledgeable, reliable, and always go the extra mile. Highly recommend their nonprofit bookkeeping services.",
    author: "Arthur and Tracy Cutler",
    role: "Nonprofit President & CEO",
  },
  {
    industry: "Small Business",
    problem:
      "The founder was still the close process, pulling every number while trying to grow the firm.",
    solution:
      "A dedicated bookkeeper, a simple KPI pack, and monthly reporting ready for advisory conversations.",
    result:
      "Hours returned to selling and hiring without giving up financial discipline.",
    quote:
      "I finally have time to focus on my business instead of stressing over numbers. Great team.",
    author: "Muhammad Umar",
    role: "Small Business Owner",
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

export const founder = {
  name: "Hamza K.",
  role: "Founder & CPA",
  credentials: "Ex Ernst & Young · CPA · Accounting & Finance",
  bio: "Hamza spent more than a decade in accounting—including Big-4 work at Ernst & Young—before building Fincera for operators who needed a partner, not a portal. He leads with the same standard he used in large firms: accurate books, clear communication, and systems that survive growth. Clients in real estate, hospitality, healthcare, nonprofits, and professional services work with his team for clarity they can take to a board or a bank.",
  specializations: [
    "Real estate",
    "Hospitality",
    "Medical",
    "Nonprofits",
    "Law firms",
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
