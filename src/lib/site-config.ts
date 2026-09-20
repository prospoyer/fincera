import { googleReviewStats } from "@/lib/google-reviews";

export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  /*
    The homepage meta description, the manifest description and the JSON-LD
    description. Kept under ~155 characters so Google shows the whole thing:
    the previous 250-character version was cut mid-sentence in results, and
    the half that survived was the part about a support queue. Services first,
    then the industries, then the one differentiator.
  */
  description:
    "Outsourced bookkeeping, AP & AR, payroll and fractional CFO for property managers, nonprofits, law firms and growing US businesses, reviewed by a CPA.",
  url: "https://finceraaccounting.com",
  phone: "(646) 347-4827",
  email: "info@finceraaccounting.com",
  address: "1178 Broadway, 3rd Floor #247, New York, NY 10001",
  hours: "Monday–Friday · 8am–6pm ET",
  hoursDetail: {
    weekdays: "Mon–Fri: 8 AM – 6 PM",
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
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const footerLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/#pricing", label: "How pricing works" },
  { href: "/#tools", label: "Free tools" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/email-policy", label: "Email Policy" },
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
      What the firm does, in the order a founder cares: who is on your
      account, who checks the work, and who it is for.

      Platform-neutral on purpose. This used to open on "one dedicated
      QuickBooks ProAdvisor", which told a property manager running AppFolio
      or Buildium in the first sentence that the firm was not for them — and
      property management is the first industry on the list. The logo rail
      directly underneath names every platform, so nothing is lost by not
      naming one here. "Flawless" went with it: no review process can promise
      that, and the claim invites the reader to test it.
    */
    body: "From bookkeeping to payroll, one dedicated bookkeeper works inside the software you already run and learns your business inside out, and a CPA reviews every close before it reaches you. For founders and operators across the US.",
    /** The primary action Saad asked to lead with. */
    callLabel: "Book a free 30-minute call",
    callNote: "No charge, no sales rep, no pitch deck.",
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
        q: "Is payroll actually current in every state we run it in?",
        a: "A compliance calendar your bookkeeper owns, with payroll filings tracked rather than remembered.",
      },
      {
        q: "Would a lender trust this in a data room?",
        a: "Reconciled, accrual-ready statements, reviewed before they leave us and in the format diligence expects.",
      },
    ],
  },
} as const;

/*
  What the firm sells: four services, in the order Saad lists them.

  Property management used to be a fifth entry here, which put it in the
  footer, the contact form and the OfferCatalog structured data as if it were a
  product. It is an industry the firm serves — bookkeeping, AP & AR and payroll
  for property managers — so it lives in `industries`, and nothing on the site
  offers it as a separate service.

  AP and AR are one service here and two chips in the flow diagram. What a
  client hands over for payables is genuinely different from receivables, so
  the diagram keeps them apart; everywhere a service is named as something to
  buy, it is one.
*/
export const services = [
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    tagline: "Books that stay current while you run the company",
    description:
      "Transaction categorization, bank and credit-card reconciliation, and a clean monthly close, kept inside the software you already run: QuickBooks, Xero, Wave, AppFolio or Buildium.",
    icon: "BookOpen",
  },
  {
    slug: "accounts-payable-receivable",
    title: "Accounts Payable & Receivable",
    tagline: "Vendors paid on schedule, invoices turned into cash",
    description:
      "Bill intake, approval workflows and payment runs for what you owe; accurate invoicing, disciplined follow-up and a usable AR aging for what you are owed.",
    icon: "Receipt",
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
    slug: "payroll",
    title: "Payroll",
    tagline: "On-time pay, multi-state compliance",
    description:
      "Payroll processing with the accuracy your team and state rules expect, so payday is routine rather than a scramble.",
    icon: "Users",
  },
] as const;

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "not-sure", label: "Not sure yet" },
] as const;

/*
  The industries the firm specialises in, as Saad set them out.

  This replaced a fourteen-name list — doctors, dentists, SaaS, construction,
  insurance agencies — that described everyone and so specialised in no one.
  Five a prospect can find themselves in. The proof section tabs, the About
  orbit, the footer and the JSON-LD all read from here.
*/
export const industries = [
  "Property Management",
  "Nonprofits",
  "Law Firms",
  "Small & Medium Businesses",
  "PE/VC-Backed Businesses",
] as const;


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
      /*
        AICPA and BBB are gone from this lane.

        Their files were not real marks — each was a hand-drawn rectangle with
        the acronym set in Arial, which is a fabricated credential badge
        whatever the intent. Both also carry `confirmed: false` in
        no evidence on file that the firm holds them. Showing an invented BBB accreditation mark is a trademark and
        false-advertising problem, not a styling one. If the firm does hold
        either, add the real supplied asset and flip `confirmed`.
      */
      { name: "QuickBooks ProAdvisor", image: "/badges/quickbooks.svg", wide: true },
      { name: "CPA supervised", image: "/badges/cpa.svg" },
      { name: "Ernst & Young alumni", image: "/badges/ey.svg" },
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
      { name: "Xero", image: "/badges/xero.svg" },
      { name: "Wave" },
      { name: "Gusto", image: "/badges/gusto.svg" },
      { name: "Rippling", image: "/badges/rippling.svg", wide: true },
      { name: "Bill.com", image: "/badges/bill.svg", wide: true },
      { name: "Ramp" },
      { name: "Expensify", image: "/badges/expensify.svg" },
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
      { name: "Stripe", image: "/badges/stripe.svg" },
      { name: "Shopify", image: "/badges/shopify.svg" },
      { name: "Expensify", image: "/badges/expensify.svg" },
    ],
  },
];


export const pricingPreview = {
  title: "What this costs depends on your books.",
  subtitle:
    "We do not sell packages, so there is no list price to quote you. Five things set the number, we walk all five on a free health check, and the flat monthly rate that comes out of it does not move unless the work does.",
} as const;

/*
  The flow diagram's picker: services only.

  Property management and nonprofit sat here as chips beside bookkeeping and
  payroll, which put two industries in a row of services and made both read as
  products. They are in `industries` now, and the chips are the four services,
  with AP and AR drawn separately because what you hand over for each differs.
*/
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
    slug: "fractional-cfo",
    label: "Fractional CFO",
    icon: "LineChart",
    inputs: ["Clean monthly books", "Hiring and growth plan", "Runway questions"],
    outputs: ["Cash forecast", "KPI package", "Board-ready narrative"],
  },
] as const;


/** The two constants in the middle of the diagram, whatever the service. */
export const serviceFlowSpine = [
  {
    title: "Your dedicated bookkeeper",
    body: "Works inside the software you already run, and learns your vendors, your rhythm and your quirks. The same person, every month.",
  },
  {
    title: "CPA review",
    body: "Checked before it reaches you, with anything material flagged in plain language.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    body: "A short call. We map your software, transaction volume and industry, and what “caught up” should mean for you.",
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

/**
 * What actually moves a quote up or down, shown in place of a price table.
 *
 * `measure` is the unit the driver is counted in, and it exists because the
 * section sets these as the numbered lines of a blank worksheet. A form's box
 * carries the unit above the space where the figure goes — "lines / month",
 * not "volume" — so the reader can see what would be counted without a figure
 * ever being asserted. Each one is the measure already named in its own
 * `body`, not a new claim.
 */
export const pricingFactors = [
  {
    title: "Transaction volume",
    body: "How many bank, card, and payment-processor lines land each month. This is the single biggest driver.",
    measure: "Lines / month",
  },
  {
    title: "Accounts and entities",
    body: "One company with two accounts is not the same job as four entities with intercompany activity.",
    measure: "Accounts · entities",
  },
  {
    title: "AP and AR load",
    body: "Whether we are also running bill intake, approvals, payment runs, and collections follow-up.",
    measure: "Bills · invoices",
  },
  {
    title: "Payroll headcount",
    body: "Number of employees and contractors, and how many states you run payroll in.",
    measure: "Heads · states",
  },
  {
    title: "Starting condition",
    body: "Books that are current cost less to take over than books needing a catch-up. Cleanup is quoted separately and up front.",
    measure: "Current / catch-up",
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
  /*
    The one band that is about the credential, so it is stated here once and
    in full, and the bands either side can refer to "the review" without
    repeating it. The title used to say "Big-4 CPA" and the body said "CPA" and
    "Big-4" again, directly under a hero and a flow diagram that had each just
    said CPA twice.
  */
  title: "Every close is reviewed before it reaches you.",
  body: "Your bookkeeper does the day-to-day. A CPA with Big-4 audit experience checks it first — the same discipline used on audits, applied to your month end.",
  pillars: [
    {
      title: "One person, not a queue",
      body: "A dedicated bookkeeper who learns your vendors, your payroll rhythm and the questions you ask every month. You email a person, not a shared inbox.",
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
      body: "Anything material is flagged in plain language before the close is signed off, not in the meeting where it would otherwise surface.",
    },
  ],
} as const;

/*
  The bench.

  Saad Khan is the only real name on this bench. The founder's card was
  removed at his own request, along with his name everywhere else on the site
  (see `withCurrentName` in proof-section.tsx for the reviews that named him).
  The firm-level Big-4 line now lives where it always did — the review-standard
  band, the credential badges and the FAQ — and is no longer attached to a card.

  ── The remaining nine names are placeholders. Replace them before launch. ──

  They exist because the page needed to look finished, and nine cards reading
  "Profile pending" did not. They are not staff, and nothing outside these
  cards asserts them:

  - No Person JSON-LD is emitted for any member. A placeholder rendered on a
    page is a design state a visitor can read as such; the same placeholder in
    structured data is a machine-readable claim to search engines that eight
    named employees work here, which is a different kind of statement and not
    one this file will make. Add the schema once the names are real.
  - The portraits are drawn, not photographed. A stock headshot is a real
    person who does not work here, and borrowing a face is a worse claim than
    an obvious illustration. `image` on a member swaps the drawing for a real
    headshot the moment one exists.

  The card survives the swap in both directions: fill in `name`, `initials`
  and `image` and nothing in the component changes.
*/
export type TeamMember = {
  /** Two letters, used when there is neither a headshot nor a drawn portrait. */
  initials: string;
  /** Real for the first seat only; placeholder for the rest. See above. */
  name?: string;
  role: string;
  /** What the seat does. True of the role today, whoever ends up in it. */
  bio: string;
  /**
   * A bridge tone — the hues that already lie between the brand's navy and its
   * gold. The four steps cycle across the row, so the grid gains colour without
   * introducing a fifth brand colour, and each row of four walks the same walk.
   */
  tint: string;
  /** A real headshot, once there is one. Drawn portrait until then. */
  image?: string;
};

export const team = {
  title: "The people who touch your file.",
  body:
    "Small on purpose. You are not handed to whoever is free this week — the same names sit on your books every month, and you know which one to email.",
  members: [
    {
      initials: "SK",
      name: "Saad Khan",
      role: "Lead Bookkeeper",
      bio: "A QuickBooks ProAdvisor who learns your vendors, your payroll rhythm and the questions you ask every month. The same person, every month.",
      tint: "var(--tide)",
    },
    {
      initials: "AH",
      name: "Andrew Hopkins",
      role: "Senior Bookkeeper",
      bio: "Carries a full book of monthly closes — bank and card reconciliations, clean categorisation, and the question asked in week two rather than at year end.",
      tint: "var(--sea)",
    },
    {
      initials: "SV",
      name: "Simon Vance",
      role: "Senior Bookkeeper",
      bio: "Second set of eyes before a close is signed off: reconciliation breaks, anything on the balance sheet that moved without being asked, and the fix explained in plain language.",
      tint: "var(--moss)",
    },
    {
      initials: "NR",
      name: "Nathan Reed",
      role: "Onboarding & Cleanup Lead",
      bio: "Owns the first ninety days — catch-up months, a chart of accounts worth keeping, and an opening balance sheet the following closes can stand on.",
      tint: "var(--brass)",
    },
    {
      initials: "AS",
      name: "Ayesha Siddiqui",
      role: "Client Manager",
      bio: "Owns the close calendar and the compliance dates, so filings are tracked rather than remembered and nothing lands on you as a surprise.",
      tint: "var(--tide)",
    },
    {
      initials: "ZI",
      name: "Zainab Iqbal",
      role: "Senior Accountant",
      bio: "Takes the closes that need judgement — accruals, prepaids, intercompany activity, and the balance sheet lines a review actually stops on.",
      tint: "var(--sea)",
    },
    {
      initials: "BA",
      name: "Bilal Ahmed",
      role: "Payroll Specialist",
      bio: "Runs the pay runs themselves — hours, deductions and on-time pay in every state you operate in, so payday stays routine.",
      tint: "var(--moss)",
    },
    {
      initials: "UR",
      name: "Usman Raza",
      role: "Payroll Compliance Lead",
      bio: "Owns state payroll registrations and the year-end W-2 and 1099 cycle, and keeps the deadline calendar that stops any of it arriving as a surprise.",
      tint: "var(--brass)",
    },
    {
      initials: "FM",
      name: "Fatima Malik",
      role: "AP & AR Specialist",
      bio: "Runs bill intake, approval routing and payment runs, and follows up the invoices that have gone quiet — so money coming in is tracked as carefully as money going out.",
      tint: "var(--tide)",
    },
    {
      initials: "OF",
      name: "Omar Farooq",
      role: "CFO Advisory",
      bio: "Turns a closed month into a forecast: cash runway, scenario models, and the board or lender pack that has to stand up to being questioned.",
      tint: "var(--sea)",
    },
  ] satisfies TeamMember[],
} as const;

/*
  The one member with no login.

  A real detail, kept short. It is the only unserious thing on a page about
  reconciliations, which is exactly why it works — and why it gets one line
  rather than a paragraph.
*/
export const officeCat = {
  name: "Smokie",
  breed: "British Shorthair",
  role: "Office cat",
  title: "Chief Nap Officer",
  body:
    "Smokie is the only member of the firm without a login. He supervises the close from the warm side of the monitor, has never once been asked to explain a variance, and is the reason there is a lint roller by the door.",
  /** The actual animal. The one portrait on this page that is a photograph. */
  image: "/team/smokie.jpg",
  facts: [
    { label: "Breed", value: "British Shorthair" },
    { label: "Tenure", value: "Since the first close" },
    { label: "Billable hours", value: "None on record" },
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
      "Our core hours are Monday to Friday, 8am–6pm ET. For urgent items, your dedicated bookkeeper can arrange coverage outside that window when the work requires it.",
  },
  {
    question: "How does your pricing work? Are there hidden fees?",
    answer:
      "There is no package price, because every set of books is different. A flat monthly rate is scoped to your transaction volume, entities, AP/AR load, payroll headcount, and the starting condition of your books. The free consultation produces that number and a clear scope, with cleanup quoted separately and up front.",
  },
  {
    question: "Can you handle my industry-specific accounting needs?",
    answer:
      "Yes. We specialise in property management, nonprofits, law firms, small and medium businesses, and PE/VC-backed companies, with charts of accounts and close workflows matched to how each one actually earns and spends.",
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
    { icon: "UserCheck", label: "Not a sales rep", body: "You talk to someone who reviews books for a living." },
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
    "QuickBooks Online, Xero, Wave, AppFolio, Buildium, and the banks and apps already feeding your books. The goal is less tool sprawl, not another login to manage.",
} as const;
