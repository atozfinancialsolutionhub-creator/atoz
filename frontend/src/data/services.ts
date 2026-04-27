import {
  Shield, Heart, Car, Building, Plane, Ship, Briefcase, Users, Umbrella, Activity,
  TrendingUp, PiggyBank, BarChart3, Landmark, Home, GraduationCap, Gem, Coins,
  FileText, Receipt, ClipboardList, Calculator, CreditCard, Building2, Wallet, HandCoins,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SubService {
  slug: string;
  name: string;
  icon: LucideIcon;
  shortDesc: string;
  description: string;
  features: string[];
}

export interface ServiceCategory {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  subServices: SubService[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "insurance",
    name: "Insurance",
    icon: Shield,
    tagline: "Protect What Matters Most",
    description:
      "Comprehensive insurance solutions to safeguard your family, assets, and business. We help you choose the right coverage with up to 5% cashback on premiums.",
    subServices: [
      {
        slug: "life-health-insurance",
        name: "Life & Health Insurance",
        icon: Heart,
        shortDesc: "Secure your family's future with comprehensive life and health coverage.",
        description:
          "Life and health insurance are the foundation of any financial plan. We offer term plans, endowment policies, ULIPs, and comprehensive health insurance from top insurers. Whether you need individual coverage or a family floater, we'll find the perfect plan for your budget.",
        features: [
          "Term life insurance with high sum assured",
          "Family floater health plans",
          "Critical illness coverage",
          "Personal accident cover",
          "Senior citizen health plans",
          "Cashless hospitalization network",
        ],
      },
      {
        slug: "vehicle-insurance",
        name: "Vehicle Insurance (Commercial & Private)",
        icon: Car,
        shortDesc: "Complete motor insurance for private cars, two-wheelers, and commercial fleets.",
        description:
          "Protect your vehicles with comprehensive and third-party insurance plans. We cover private cars, two-wheelers, commercial vehicles, trucks, and fleet insurance with quick claim settlement and roadside assistance.",
        features: [
          "Comprehensive & third-party coverage",
          "Private car & two-wheeler insurance",
          "Commercial vehicle & fleet insurance",
          "Zero depreciation add-on",
          "Roadside assistance",
          "Quick claim settlement support",
        ],
      },
      {
        slug: "property-fire-stock-insurance",
        name: "Property, Fire & Stock Insurance",
        icon: Building,
        shortDesc: "Protect your property, inventory, and business premises from unforeseen events.",
        description:
          "Safeguard your real estate, office premises, warehouses, and stock inventory against fire, natural disasters, theft, and other perils. We provide tailored coverage for homeowners, landlords, and business owners.",
        features: [
          "Home & building insurance",
          "Fire and allied perils coverage",
          "Stock & inventory protection",
          "Burglary and theft insurance",
          "Natural disaster coverage",
          "Business interruption insurance",
        ],
      },
      {
        slug: "travel-insurance",
        name: "Travel Insurance",
        icon: Plane,
        shortDesc: "Travel worry-free with comprehensive domestic and international coverage.",
        description:
          "Whether you're traveling for business or leisure, our travel insurance plans cover medical emergencies, trip cancellation, baggage loss, and more. Available for individual, family, and corporate group travels.",
        features: [
          "Domestic & international coverage",
          "Medical emergency & evacuation",
          "Trip cancellation & delay",
          "Baggage loss & delay cover",
          "Corporate group travel plans",
          "Adventure sports coverage",
        ],
      },
      {
        slug: "cargo-marine-transport-insurance",
        name: "Cargo, Marine & Transport Insurance",
        icon: Ship,
        shortDesc: "Protect goods in transit across land, sea, and air.",
        description:
          "Ensure your cargo and goods are protected during transit. We offer marine cargo insurance, inland transit cover, and comprehensive transport insurance for importers, exporters, and logistics companies.",
        features: [
          "Marine cargo insurance",
          "Inland transit coverage",
          "Import & export protection",
          "Warehouse-to-warehouse cover",
          "Multi-modal transport insurance",
          "War & strike risk coverage",
        ],
      },
      {
        slug: "sme-employer-insurance",
        name: "SME & Employer Insurance",
        icon: Briefcase,
        shortDesc: "Complete business protection for small and medium enterprises.",
        description:
          "Tailored insurance packages for SMEs covering employee benefits, group health, keyman insurance, product liability, and professional indemnity. Protect your business, employees, and stakeholders.",
        features: [
          "Group health insurance for employees",
          "Keyman insurance",
          "Professional indemnity cover",
          "Product liability insurance",
          "Directors & officers liability",
          "Workmen compensation insurance",
        ],
      },
      {
        slug: "crop-cattle-insurance",
        name: "Crop & Cattle Insurance",
        icon: Activity,
        shortDesc: "Agricultural insurance for crops, livestock, and farm equipment.",
        description:
          "Protect your agricultural investments with crop insurance under PMFBY and cattle/livestock insurance. We help farmers and agri-businesses mitigate risks from weather, disease, and market fluctuations.",
        features: [
          "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
          "Weather-based crop insurance",
          "Cattle & livestock coverage",
          "Farm equipment insurance",
          "Poultry insurance",
          "Horticulture crop coverage",
        ],
      },
      {
        slug: "group-personal-accident",
        name: "Group & Personal Accident Insurance",
        icon: Users,
        shortDesc: "Accident coverage for individuals and groups with 24/7 global protection.",
        description:
          "Comprehensive accident insurance covering death, permanent disability, and temporary disability due to accidents. Available for individuals, families, and corporate groups with worldwide coverage.",
        features: [
          "Accidental death benefit",
          "Permanent total & partial disability",
          "Temporary total disability cover",
          "Medical expenses reimbursement",
          "Corporate group accident plans",
          "Worldwide 24/7 coverage",
        ],
      },
    ],
  },
  {
    slug: "investments",
    name: "Investments",
    icon: TrendingUp,
    tagline: "Grow Your Wealth Strategically",
    description:
      "Expert investment advisory to help you build wealth systematically. From mutual funds to real estate, we craft a diversified portfolio aligned with your financial goals.",
    subServices: [
      {
        slug: "mutual-fund-sip-swp-rd",
        name: "Mutual Fund, SIP, SWP & RD",
        icon: PiggyBank,
        shortDesc: "Systematic investment plans for steady long-term wealth creation.",
        description:
          "Start your wealth-building journey with mutual funds through SIP (Systematic Investment Plan), SWP (Systematic Withdrawal Plan), and RD (Recurring Deposits). We help you choose the right funds based on your risk appetite and goals.",
        features: [
          "SIP starting from ₹500/month",
          "Equity, debt & hybrid fund selection",
          "SWP for regular income",
          "Tax-saving ELSS funds",
          "Recurring deposit plans",
          "Regular portfolio reviews",
        ],
      },
      {
        slug: "equity-ulip",
        name: "Equity & ULIP",
        icon: BarChart3,
        shortDesc: "Direct equity and ULIP plans for growth-oriented investors.",
        description:
          "For investors seeking higher returns, we offer guidance on direct equity investments and Unit Linked Insurance Plans (ULIPs) that combine investment with insurance benefits.",
        features: [
          "Direct equity advisory",
          "ULIP plan comparison",
          "Market analysis & research",
          "Sector-wise portfolio allocation",
          "Risk assessment & management",
          "Tax-efficient investment structuring",
        ],
      },
      {
        slug: "real-estate-gold-bonds",
        name: "Real Estate & Gold Bonds",
        icon: Landmark,
        shortDesc: "Invest in tangible assets — property and sovereign gold bonds.",
        description:
          "Diversify your portfolio with real estate investments and Sovereign Gold Bonds (SGBs). We help identify the right properties and gold bond opportunities for capital appreciation and regular income.",
        features: [
          "Residential & commercial property advisory",
          "Sovereign Gold Bonds (SGB)",
          "Real estate investment trusts (REITs)",
          "Gold ETFs",
          "Property valuation assistance",
          "Rental yield analysis",
        ],
      },
      {
        slug: "education-marriage-retirement",
        name: "Investment for Education, Marriage & Retirement",
        icon: GraduationCap,
        shortDesc: "Goal-based investing for life's biggest milestones.",
        description:
          "Plan for your children's education, their marriage, and your own retirement with goal-based investment strategies. We create customized plans to ensure you reach each milestone comfortably.",
        features: [
          "Child education planning",
          "Marriage corpus building",
          "Retirement planning & NPS",
          "Goal-based SIP allocation",
          "Inflation-adjusted projections",
          "Regular milestone tracking",
        ],
      },
      {
        slug: "fixed-deposits-bonds",
        name: "Fixed Deposits & Bonds",
        icon: Coins,
        shortDesc: "Safe, guaranteed-return instruments for conservative investors.",
        description:
          "For risk-averse investors, we offer high-yield fixed deposit options from top banks and NBFCs, corporate bonds, and government securities for stable, predictable returns.",
        features: [
          "Bank & corporate fixed deposits",
          "Government bonds & securities",
          "Tax-free bonds",
          "Corporate NCD investments",
          "Senior citizen special FD rates",
          "Laddering strategy for liquidity",
        ],
      },
      {
        slug: "nps-ppf-sukanya",
        name: "NPS, PPF & Sukanya Samriddhi",
        icon: Gem,
        shortDesc: "Government-backed savings schemes for long-term security.",
        description:
          "Maximize tax savings and build a secure future with National Pension System (NPS), Public Provident Fund (PPF), and Sukanya Samriddhi Yojana. These government schemes offer guaranteed returns with tax benefits.",
        features: [
          "NPS Tier-I & Tier-II accounts",
          "PPF account setup & management",
          "Sukanya Samriddhi for girl children",
          "Tax benefit optimization under 80C/80CCD",
          "Pension annuity planning",
          "Long-term wealth comparison",
        ],
      },
    ],
  },
  {
    slug: "tax-loans",
    name: "Tax & Loans",
    icon: FileText,
    tagline: "Simplify Compliance, Access Capital",
    description:
      "Expert tax filing, GST compliance, and loan facilitation services. We ensure you meet all regulatory requirements while optimizing your tax liability.",
    subServices: [
      {
        slug: "individual-tax-filing",
        name: "Individual Tax Filing (ITR)",
        icon: Receipt,
        shortDesc: "Hassle-free income tax return filing for salaried and self-employed individuals.",
        description:
          "We handle your entire ITR filing process — from income computation and deduction optimization to e-filing and verification. Whether you're salaried, a freelancer, or have multiple income sources, we've got you covered.",
        features: [
          "Salaried & self-employed ITR filing",
          "Capital gains computation",
          "Deduction optimization (80C, 80D, etc.)",
          "Rental income & HRA calculations",
          "Previous year ITR filing",
          "Tax refund tracking",
        ],
      },
      {
        slug: "company-tax-filing",
        name: "Company Tax Filing",
        icon: ClipboardList,
        shortDesc: "Corporate tax compliance for firms, LLPs, and companies.",
        description:
          "Complete corporate tax filing services for partnership firms, LLPs, private limited companies, and trusts. We ensure timely compliance, advance tax planning, and TDS management.",
        features: [
          "Partnership firm & LLP tax filing",
          "Private limited company returns",
          "Advance tax computation & payment",
          "TDS return filing",
          "Tax audit under Section 44AB",
          "Transfer pricing documentation",
        ],
      },
      {
        slug: "gst-filing-consultation",
        name: "GST Filing & Consultation",
        icon: Calculator,
        shortDesc: "End-to-end GST compliance including registration, filing, and advisory.",
        description:
          "From GST registration to monthly/quarterly return filing and annual reconciliation, we manage your complete GST compliance. Our experts also provide advisory on GST planning and input tax credit optimization.",
        features: [
          "GST registration (new & amendment)",
          "Monthly GSTR-1 & GSTR-3B filing",
          "Quarterly GSTR-4 for composition",
          "Annual GSTR-9 return",
          "Input Tax Credit (ITC) optimization",
          "GST audit & reconciliation",
        ],
      },
      {
        slug: "portfolio-management",
        name: "Portfolio Management",
        icon: BarChart3,
        shortDesc: "Professional portfolio management for optimized returns.",
        description:
          "Our portfolio management service provides personalized investment strategies, regular rebalancing, and performance tracking to maximize your returns while managing risk effectively.",
        features: [
          "Personalized asset allocation",
          "Regular portfolio rebalancing",
          "Performance tracking & reporting",
          "Risk profiling & management",
          "Tax-efficient portfolio structuring",
          "Quarterly review meetings",
        ],
      },
      {
        slug: "personal-loans",
        name: "Personal & Consumer Loans",
        icon: Wallet,
        shortDesc: "Quick personal and consumer loans at competitive interest rates.",
        description:
          "Access personal loans, consumer durable loans, and credit lines at competitive rates. We work with multiple banks and NBFCs to find you the best deal with minimal documentation.",
        features: [
          "Personal loans up to ₹25 lakhs",
          "Consumer durable financing",
          "Credit line facilities",
          "Balance transfer options",
          "Minimal documentation",
          "Quick disbursement",
        ],
      },
      {
        slug: "business-loans",
        name: "Business & MSME Loans",
        icon: Building2,
        shortDesc: "Business financing solutions for growth and working capital needs.",
        description:
          "Fuel your business growth with working capital loans, term loans, equipment financing, and MSME-specific schemes including Mudra loans and CGTMSE-backed lending.",
        features: [
          "Working capital loans",
          "Business term loans",
          "MSME & Mudra loans",
          "Equipment & machinery financing",
          "Loan against property",
          "CGTMSE-backed lending",
        ],
      },
      {
        slug: "home-property-loans",
        name: "Home & Property Loans",
        icon: Home,
        shortDesc: "Home purchase, construction, and property loans at best rates.",
        description:
          "Realize your dream of homeownership with competitive home loans. We also offer loans against property, construction finance, and home improvement loans from leading banks.",
        features: [
          "Home purchase loans",
          "Construction finance",
          "Loan against property (LAP)",
          "Home improvement loans",
          "Balance transfer & top-up",
          "Interest rate comparison across banks",
        ],
      },
      {
        slug: "gold-vehicle-loans",
        name: "Gold & Vehicle Loans",
        icon: HandCoins,
        shortDesc: "Quick gold loans and vehicle financing options.",
        description:
          "Get instant liquidity with gold loans or finance your new vehicle purchase. We offer competitive rates and flexible repayment options for both gold and vehicle loans.",
        features: [
          "Gold loan at competitive rates",
          "New car & two-wheeler loans",
          "Used vehicle financing",
          "Commercial vehicle loans",
          "Flexible EMI options",
          "Instant gold loan disbursement",
        ],
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getSubServiceBySlug(
  categorySlug: string,
  serviceSlug: string
): { category: ServiceCategory; subService: SubService } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const subService = category.subServices.find((s) => s.slug === serviceSlug);
  if (!subService) return undefined;
  return { category, subService };
}
