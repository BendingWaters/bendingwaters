export interface ColourSwatch {
  name: string;
  hex: string;
  rgb: string;
  token: string;
  utility: string;
  role: string;
  swatchClass: string;
  textClass: string;
  borderClass?: string;
}

export interface ContrastCheck {
  label: string;
  foregroundHex: string;
  backgroundHex: string;
  ratio: string;
  grade: "AAA" | "AA" | "UI Border Only" | "Decorative / Inactive Only";
  allowedUsage: string;
  sampleBgClass: string;
  sampleTextClass: string;
}

export const MONOCHROMATIC_SWATCHES: ColourSwatch[] = [
  {
    name: "Pure White",
    hex: "#FFFFFF",
    rgb: "255, 255, 255",
    token: "--color-pure-white",
    utility: "bg-pure-white / bg-background",
    role: "Primary website background across all public pages, homepage hero, header, and reading canvas.",
    swatchClass: "bg-pure-white",
    textClass: "text-pure-black",
    borderClass: "border-b border-border",
  },
  {
    name: "Off White",
    hex: "#F5F5F5",
    rgb: "245, 245, 245",
    token: "--color-off-white",
    utility: "bg-off-white / bg-surface",
    role: "Supporting section backgrounds (`surface='soft'`), subtle surface differentiation, inset panels, and studio mats.",
    swatchClass: "bg-off-white",
    textClass: "text-pure-black",
    borderClass: "border-b border-border",
  },
  {
    name: "Light Grey",
    hex: "#E5E5E5",
    rgb: "229, 229, 229",
    token: "--color-light-grey",
    utility: "border-light-grey / border-border",
    role: "Hairline borders, section dividers, subtle structural framing, and disabled borders.",
    swatchClass: "bg-light-grey",
    textClass: "text-pure-black",
  },
  {
    name: "Medium Grey",
    hex: "#A3A3A3",
    rgb: "163, 163, 163",
    token: "--color-medium-grey",
    utility: "text-medium-grey",
    role: "Decorative details (index slashes, geometric rules) and inactive indicators only — never essential text (2.52:1 on White).",
    swatchClass: "bg-medium-grey",
    textClass: "text-pure-black",
  },
  {
    name: "Dark Grey",
    hex: "#525252",
    rgb: "82, 82, 82",
    token: "--color-dark-grey",
    utility: "text-dark-grey / text-text-secondary",
    role: "Supporting typography, secondary descriptions, navigation defaults, and lead copy (7.81:1 AAA on White).",
    swatchClass: "bg-dark-grey",
    textClass: "text-pure-white",
  },
  {
    name: "Near Black",
    hex: "#171717",
    rgb: "23, 23, 23",
    token: "--color-near-black",
    utility: "text-near-black / text-text-primary",
    role: "Primary body text, long-form editorial prose, and selected interface elements (17.93:1 AAA on White).",
    swatchClass: "bg-near-black",
    textClass: "text-pure-white",
  },
  {
    name: "Pure Black",
    hex: "#000000",
    rgb: "0, 0, 0",
    token: "--color-pure-black",
    utility: "bg-pure-black / text-foreground",
    role: "Primary visual accent, major display headings, primary actions, focus indicators, and verified light-surface wordmark (21.00:1 AAA).",
    swatchClass: "bg-pure-black",
    textClass: "text-pure-white",
  },
];

export const FUNCTIONAL_GREYSCALE_SWATCHES: ColourSwatch[] = [
  {
    name: "Muted Accessible Grey",
    hex: "#666666",
    rgb: "102, 102, 102",
    token: "--color-muted-grey",
    utility: "text-text-muted",
    role: "Captions, timestamps, and metadata achieving WCAG 2.2 AA normal text across White (5.74:1), Off White (5.27:1), and Muted Surface (4.82:1).",
    swatchClass: "bg-muted-grey",
    textClass: "text-pure-white",
  },
  {
    name: "Control Border Grey",
    hex: "#737373",
    rgb: "115, 115, 115",
    token: "--color-control-grey",
    utility: "border-border-strong",
    role: "Accessible interactive UI control boundaries (WCAG 1.4.11 >= 3:1: 4.74:1 on White, 4.35:1 on Off White) and readable disabled labels.",
    swatchClass: "bg-control-grey",
    textClass: "text-pure-white",
  },
  {
    name: "Primary Action Hover",
    hex: "#262626",
    rgb: "38, 38, 38",
    token: "--color-hover-black",
    utility: "bg-action-primary-hover",
    role: "Refined monochromatic hover fill for Pure Black primary buttons, preserving 15.13:1 AAA contrast with Pure White text.",
    swatchClass: "bg-hover-black",
    textClass: "text-pure-white",
  },
  {
    name: "Soft Surface Divider",
    hex: "#D4D4D4",
    rgb: "212, 212, 212",
    token: "--color-soft-border",
    utility: "border-soft-border",
    role: "Subtle structural hairline used automatically inside `surface='soft'` (#F5F5F5) sections so cards and dividers stay crisp.",
    swatchClass: "bg-soft-border",
    textClass: "text-pure-black",
  },
  {
    name: "Muted Surface Fill",
    hex: "#EBEBEB",
    rgb: "235, 235, 235",
    token: "--color-surface-subtle",
    utility: "bg-surface-muted",
    role: "Tertiary muted greyscale differentiation for studio mats, code callouts, and subtle nested containers.",
    swatchClass: "bg-surface-subtle",
    textClass: "text-pure-black",
  },
];

export const SEMANTIC_LIGHT_TOKENS = [
  { token: "--color-background", value: "#FFFFFF", usage: "Primary page canvas" },
  { token: "--color-foreground", value: "#000000", usage: "Major headings, icons & primary visual accent" },
  { token: "--color-surface", value: "#F5F5F5", usage: "Supporting panel, callout & studio mat" },
  { token: "--color-surface-muted", value: "#EBEBEB", usage: "Tertiary muted surface differentiation" },
  { token: "--color-text-primary", value: "#171717", usage: "Primary body prose (17.93:1 AAA)" },
  { token: "--color-text-secondary", value: "#525252", usage: "Supporting copy & descriptors (7.81:1 AAA)" },
  { token: "--color-text-muted", value: "#666666", usage: "Captions & metadata (5.74:1 AA)" },
  { token: "--color-border", value: "#E5E5E5", usage: "Subtle structural borders" },
  { token: "--color-divider", value: "#E5E5E5", usage: "1px editorial dividers" },
  { token: "--color-border-strong", value: "#737373", usage: "Interactive control borders (4.74:1 AA)" },
  { token: "--color-action-primary", value: "#000000", usage: "Primary button fill (#262626 hover)" },
  { token: "--color-action-primary-foreground", value: "#FFFFFF", usage: "Primary button label (21.00:1 AAA)" },
  { token: "--color-action-secondary", value: "#FFFFFF", usage: "Secondary button fill (Black border/text)" },
  { token: "--color-focus", value: "#000000", usage: "2px keyboard focus ring (21.00:1 AAA)" },
  { token: "--color-disabled-bg / -fg", value: "#F5F5F5 / #737373", usage: "Monochromatic disabled state" },
] as const;

export const SEMANTIC_SOFT_TOKENS = [
  { token: "--color-background", value: "#F5F5F5", usage: "Off-White supporting section canvas" },
  { token: "--color-foreground", value: "#000000", usage: "Major headings & accent rules (19.26:1 AAA)" },
  { token: "--color-surface", value: "#FFFFFF", usage: "Crisp white cards & frames seated on #F5F5F5" },
  { token: "--color-surface-muted", value: "#E5E5E5", usage: "Muted nested surface on #F5F5F5" },
  { token: "--color-text-primary", value: "#171717", usage: "Primary body text (16.44:1 AAA)" },
  { token: "--color-text-secondary", value: "#525252", usage: "Secondary supporting text (7.17:1 AAA)" },
  { token: "--color-text-muted", value: "#666666", usage: "Captions & metadata (5.27:1 AA)" },
  { token: "--color-border", value: "#D4D4D4", usage: "Subtle borders stepped darker for #F5F5F5" },
  { token: "--color-divider", value: "#D4D4D4", usage: "1px editorial dividers on #F5F5F5" },
  { token: "--color-border-strong", value: "#737373", usage: "Interactive control borders (4.35:1 UI AA)" },
  { token: "--color-action-primary", value: "#000000", usage: "Primary button fill (#FFFFFF ink)" },
  { token: "--color-action-secondary", value: "#FFFFFF", usage: "Secondary white button with #000000 border" },
  { token: "--color-focus", value: "#000000", usage: "2px keyboard focus ring (19.26:1 AAA)" },
  { token: "--color-disabled-bg / -fg", value: "#E5E5E5 / #737373", usage: "Disabled controls on soft surface" },
] as const;

export const CONTRAST_MATRIX: ContrastCheck[] = [
  {
    label: "Pure Black on Pure White",
    foregroundHex: "#000000",
    backgroundHex: "#FFFFFF",
    ratio: "21.00:1",
    grade: "AAA",
    allowedUsage: "Major Belleza headings, primary links, focus rings, logo, and secondary button text.",
    sampleBgClass: "bg-pure-white border border-border",
    sampleTextClass: "text-pure-black",
  },
  {
    label: "Pure White on Pure Black (Primary CTA)",
    foregroundHex: "#FFFFFF",
    backgroundHex: "#000000",
    ratio: "21.00:1",
    grade: "AAA",
    allowedUsage: "Primary buttons, skip link focus banner, and text selection highlight.",
    sampleBgClass: "bg-pure-black",
    sampleTextClass: "text-pure-white",
  },
  {
    label: "Pure White on Hover Black (Primary Hover)",
    foregroundHex: "#FFFFFF",
    backgroundHex: "#262626",
    ratio: "15.13:1",
    grade: "AAA",
    allowedUsage: "Monochromatic hover fill for primary Pure Black buttons.",
    sampleBgClass: "bg-hover-black",
    sampleTextClass: "text-pure-white",
  },
  {
    label: "Near Black on Pure White / Off White",
    foregroundHex: "#171717",
    backgroundHex: "#FFFFFF / #F5F5F5",
    ratio: "17.93:1 / 16.44:1",
    grade: "AAA",
    allowedUsage: "Primary body prose, long-form editorial articles, and selected interface labels.",
    sampleBgClass: "bg-off-white border border-border",
    sampleTextClass: "text-near-black",
  },
  {
    label: "Dark Grey on Pure White / Off White",
    foregroundHex: "#525252",
    backgroundHex: "#FFFFFF / #F5F5F5",
    ratio: "7.81:1 / 7.17:1",
    grade: "AAA",
    allowedUsage: "Supporting copy, secondary descriptions, and default navigation text.",
    sampleBgClass: "bg-pure-white border border-border",
    sampleTextClass: "text-dark-grey",
  },
  {
    label: "Muted Accessible Grey on White / Off White / Muted",
    foregroundHex: "#666666",
    backgroundHex: "#FFFFFF / #F5F5F5 / #EBEBEB",
    ratio: "5.74:1 / 5.27:1 / 4.82:1",
    grade: "AA",
    allowedUsage: "Captions, timestamps, and metadata guaranteed >= 4.5:1 across every light surface.",
    sampleBgClass: "bg-surface-subtle border border-border",
    sampleTextClass: "text-muted-grey",
  },
  {
    label: "Control Border Grey on White / Off White",
    foregroundHex: "#737373",
    backgroundHex: "#FFFFFF / #F5F5F5",
    ratio: "4.74:1 / 4.35:1",
    grade: "UI Border Only",
    allowedUsage: "Interactive form/button boundaries (WCAG 1.4.11 >= 3:1) and readable disabled button labels.",
    sampleBgClass: "bg-pure-white border border-border-strong",
    sampleTextClass: "text-control-grey",
  },
  {
    label: "Medium Grey on Pure White (Prohibited for Essential Text)",
    foregroundHex: "#A3A3A3",
    backgroundHex: "#FFFFFF",
    ratio: "2.52:1",
    grade: "Decorative / Inactive Only",
    allowedUsage: "Strictly decorative slashes, subtle markers, and inactive states — NEVER essential copy or active labels.",
    sampleBgClass: "bg-pure-white border border-border",
    sampleTextClass: "text-medium-grey",
  },
];

export const TYPOGRAPHY_SCALE_SPECIMENS = [
  {
    role: "Hero Display",
    size: "hero" as const,
    fontLabel: "Belleza 400",
    formula: "clamp(2.75rem, 1.45rem + 4.8vw, 6.25rem)",
    range: "44px -> 100px",
    sample: "Built for durable African growth.",
  },
  {
    role: "Display Statement",
    size: "statement" as const,
    fontLabel: "Belleza 400",
    formula: "clamp(2.375rem, 1.35rem + 3.8vw, 5.25rem)",
    range: "38px -> 84px",
    sample: "Clarity before scale.",
  },
  {
    role: "Page Heading (H1)",
    size: "h1" as const,
    fontLabel: "Belleza 400",
    formula: "clamp(2.25rem, 1.35rem + 3.2vw, 4.5rem)",
    range: "36px -> 72px",
    sample: "Strategic growth infrastructure for real outcomes.",
  },
  {
    role: "Section Heading (H2)",
    size: "h2" as const,
    fontLabel: "Belleza 400",
    formula: "clamp(1.875rem, 1.25rem + 2.2vw, 3.5rem)",
    range: "30px -> 56px",
    sample: "Five integrated units operating as one system.",
  },
  {
    role: "Editorial Sub-Display",
    size: "subdisplay" as const,
    fontLabel: "Belleza 400",
    formula: "clamp(1.625rem, 1.2rem + 1.45vw, 2.5rem)",
    range: "26px -> 40px",
    sample: "Sample Chapter Title & Business Unit Identity",
  },
  {
    role: "Heading H3",
    size: "h3" as const,
    fontLabel: "Montserrat 600",
    formula: "clamp(1.375rem, 1.15rem + 0.95vw, 2.125rem)",
    range: "22px -> 34px",
    sample: "Structured secondary heading in geometric sans",
  },
  {
    role: "Heading H4",
    size: "h4" as const,
    fontLabel: "Montserrat 600",
    formula: "clamp(1.1875rem, 1.06rem + 0.5vw, 1.5rem)",
    range: "19px -> 24px",
    sample: "Capability row title or FAQ heading",
  },
  {
    role: "Heading H5",
    size: "h5" as const,
    fontLabel: "Montserrat 600",
    formula: "clamp(1.0625rem, 0.99rem + 0.3vw, 1.25rem)",
    range: "17px -> 20px",
    sample: "Supporting group heading for structured metadata",
  },
  {
    role: "Heading H6",
    size: "h6" as const,
    fontLabel: "Montserrat 600",
    formula: "clamp(0.875rem, 0.84rem + 0.18vw, 1rem)",
    range: "14px -> 16px",
    sample: "Compact directory column heading",
  },
] as const;

export const SPACING_TOKENS = [
  {
    token: "--spacing-media",
    utility: "gap-media",
    range: "6px -> 8px",
    role: "Tight WAAW monograph gallery gutters",
    widthClass: "w-2",
  },
  {
    token: "--spacing-component",
    utility: "gap-component",
    range: "12px -> 16px",
    role: "Compact interface & control clustering",
    widthClass: "w-4",
  },
  {
    token: "--spacing-content",
    utility: "gap-content",
    range: "20px -> 28px",
    role: "Headline-to-copy narrative spacing",
    widthClass: "w-7",
  },
  {
    token: "--spacing-grid",
    utility: "gap-grid",
    range: "16px -> 32px",
    role: "Default responsive editorial grid tracks",
    widthClass: "w-8",
  },
  {
    token: "--spacing-editorial",
    utility: "gap-editorial",
    range: "32px -> 56px",
    role: "Major column splits & chapter headers",
    widthClass: "w-14",
  },
  {
    token: "--spacing-gutter",
    utility: "px-gutter",
    range: "16px -> 80px",
    role: "Responsive page horizontal margins (360px -> 1920px)",
    widthClass: "w-20",
  },
  {
    token: "--spacing-section-compact",
    utility: "py-section-compact",
    range: "48px -> 80px",
    role: "Compact structural utility bands",
    widthClass: "w-24",
  },
  {
    token: "--spacing-section",
    utility: "py-section",
    range: "72px -> 120px",
    role: "Standard editorial section vertical cadence",
    widthClass: "w-32",
  },
  {
    token: "--spacing-section-spacious",
    utility: "py-section-spacious",
    range: "88px -> 160px",
    role: "Major narrative & brand chapter transitions",
    widthClass: "w-40",
  },
] as const;
