import type { StaticImageData } from "next/image";

export interface HeroCtaAction {
  label: string;
  href: string;
  analyticsLocation: string;
}

export interface HeroShowcaseProject {
  id: string;
  client: string;
  discipline: string;
  href: string;
  image: StaticImageData;
  alt: string;
  objectPosition?: "center" | "top";
}

export interface HomeHeroData {
  headline: string;
  supportingCopy: string;
  primaryCta: HeroCtaAction;
  secondaryCta: HeroCtaAction;
  showcaseAriaLabel: string;
  showcaseCaption: string;
  showcaseAllLabel: string;
  showcaseAllHref: string;
  projects: readonly HeroShowcaseProject[];
}

export interface HomeSectionLink {
  label: string;
  href: string;
  analyticsLocation: string;
  analyticsEvent?: "cta_click" | "email_click" | "case_study_view" | "article_engagement";
  serviceCategory?: string;
}

export interface GrowthArcStage {
  index: string;
  title: string;
  summary: string;
  focus: string;
}

export interface HomeThesisData {
  eyebrow: string;
  locationNote: string;
  headlinePrimary: string;
  headlineSecondary: string;
  body: string;
  cta: HomeSectionLink;
  arcLabel: string;
  stages: readonly GrowthArcStage[];
}

export type BusinessUnitStatus = "Active" | "Ecosystem Unit";

export interface EcosystemUnitItem {
  id: string;
  index: string;
  name: string;
  role: string;
  status: BusinessUnitStatus;
  summary: string;
  capabilities: readonly string[];
  href: string;
  linkLabel: string;
  scopeNote: string;
  svgPath: string;
  nodeY: number;
}

export interface HomeEcosystemData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondary: string;
  summary: string;
  primaryLink: HomeSectionLink;
  secondaryLink: HomeSectionLink;
  units: readonly EcosystemUnitItem[];
}

export type CapabilityIconId =
  | "brand"
  | "web"
  | "seo"
  | "performance"
  | "labs";

export interface CapabilityLedgerItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  scopeTags: readonly string[];
  href: string;
  iconId: CapabilityIconId;
  serviceCategory: string;
}

export interface GrowthStageTrackItem {
  id: string;
  audience: string;
  headline: string;
  summary: string;
  href: string;
  ctaLabel: string;
  serviceCategory: string;
}

export interface HomeCapabilitiesData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondary: string;
  summary: string;
  allServicesLink: HomeSectionLink;
  capabilities: readonly CapabilityLedgerItem[];
  stagesEyebrow: string;
  stages: readonly GrowthStageTrackItem[];
  customBrief: {
    headline: string;
    summary: string;
    cta: HomeSectionLink;
  };
}

export interface FeaturedCaseStudyItem {
  id: string;
  client: string;
  sector: string;
  discipline: string;
  summary: string;
  deliverables: readonly string[];
  href: string;
  image: StaticImageData;
  alt: string;
  objectPosition?: "center" | "top";
}

export interface ArchiveCaseStudyItem {
  id: string;
  client: string;
  sector: string;
  discipline: string;
  summary: string;
  href: string;
}

export interface HomeSelectedWorkData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondary: string;
  allWorkLink: HomeSectionLink;
  featured: readonly [
    FeaturedCaseStudyItem,
    FeaturedCaseStudyItem,
    FeaturedCaseStudyItem,
    FeaturedCaseStudyItem,
  ];
  archiveEyebrow: string;
  archiveNote: string;
  archiveProjects: readonly ArchiveCaseStudyItem[];
}

export interface RealEstatePillarItem {
  index: string;
  title: string;
  summary: string;
}

export interface HomeRealEstateData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondary: string;
  disambiguationCopy: string;
  pillars: readonly RealEstatePillarItem[];
  primaryCta: HomeSectionLink;
  secondaryCta: HomeSectionLink;
  blueprintPanel: {
    eyebrow: string;
    title: string;
    segmentsLabel: string;
    segments: readonly string[];
    proofEyebrow: string;
    proofDisclaimer: string;
    analogues: readonly {
      client: string;
      scope: string;
      href: string;
    }[];
  };
}

export interface HomeInsightArticle {
  id: string;
  title: string;
  category: string;
  publishedAtIso: string;
  publishedAtDisplay: string;
  readTime: string;
  excerpt: string;
  href: string;
}

export interface HomeInsightsData {
  eyebrow: string;
  headlinePrimary: string;
  headlineSecondary: string;
  allInsightsLink: HomeSectionLink;
  realEstateGuidesLink: HomeSectionLink;
  featured: HomeInsightArticle;
  recent: readonly [HomeInsightArticle, HomeInsightArticle, HomeInsightArticle];
}

export interface HomeConversionData {
  eyebrow: string;
  headline: string;
  summary: string;
  primaryCta: HomeSectionLink;
  secondaryCta: HomeSectionLink;
  directEmail: {
    label: string;
    address: string;
    href: string;
  };
  headquartersShort: string;
  geographicMarkets: string;
}
