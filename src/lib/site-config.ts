export const siteConfig = {
  name: "Fincera",
  legalName: "Fincera Accounting Services",
  description:
    "Big-4 expertise meets dedicated bookkeeping, AP/AR, payroll, and fractional CFO services for growth-minded businesses in New York and beyond.",
  url: "https://finceraaccounting.com",
  phone: "(646) 347-4827",
  email: "info@finceraaccounting.com",
  address: "1178 Broadway, 3rd Floor #247, New York, NY 10001",
  calendly: "https://calendly.com",
  social: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
} as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book a Call" },
] as const;

export const services = [
  {
    slug: "bookkeeping",
    title: "Dedicated Bookkeeping",
    tagline: "Real-time books, zero chaos",
    description:
      "Your records updated continuously with automation and expert review—so you always know where you stand.",
    icon: "BookOpen",
  },
  {
    slug: "accounts-payable",
    title: "Accounts Payable",
    tagline: "Pay on time, every time",
    description:
      "Streamlined AP workflows that protect vendor relationships and eliminate costly payment errors.",
    icon: "ArrowUpRight",
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable",
    tagline: "Cash in, faster",
    description:
      "Accurate invoicing, proactive collections, and AR aging you can act on—not just stare at.",
    icon: "TrendingUp",
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    tagline: "Strategy without the full-time cost",
    description:
      "Board-ready reporting, cash flow modeling, and guidance from operators who've scaled before.",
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

export const industries = [
  "Startups",
  "SaaS",
  "E-Commerce",
  "Law Firms",
  "Healthcare",
  "Nonprofits",
  "Real Estate",
  "Construction",
] as const;

export const stats = [
  { value: "20%", label: "Average client cost savings" },
  { value: "<24h", label: "Average inquiry response" },
  { value: "100%", label: "Reviewed before delivery" },
  { value: "50+", label: "Years collective expertise" },
] as const;

export const edgePillars = [
  {
    title: "The Human Touch",
    subtitle: "Expert talent at your side",
    body: "Technology streamlines—but people empower. A dedicated accountant who learns your business, not a ticket queue.",
  },
  {
    title: "The Workflow",
    subtitle: "Built for your pace",
    body: "Kickoff to steady-state support with systems that flex as you hire, raise, or expand into new markets.",
  },
  {
    title: "The Smart Tech",
    subtitle: "One seamless stack",
    body: "QuickBooks, Xero, and modern automation fused into workflows your team actually uses.",
  },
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
    author: "Rana M.",
    role: "E-Commerce Founder",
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
      "They're knowledgeable, reliable, and always go the extra mile. Highly recommend.",
    author: "Family Cutler",
    role: "Nonprofit President & CEO",
  },
  {
    industry: "Professional Services",
    problem:
      "The founder was the bottleneck—pulling every number while trying to grow the firm.",
    solution:
      "Dedicated bookkeeper, KPI dashboard, and CFO-ready monthly reporting.",
    result:
      "Time back to sell, hire, and lead—without sacrificing financial discipline.",
    quote:
      "I finally have time to focus on my business instead of stressing over numbers.",
    author: "Muhammad U.",
    role: "Small Business Owner",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery Call",
    body: "A CPA-led conversation to map your accounting stack, compliance needs, and growth goals.",
  },
  {
    step: "02",
    title: "Onboarding",
    body: "We audit your current books, software, and workflows—then design a clean handoff plan.",
  },
  {
    step: "03",
    title: "Your Accountant",
    body: "A dedicated expert in your industry becomes your direct line—not a call center.",
  },
  {
    step: "04",
    title: "Strategic Setup",
    body: "Automation, reporting cadence, and controls aligned to how you actually operate.",
  },
  {
    step: "05",
    title: "Ongoing Partnership",
    body: "Proactive support, fast responses, and financial clarity that scales with you.",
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

export const testimonials = [
  {
    quote:
      "Service WAY beyond my expectations. Professional, reliable, and true team players.",
    author: "Scott Burch",
  },
  {
    quote:
      "They were so professional on catch-up work that now they handle our full accounting function.",
    author: "Rafay Ashraf",
  },
  {
    quote:
      "Key is their responsiveness, follow-through, and accuracy—a lot for a very fair price.",
    author: "Ron Waltz",
  },
] as const;
