export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  description:
    "Fincera is a New York accounting firm for founders who need a dedicated bookkeeper and CPA oversight—not a shared support queue. Bookkeeping, AP/AR, payroll, and fractional CFO built around the software you already use.",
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
    count: 15,
  },
} as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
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
    kicker: "New York · CPA-supervised · One named accountant",
    title: "You built the company.",
    titleMuted: "Someone should own the books.",
    body: "Fincera pairs you with a dedicated bookkeeper—QuickBooks ProAdvisor, reviewed by a Big-4-trained CPA—so cash, invoices, and close aren't still on your calendar every Sunday night.",
    bullets: [
      "Named expert who learns your chart of accounts",
      "Industry-aware setup from day one",
      "Answers in under a day, not a ticket queue",
    ],
  },
  recognition: {
    title: "Most weeks start the same way",
    body: "A founder opens the bank feed, skims unpaid invoices, and wonders whether last month's close is even trustworthy. The business is growing. The books are not.",
    before: [
      {
        title: "Cash feels like a mystery",
        body: "Money moves. You only learn where it went after the month ends—if then.",
      },
      {
        title: "AP and AR eat the week",
        body: "Vendors chase you. Clients delay. Nobody owns the aging report.",
      },
      {
        title: "Reports arrive too late",
        body: "By the time the P&L lands, the decision you needed it for is already made.",
      },
      {
        title: "You are the bottleneck",
        body: "Every number still routes through the person who should be selling, hiring, or leading.",
      },
    ],
    after: [
      {
        title: "Cash you can act on",
        body: "Weekly visibility into position and burn—without building the spreadsheet yourself.",
      },
      {
        title: "Payables and receivables that run",
        body: "Bills paid on time, invoices chased with a process, aging that stays current.",
      },
      {
        title: "Close that keeps pace",
        body: "Statements delivered while the month still matters for pricing, hiring, and runway.",
      },
      {
        title: "A partner on the books",
        body: "One accountant who knows your stack, your industry quirks, and your goals.",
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

export const stats = [
  { value: "~20%", label: "Typical cost reduction vs. in-house bookkeeping" },
  { value: "<24h", label: "Typical response time on client questions" },
  { value: "5.0", label: "Google rating from verified client reviews" },
  { value: "50+", label: "Years of combined accounting experience on the team" },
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
    width: 64,
    height: 26,
  },
  {
    id: "icaew",
    name: "ICAEW Chartered Accountants",
    shortName: "ICAEW",
    confirmed: true,
    href: "https://www.icaew.com/",
    image: "/badges/icaew.svg",
    width: 100,
    height: 28,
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
    body: "You work with a named bookkeeper who learns your vendors, payroll rhythm, and quirks—not a rotating inbox of whoever is free.",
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

export const edgePillars = [
  {
    title: "People first",
    subtitle: "The relationship",
    body: "Software moves transactions. Judgment moves decisions. You get both: a human who owns your books and tools that keep the busywork from landing on your desk.",
  },
  {
    title: "A clear operating rhythm",
    subtitle: "The cadence",
    body: "Kickoff, cleanup if needed, then a steady close cycle with check-ins that match how fast your business moves—weekly when cash is tight, monthly when you're stable.",
  },
  {
    title: "Tech that fits, not fights",
    subtitle: "The stack",
    body: "We don't force a new platform. We harden the one you already trust and connect the pieces that actually save you hours.",
  },
] as const;

/** @deprecated narrative moved to storyBeats — kept for any stray imports */
export const painPoints = [
  "Where is our cash disappearing?",
  "Managing AP and AR is a nightmare.",
  "Financial reports are too slow and lack detail.",
  "Keeping up with regulations is exhausting.",
  "We need accurate, real-time data for decisions.",
  "Manual bookkeeping wastes valuable time.",
  "We need a reliable partner—not just a vendor.",
] as const;

export const solutions = [
  "Real-time cash flow tracking",
  "Streamlined AP & AR management",
  "Accurate, timely financial reporting",
  "Expert regulation & compliance",
  "Instant financial insights",
  "Automated bookkeeping & reporting",
  "A true partner with dedicated support",
] as const;

export const caseStudies = [
  {
    industry: "E-Commerce",
    problem:
      "Hundreds of daily channel transactions left cash position unclear and month-end always late.",
    solution:
      "Automated reconciliation, channel-aware reporting, and a weekly cash snapshot the founder could trust.",
    result:
      "Books stayed investor-ready—and the operator stopped guessing where the week’s cash had gone.",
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
      "The founder was still the close process—pulling every number while trying to grow the firm.",
    solution:
      "A dedicated bookkeeper, a simple KPI pack, and monthly reporting ready for advisory conversations.",
    result:
      "Hours returned to selling and hiring—without giving up financial discipline.",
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

export const pricingTiers = [
  {
    name: "Essentials",
    price: "From $499",
    period: "/ month",
    description:
      "For solo operators and lean teams who need clean monthly books and a named bookkeeper.",
    features: [
      "Monthly bookkeeping & reconciliation",
      "Dedicated bookkeeper",
      "Standard financial statements",
      "Email support (<24h response)",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "From $899",
    period: "/ month",
    description:
      "For businesses hiring, raising, or wrestling with complex AP and AR.",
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
    price: "Custom",
    period: "",
    description:
      "Fractional CFO partnership when you need forecast, board, and strategy alongside the books.",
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
      "Flat-rate monthly pricing scoped to your volume and complexity. The free consultation produces a clear scope—no surprise line items for routine work.",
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
  title: "Thirty minutes. A clear picture of your books.",
  subtitle:
    "Book a free discovery call with a Fincera CPA, or send a note—we typically reply within a day. Bring questions about cleanup, pricing, or whether Growth vs. Essentials fits.",
  calendlyNote:
    "30-minute discovery call. Web conferencing details provided upon confirmation. Google Meet invite sent after booking.",
  reachTitle: "Talk to us directly",
  techTitle: "We work inside your tools",
  techBody:
    "QuickBooks Online, Xero, Wave, and the banks and apps already feeding your books. The goal is less tool sprawl—not another login to manage.",
} as const;
