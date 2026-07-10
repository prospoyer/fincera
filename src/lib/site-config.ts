export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  description:
    "Fincera Accounting revolutionizes outdated, manual accounting through cutting-edge technology—syncing your books with management goals via top-tier accountants fluent in the software you already use.",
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
    "Dedicated bookkeeper for $25/hour — limited slots available",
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

export const services = [
  {
    slug: "bookkeeping",
    title: "Online Bookkeeping",
    tagline: "Real-time records, expert review",
    description:
      "Your financial records are updated in real time using advanced automation and expert review, giving you instant access to accurate financial data.",
    icon: "BookOpen",
  },
  {
    slug: "accounts-payable",
    title: "Accounts Payable",
    tagline: "Hassle-free AP services",
    description:
      "Fast, automated AP that ensures timely payments, zero errors, and positive vendor relationships every time.",
    icon: "ArrowUpRight",
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable",
    tagline: "Optimized AR services",
    description:
      "Accelerate cash flow with accurate invoicing, proactive collections, and AR aging you can act on—not just stare at.",
    icon: "TrendingUp",
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    tagline: "Reliable CFO services",
    description:
      "Stay ahead with comprehensive, tailored financial reports and strategic guidance that inform every major decision.",
    icon: "LineChart",
  },
  {
    slug: "payroll",
    title: "Payroll",
    tagline: "Compliant, predictable, painless",
    description:
      "Multi-state payroll processing with the accuracy your team and regulators expect.",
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
  { value: "20%", label: "Average cost savings for clients" },
  { value: "<24h", label: "Average response time to inquiries" },
  { value: "100%", label: "Error-free bookkeeping delivery rate" },
  { value: "50+", label: "Years of collective accounting expertise" },
] as const;

export const trustBadges = [
  {
    title: "QuickBooks ProAdvisor",
    body: "Every bookkeeper is a QuickBooks ProAdvisor with 5+ years of US accounting experience.",
    image: "/badges/quickbooks.svg",
    imageAlt: "QuickBooks ProAdvisor",
    width: 140,
    height: 36,
  },
  {
    title: "Big-4 CPA Supervised",
    body: "Work reviewed by a CPA with Ernst & Young LLP background and rigorous quality control.",
    image: "/badges/cpa.svg",
    imageAlt: "CPA supervised",
    width: 48,
    height: 48,
  },
  {
    title: "Google Verified Reviews",
    body: "Rated 5.0 by real clients on Google—responsive, accurate, and fairly priced.",
    image: "/badges/google-g.svg",
    imageAlt: "Google reviews",
    width: 48,
    height: 48,
  },
  {
    title: "Bank-Grade Security",
    body: "256-bit encryption and multi-factor authentication protect your financial data.",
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
    title: "Dedicated accountant support, always",
    subtitle: "Expert accounting support, at your side",
    body: "We work as part of your in-house accounting team—managing day-to-day finances while keeping you compliant and ready for what's next.",
  },
  {
    title: "Comprehensive accounting coverage",
    subtitle: "We take care of everything",
    body: "Bookkeeping, AP, AR, payroll, and CFO guidance under one roof so you can focus on growth, innovation, and success.",
  },
  {
    title: "Big-4 expertise, personalized support",
    subtitle: "The team to drive your vision",
    body: "Big-4 expert-led firm providing continuous financial expertise and personalized support from day one.",
  },
  {
    title: "Efficient processes",
    subtitle: "Cutting-edge technology & operational excellence",
    body: "We integrate QuickBooks Online, Xero, Wave, and modern automation into workflows your team actually uses.",
  },
  {
    title: "Scaling, simplified",
    subtitle: "Built to match your progress",
    body: "Flexible solutions that adapt as you hire, raise, expand into new markets, or add entities.",
  },
] as const;

export const edgePillars = [
  {
    title: "The Human Touch",
    subtitle: "The trust factor",
    body: "Technology streamlines, but people empower. We combine advanced financial tools with expert insights for a hands-on, tailored experience.",
  },
  {
    title: "The Workflow",
    subtitle: "Your growth engine",
    body: "Expert-backed workflows that flex to your company's demands—from kickoff to steady support with speed, precision, and room to grow.",
  },
  {
    title: "The Smart Tech",
    subtitle: "Your tech powerhouse",
    body: "Top-tier finance tools shaped to fit your firm—proven, perfected, and fused into one seamless system by Fincera.",
  },
] as const;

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
      "Hundreds of daily transactions made books a nightmare—reports were slow and cash position unclear.",
    solution:
      "Automated reconciliation, channel-specific reporting, and weekly cash snapshots.",
    result:
      "Complete clarity over finances for the first time—with books that stay investor-ready.",
    quote:
      "For the first time, I feel fully in control of my numbers—and that peace of mind is priceless.",
    author: "Rana mujtaba",
    role: "E-commerce operator",
  },
  {
    industry: "Nonprofit",
    problem:
      "Grant tracking and fund accounting created compliance risk and board reporting delays.",
    solution:
      "Nonprofit chart of accounts, restricted fund workflows, and audit-ready monthly closes.",
    result:
      "Timely board packages and confidence that every donor dollar is accounted for.",
    quote:
      "They're knowledgeable, reliable, and always go the extra mile. Highly recommend their nonprofit bookkeeping services.",
    author: "Arthur and Tracy Cutler",
    role: "Nonprofit President & CEO",
  },
  {
    industry: "Small Business",
    problem:
      "The founder was the bottleneck—pulling every number while trying to grow the firm.",
    solution:
      "Dedicated bookkeeper, KPI dashboard, and CFO-ready monthly reporting.",
    result:
      "Time back to sell, hire, and lead—without sacrificing financial discipline.",
    quote:
      "I finally have time to focus on my business instead of stressing over numbers. Great team.",
    author: "Muhammad Umar",
    role: "Small Business Owner",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery Call",
    body: "Book a call with a CPA. We assess your accounting stack, planning, tech, and compliance needs to fit your goals.",
  },
  {
    step: "02",
    title: "Onboarding & Core Setup",
    body: "We probe your current software, forecasts, automation, and compliance needs for a seamless handoff.",
  },
  {
    step: "03",
    title: "Your Fincera Accountant",
    body: "A dedicated industry expert connects with you, learns your challenges, and plans for short- and long-term wins.",
  },
  {
    step: "04",
    title: "Strategic Setup",
    body: "We integrate top software and workflows—focused on quality, communication, and delivery as you grow.",
  },
  {
    step: "05",
    title: "Ongoing Partnership",
    body: "Your dedicated accountant is your direct line. Reach us anytime and get proactive feedback.",
  },
] as const;

export const pricingTiers = [
  {
    name: "Essentials",
    price: "From $499",
    period: "/ month",
    description: "For solo operators and lean teams getting their books in order.",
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
    description: "For businesses hiring, raising, or managing complex AP/AR.",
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
    description: "Fractional CFO partnership for strategic finance leadership.",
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
  bio: "Over 10 years in accounting and bookkeeping with Big-4 experience at Ernst & Young. Hamza leads Fincera with a collaborative approach—integrating global and local standards while turning complex challenges into actionable steps. Clients across real estate, hospitality, medical, nonprofits, and law firms rely on his team for clarity and compliance.",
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
      "Every bookkeeper is a QuickBooks ProAdvisor with 5+ years of US accounting experience, supervised by a CPA with Big-4 (Ernst & Young LLP) background. We conduct background checks and ongoing training.",
  },
  {
    question: "Is my financial data safe with you?",
    answer:
      "Yes. We use 256-bit encryption and multi-factor authentication. Our IT infrastructure is built to keep your financial information secure at all times.",
  },
  {
    question: "What if I need help outside business hours?",
    answer:
      "We offer availability aligned with your operational schedule. Your dedicated bookkeeper is an email or call away—including early mornings, late nights, or weekends when needed.",
  },
  {
    question: "How does your pricing work? Are there hidden fees?",
    answer:
      "Transparent, flat-rate pricing with no hidden fees. During your free consultation we assess your needs and provide a clear cost breakdown.",
  },
  {
    question: "Can you handle my industry-specific accounting needs?",
    answer:
      "Yes. We work with e-commerce, retail, professional services, healthcare, real estate, nonprofits, law firms, startups, SaaS, and more—tailored to your compliance requirements.",
  },
  {
    question: "What if my current books are a mess?",
    answer:
      "We specialize in cleanup engagements—organizing records, migrating data, and setting up streamlined systems so everything is accurate and up to date.",
  },
  {
    question: "How quickly can you get started?",
    answer:
      "Most clients onboard within 1–2 business days with minimal disruption to your operations.",
  },
  {
    question: "What if I'm not tech-savvy?",
    answer:
      "Remote accounting made simple. Your dedicated bookkeeper guides you through QuickBooks Online, Xero, or Wave—and can send customized monthly reports if you prefer not to log in.",
  },
] as const;

export const contactPage = {
  eyebrow: "Let's build a brighter future for your business—together",
  title: "Work with New York's top accounting experts",
  subtitle:
    "Schedule your free consultation with our CPA. Choose a time below or send us a message—we'll respond within 24 hours.",
  calendlyNote:
    "30-minute discovery call. Web conferencing details provided upon confirmation. Google Meet invite sent after booking.",
  reachTitle: "Reach us anytime",
  techTitle: "Optimizing finances with smart technology",
  techBody:
    "Our professionals provide remote financial services with advanced tools for efficient operations, automation, and real-time data clarity.",
} as const;
