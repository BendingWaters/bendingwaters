import amaZumaHero from "@/public/images/work/ama-zuma-hero.webp";
import exepathHero from "@/public/images/work/exepath-hero.webp";
import nidcFoundationHero from "@/public/images/work/nidc-foundation-hero.webp";
import oaksplaceMontessoriHero from "@/public/images/work/oaksplace-montessori-hero.webp";
import type {
  HomeCapabilitiesData,
  HomeConversionData,
  HomeEcosystemData,
  HomeInsightsData,
  HomeRealEstateData,
  HomeSelectedWorkData,
  HomeThesisData,
} from "@/types/home";

/**
 * Authoritative structured content for Homepage Sections HP-02 through HP-08.
 *
 * Content governance & factual accuracy locks:
 * - Grounded strictly in verified Bending Waters Africa copy, case studies (`/work/*`),
 *   and published articles (`/blog/*`) documented in `docs/audit/` and `docs/architecture/`.
 * - Permanently excludes all NP Digital / third-party template remnants (`DEC-010`).
 * - Omits unverified stats, client logo bars, testimonials (`DEC-011`, `DEC-013`),
 *   unconfirmed AI SaaS availability (`DEC-022`), and unconfirmed WhatsApp/phone/SLA
 *   channels (`DEC-020`) until explicit stakeholder confirmation.
 * - Prepared for straightforward future CMS integration (e.g., Sanity) without premature
 *   abstraction or runtime CMS coupling during Phase 13.
 */

export const HOME_THESIS_DATA: HomeThesisData = {
  eyebrow: "Our thesis",
  locationNote: "Ikeja, Lagos · Africa & EMEA",
  headlinePrimary: "Raising zebras, not unicorns.",
  headlineSecondary: "Bending what’s possible, without breaking what matters.",
  body: "Bending Waters Africa partners with founders and organisations who have built something real—helping turn attention into durable brand equity, conversion-ready digital platforms, and consistent commercial revenue.",
  cta: {
    label: "Read our story and philosophy",
    href: "/about",
    analyticsLocation: "homepage_thesis",
    analyticsEvent: "cta_click",
  },
  arcLabel: "Three-stage growth progression",
  stages: [
    {
      index: "01",
      title: "The Foundation",
      focus: "Clarity & Viability",
      summary:
        "Articulating commercial positioning, testing offer clarity, and building structural brand integrity before scaling spend.",
    },
    {
      index: "02",
      title: "The Process",
      focus: "Systems & Workflows",
      summary:
        "Engineering conversion-focused websites, search foundations, and accountable digital marketing workflows that compound.",
    },
    {
      index: "03",
      title: "The Flight",
      focus: "Authority & Expansion",
      summary:
        "Applying data-driven decision systems and regional positioning to expand footprint, pricing power, and market trust.",
    },
  ],
} as const;

export const HOME_ECOSYSTEM_DATA: HomeEcosystemData = {
  eyebrow: "The Bending Waters Ecosystem",
  headlinePrimary: "Five units.",
  headlineSecondary: "One compounding growth flywheel.",
  summary:
    "Rather than working as a siloed agency, Bending Waters Africa connects client execution, owned media, data intelligence, learning, and venture amplification into one reinforcing system.",
  primaryLink: {
    label: "Explore the ecosystem",
    href: "/ecosystem",
    analyticsLocation: "homepage_ecosystem",
    analyticsEvent: "cta_click",
  },
  secondaryLink: {
    label: "Discover BW Labs",
    href: "/ai",
    analyticsLocation: "homepage_ecosystem",
    analyticsEvent: "cta_click",
    serviceCategory: "ai_labs",
  },
  units: [
    {
      id: "bw-marketing-collective",
      index: "01",
      name: "BW Marketing Collective",
      role: "Client Execution Engine",
      status: "Active",
      summary:
        "The core commercial agency delivering brand strategy, identity design, conversion websites, technical SEO, and full-funnel digital marketing for ambitious organisations.",
      capabilities: [
        "Brand Strategy & Identity",
        "Websites & Digital Platforms",
        "SEO, AEO & Performance Marketing",
      ],
      href: "/services",
      linkLabel: "Explore client services",
      scopeNote:
        "Active client execution across SMB, startup, and enterprise engagements alongside our dedicated real estate marketing practice.",
      svgPath: "M 28 140 C 96 140, 114 40, 212 40",
      nodeY: 40,
    },
    {
      id: "bw-media",
      index: "02",
      name: "BW Media",
      role: "Owned Media & Publishing",
      status: "Active",
      summary:
        "Owned editorial publishing and storytelling channels—including practical African marketing playbooks and YouTube programming—built to grow informed business audiences.",
      capabilities: [
        "Editorial Playbooks & Insights",
        "YouTube & Founder Storytelling",
        "Audience Development Systems",
      ],
      href: "/blog",
      linkLabel: "Read editorial insights",
      scopeNote:
        "Publishing practical African marketing insights and YouTube programming under @bendingwaters.",
      svgPath: "M 28 140 C 102 140, 122 90, 212 90",
      nodeY: 90,
    },
    {
      id: "bw-labs",
      index: "03",
      name: "BW Labs",
      role: "AI, Data & Automation",
      status: "Active",
      summary:
        "Our data and technology practice applying audience intelligence, conversion analytics, attribution structure, and workflow automation to sharpen commercial marketing decisions.",
      capabilities: [
        "Audience Profiling & Market Signals",
        "Conversion & Attribution Analytics",
        "Marketing Workflow Automation",
      ],
      href: "/ai",
      linkLabel: "Explore BW Labs",
      scopeNote:
        "Active audience intelligence, analytics, and automation practice supporting client growth systems.",
      svgPath: "M 28 140 L 212 140",
      nodeY: 140,
    },
    {
      id: "bw-academy",
      index: "04",
      name: "BW Academy",
      role: "Learning & Capability Building",
      status: "Ecosystem Unit",
      summary:
        "Structured business education, practical marketing frameworks, and community learning initiatives supporting African founders and internal marketing teams.",
      capabilities: [
        "Founder & Team Enablement",
        "Applied Growth Frameworks",
        "Community Learning Formats",
      ],
      href: "/ecosystem#bw-academy",
      linkLabel: "View Academy scope",
      scopeNote:
        "Structured learning and founder enablement initiatives developed within the Bending Waters ecosystem.",
      svgPath: "M 28 140 C 102 140, 122 190, 212 190",
      nodeY: 190,
    },
    {
      id: "bw-ventures",
      index: "05",
      name: "BW Ventures",
      role: "Incubation & Amplification",
      status: "Ecosystem Unit",
      summary:
        "Long-term venture support, strategic mentorship, and growth amplification backing resilient, revenue-grounded African zebra businesses ready to scale.",
      capabilities: [
        "Strategic Growth Advisory",
        "Ecosystem Media Amplification",
        "Selective Minority-Equity Alignment",
      ],
      href: "/ecosystem#bw-ventures",
      linkLabel: "View Ventures scope",
      scopeNote:
        "Selective venture advisory and amplification supporting proven, revenue-grounded African businesses.",
      svgPath: "M 28 140 C 96 140, 114 240, 212 240",
      nodeY: 240,
    },
  ],
} as const;

export const HOME_CAPABILITIES_DATA: HomeCapabilitiesData = {
  eyebrow: "Capabilities",
  headlinePrimary: "Core capabilities.",
  headlineSecondary: "Engineered to turn attention into revenue.",
  summary:
    "Five core disciplines delivered through BW Marketing Collective and BW Labs—structured to operate independently or as one connected growth system.",
  allServicesLink: {
    label: "Explore all services",
    href: "/services",
    analyticsLocation: "homepage_capabilities",
    analyticsEvent: "cta_click",
    serviceCategory: "general",
  },
  capabilities: [
    {
      id: "brand-strategy",
      index: "01",
      title: "Brand Strategy & Identity",
      summary:
        "Executive positioning, visual identity systems, messaging architecture, and corporate brand refreshes designed for commercial credibility.",
      scopeTags: ["Positioning", "Identity Systems", "Brand Refresh"],
      href: "/services/brand-strategy",
      iconId: "brand",
      serviceCategory: "brand_strategy",
    },
    {
      id: "web-development",
      index: "02",
      title: "Websites & Digital Platforms",
      summary:
        "Fast, mobile-first Next.js websites, conversion landing pages, and institutional digital platforms structured around clear user journeys.",
      scopeTags: ["Corporate Websites", "Landing Pages", "Digital Platforms"],
      href: "/services/web-development",
      iconId: "web",
      serviceCategory: "web_development",
    },
    {
      id: "seo-ai-search",
      index: "03",
      title: "SEO & AI Search Optimization",
      summary:
        "Technical search architecture, structured content clusters, and answer-engine visibility across Google Search, AI Overviews, and conversational search.",
      scopeTags: ["Technical SEO", "AEO & GEO", "Topical Authority"],
      href: "/services/seo-ai-search",
      iconId: "seo",
      serviceCategory: "seo_ai_search",
    },
    {
      id: "performance-marketing",
      index: "04",
      title: "Performance Marketing & Funnels",
      summary:
        "Accountable paid search, paid social, conversion rate optimization, and full-funnel demand systems connecting ad spend to qualified enquiries.",
      scopeTags: ["Paid Search & Social", "CRO", "Sales Funnels"],
      href: "/services/performance-marketing",
      iconId: "performance",
      serviceCategory: "performance_marketing",
    },
    {
      id: "data-ai-intelligence",
      index: "05",
      title: "Data, AI & Audience Intelligence",
      summary:
        "Audience profiling, analytics governance, and workflow automation delivered by BW Labs so growth decisions rely on verified signals.",
      scopeTags: ["BW Labs", "Audience Intelligence", "Analytics & Automation"],
      href: "/ai",
      iconId: "labs",
      serviceCategory: "ai_labs",
    },
  ],
  stagesEyebrow: "Solutions by business stage",
  stages: [
    {
      id: "smb",
      audience: "For SMBs",
      headline: "Practical systems for established businesses",
      summary:
        "Cohesive branding, conversion websites, content production, and structured marketing built for resilient African SMEs.",
      href: "/smb",
      ctaLabel: "Explore SMB solutions",
      serviceCategory: "smb",
    },
    {
      id: "startups",
      audience: "For Startups",
      headline: "Go-to-market structure for traction-stage teams",
      summary:
        "Launch positioning, conversion landing pages, acquisition funnels, and founder storytelling engineered for momentum.",
      href: "/startups",
      ctaLabel: "Explore startup solutions",
      serviceCategory: "startups",
    },
    {
      id: "enterprise",
      audience: "For Enterprises",
      headline: "Brand governance and digital infrastructure at scale",
      summary:
        "Strategic consulting, multi-subsidiary web platforms, media operations, and data intelligence for corporate leadership.",
      href: "/enterprise",
      ctaLabel: "Explore enterprise solutions",
      serviceCategory: "enterprise",
    },
  ],
  customBrief: {
    headline: "Need an integrated scope across multiple disciplines?",
    summary:
      "Tell us what your organisation is building and we will structure a clear engagement around your commercial goals.",
    cta: {
      label: "Discuss a custom brief",
      href: "/contact",
      analyticsLocation: "homepage_capabilities_brief",
      analyticsEvent: "cta_click",
      serviceCategory: "general",
    },
  },
} as const;

export const HOME_SELECTED_WORK_DATA: HomeSelectedWorkData = {
  eyebrow: "Selected work",
  headlinePrimary: "Selected work.",
  headlineSecondary: "Real platforms and brands built for African organisations.",
  allWorkLink: {
    label: "View all 10 case studies",
    href: "/work",
    analyticsLocation: "homepage_work",
    analyticsEvent: "cta_click",
  },
  featured: [
    {
      id: "ama-zuma",
      client: "Ama-Zuma Group",
      sector: "Oil & Gas · Power · Logistics",
      discipline: "Brand Refresh & Corporate Web",
      summary:
        "Corporate brand refresh and multi-subsidiary web presence crafted to reflect the scale and operational credibility of an established Nigerian enterprise.",
      deliverables: [
        "Corporate Brand Refresh",
        "Multi-Subsidiary Web Platform",
        "Fleet & Institutional Visual System",
      ],
      href: "/work/ama-zuma-oil-and-gas-brand-refresh-and-website-development",
      image: amaZumaHero,
      alt: "Ama-Zuma Group tanker fleet and engineering personnel wearing refreshed corporate branding developed by Bending Waters Africa.",
      objectPosition: "center",
    },
    {
      id: "oaksplace-montessori",
      client: "OaksPlace Montessori",
      sector: "Education · Lagos",
      discipline: "Brand Identity & Digital Experience",
      summary:
        "Ground-up school identity, practical everyday brand collateral, Instagram visual system, and a dedicated French Immersion programme enquiry landing page.",
      deliverables: [
        "Core Brand Identity",
        "Collateral & Social System",
        "Programme Enquiry Landing Page",
      ],
      href: "/work/oaksplace-montessori-brand-digital-experience",
      image: oaksplaceMontessoriHero,
      alt: "OaksPlace Montessori French Immersion programme landing page and brand system created by Bending Waters Africa.",
      objectPosition: "top",
    },
    {
      id: "exepath",
      client: "Exepath",
      sector: "Pan-African Advisory",
      discipline: "Strategic Positioning & Landing Page",
      summary:
        "Focused digital presence translating a Pan-African execution and performance brand’s methodology, services, and philosophy into a structured conversion page.",
      deliverables: [
        "Positioning Architecture",
        "Custom Domain Setup",
        "Conversion Landing Page",
      ],
      href: "/work/exepath-strategic-landing-page",
      image: exepathHero,
      alt: "Exepath strategic landing page designed and built by Bending Waters Africa.",
      objectPosition: "top",
    },
    {
      id: "nidc-foundation",
      client: "NIDC Foundation",
      sector: "Nonprofit · Human Capital",
      discipline: "Digital Platform & Web Application",
      summary:
        "Complete brand development, product design, and Next.js digital infrastructure connecting institutional mission storytelling with applicant and donor systems.",
      deliverables: [
        "Brand Development",
        "Product Design",
        "Next.js Web Application",
      ],
      href: "/work/nidc-foundation-digital-platform",
      image: nidcFoundationHero,
      alt: "NIDC Foundation institutional digital platform interface designed and engineered by Bending Waters Africa.",
      objectPosition: "top",
    },
  ],
  archiveEyebrow: "Also in the verified portfolio",
  archiveNote:
    "Four additional Nigerian and African client engagements documented in our full case study archive.",
  archiveProjects: [
    {
      id: "okpako-and-company",
      client: "Okpako & Company",
      sector: "Forensic Accounting · Est. 1992",
      discipline: "Conversion Landing Page",
      summary:
        "High-trust web experience articulating specialised CBN-informed forensic recovery services to prompt qualified preliminary reviews.",
      href: "/work/forensic-accounting-website-development",
    },
    {
      id: "waterhouse-analytics",
      client: "WaterHouse Analytics",
      sector: "African Energy Data",
      discipline: "Brand & Website Design",
      summary:
        "Commercial brand positioning and digital platform making technical energy, renewables, and oil-and-gas analytics clear for decision-makers.",
      href: "/work/waterhouse-analytics-brand-development-and-website-design",
    },
    {
      id: "studybridge-advisory",
      client: "StudyBridge Advisory",
      sector: "International Education",
      discipline: "Advisory Web Platform",
      summary:
        "Structured course-discovery and trust-building platform guiding Nigerian students toward UK, US, Australia, and Ireland applications.",
      href: "/work/studybridge-advisory-study-abroad-website-development",
    },
    {
      id: "scotts-legal",
      client: "Scott’s Legal",
      sector: "Legal Services",
      discipline: "Organic Search & SEO",
      summary:
        "Search structure, relevance, and technical discoverability foundations built to capture active high-intent legal queries organically.",
      href: "/work/scotts-legal",
    },
  ],
} as const;

export const HOME_REAL_ESTATE_DATA: HomeRealEstateData = {
  eyebrow: "Priority industry vertical · Real estate",
  headlinePrimary: "Real estate marketing",
  headlineSecondary: "engineered for qualified property demand.",
  disambiguationCopy:
    "Bending Waters Africa partners with property developers, real estate companies, and property investment firms across Nigeria and Africa—building the brand positioning, conversion websites, search visibility, and lead systems that turn interest into serious buyer enquiries. We build your marketing infrastructure; we do not operate as a brokerage.",
  pillars: [
    {
      index: "01",
      title: "Estate Branding & Launch Positioning",
      summary:
        "Visual identity, narrative direction, and off-plan launch positioning crafted to build confidence with discerning local and diaspora buyers.",
    },
    {
      index: "02",
      title: "Property Websites, SEO & AI Search",
      summary:
        "Fast, mobile-first project websites and micro-market search foundations engineered to convert research into booked site inspections.",
    },
    {
      index: "03",
      title: "Qualified Demand & Conversion Funnels",
      summary:
        "Disciplined paid acquisition, conversion rate optimization, and structured enquiry workflows reducing wasted spend on unqualified clicks.",
    },
  ],
  primaryCta: {
    label: "Explore real estate marketing",
    href: "/real-estate-marketing",
    analyticsLocation: "homepage_real_estate_spotlight",
    analyticsEvent: "cta_click",
    serviceCategory: "real_estate_marketing",
  },
  secondaryCta: {
    label: "Book a property growth call",
    href: "/contact?service=real-estate-marketing",
    analyticsLocation: "homepage_real_estate_spotlight",
    analyticsEvent: "cta_click",
    serviceCategory: "real_estate_marketing",
  },
  blueprintPanel: {
    eyebrow: "B2B Property Growth Scope",
    title: "From estate identity to booked inspection pipelines.",
    segmentsLabel: "Built for property organisations",
    segments: [
      "Property developers & off-plan estate launches",
      "Real estate agencies & commercial brokerages",
      "Property investment & proptech firms",
    ],
    proofEyebrow: "Transferable high-trust B2B execution",
    proofDisclaimer:
      "Verified Nigerian B2B engagements in energy and financial advisory demonstrating the high-trust brand and conversion discipline we bring to property developers.",
    analogues: [
      {
        client: "Ama-Zuma Group",
        scope: "Enterprise brand refresh & multi-subsidiary web",
        href: "/work/ama-zuma-oil-and-gas-brand-refresh-and-website-development",
      },
      {
        client: "Okpako & Company",
        scope: "High-stakes financial trust & conversion web",
        href: "/work/forensic-accounting-website-development",
      },
    ],
  },
} as const;

export const HOME_INSIGHTS_DATA: HomeInsightsData = {
  eyebrow: "Insights",
  headlinePrimary: "Insights and playbooks.",
  headlineSecondary: "Practical frameworks grounded in African markets.",
  allInsightsLink: {
    label: "Explore all insights",
    href: "/blog",
    analyticsLocation: "homepage_insights",
    analyticsEvent: "cta_click",
  },
  realEstateGuidesLink: {
    label: "Real estate marketing guides",
    href: "/blog/category/real-estate-marketing",
    analyticsLocation: "homepage_insights",
    analyticsEvent: "cta_click",
    serviceCategory: "real_estate_marketing",
  },
  featured: {
    id: "ai-search-optimization",
    title: "What Is AI Search Optimization?",
    category: "Foundations · SEO & AI Search",
    publishedAtIso: "2026-04-17",
    publishedAtDisplay: "April 17, 2026",
    readTime: "6 min read",
    excerpt:
      "Google AI Overviews, Perplexity, and ChatGPT are turning the search engine itself into the destination. Explore how answer-engine optimization makes your business discoverable and citable alongside traditional SEO.",
    href: "/blog/what-is-ai-search-optimization",
  },
  recent: [
    {
      id: "conversion-rate-optimization",
      title: "What Is Conversion Rate Optimization (CRO)?",
      category: "Foundations · Digital Marketing",
      publishedAtIso: "2026-04-17",
      publishedAtDisplay: "April 17, 2026",
      readTime: "5 min read",
      excerpt:
        "Why pouring more ad budget into a leaking website doubles cost without doubling enquiries—and how evidence-based CRO turns existing traffic into qualified leads.",
      href: "/blog/what-is-cro",
    },
    {
      id: "sales-funnel",
      title: "What Is a Sales Funnel?",
      category: "Foundations · Digital Marketing",
      publishedAtIso: "2026-04-17",
      publishedAtDisplay: "April 17, 2026",
      readTime: "5 min read",
      excerpt:
        "A practical breakdown of awareness-to-conversion buyer stages, including hybrid online-to-offline trust journeys common across Lagos and African B2B markets.",
      href: "/blog/what-is-a-sales-funnel",
    },
    {
      id: "performance-marketing",
      title: "What Is Performance Marketing?",
      category: "Foundations · Digital Marketing",
      publishedAtIso: "2026-04-17",
      publishedAtDisplay: "April 17, 2026",
      readTime: "5 min read",
      excerpt:
        "How outcome-based digital advertising across PPC, paid social, and CPA models ties marketing investment directly to measurable commercial results.",
      href: "/blog/what-is-performance-marketing",
    },
  ],
} as const;

export const HOME_CONVERSION_DATA: HomeConversionData = {
  eyebrow: "Start a conversation",
  headline: "Ready to build growth infrastructure that endures?",
  summary:
    "Tell us what you are building—whether a corporate brand refresh, high-converting digital platform, real estate marketing system, or integrated growth partnership.",
  primaryCta: {
    label: "Book a consultation",
    href: "/contact",
    analyticsLocation: "homepage_closing_cta",
    analyticsEvent: "cta_click",
    serviceCategory: "general",
  },
  secondaryCta: {
    label: "Explore real estate marketing",
    href: "/real-estate-marketing",
    analyticsLocation: "homepage_closing_cta",
    analyticsEvent: "cta_click",
    serviceCategory: "real_estate_marketing",
  },
  directEmail: {
    label: "Direct email",
    address: "outreach@bendingwaters.africa",
    href: "mailto:outreach@bendingwaters.africa",
  },
  headquartersShort: "Ikeja, Lagos · Nigeria",
  geographicMarkets: "Africa & EMEA",
} as const;
