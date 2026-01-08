export interface BusinessInfo {
  projectName?: string; // New field for project identification
  name: string;
  serviceType: string;
  location: string;
  websiteUrl?: string; // Optional existing website
  customLogoSvg?: string; // Inline SVG markup or data URL
  customLogoAlt?: string;
  brandColorStart?: string;
  brandColorEnd?: string;
  mainPages?: { label: string; url: string }[];
}

export interface Competitor {
  name: string;
  strengths: string[];
  weaknesses: string[];
  url?: string;
  type?: "leader" | "challenger" | "niche";
}

export type ContentCluster =
  | "alternative"
  | "bestof"
  | "solution"
  | "faq"
  | "testimonials"
  | "legal";
export type PageType = "hub" | "sub";

export interface PagePlan {
  title: string;
  slug: string;
  purpose: string;
  seoKeywords: string[];
  cluster: ContentCluster;
  type: PageType;
  intent?: "informational" | "commercial" | "transactional";
}

export interface DesignSystem {
  primaryColor: string;
  secondaryColor: string;
  headerStyle: "light" | "dark" | "colored";
  fontStyle: string;
  fontFamily?: string; // Specific font family extracted from site
  logoDescription: string;
  navLinks?: string[]; // Specific nav links extracted from header
}

export interface MarketAnalysisResult {
  competitors: Competitor[];
  marketSummary: string;
  strategy: string;
  recommendedSitemap: PagePlan[];
  designSystem?: DesignSystem;
  gscDataSummary?: string; // Summary of GSC insights if connected
  ga4DataSummary?: string; // Summary of GA4 insights if connected
}

export interface GeneratedPage {
  slug: string;
  htmlContent: string; // Full HTML Document
  status: "pending" | "generating" | "completed" | "failed";
}

export interface TokenUsage {
  promptTokens: number;
  responseTokens: number;
  totalTokens: number;
}

export interface AppState {
  user: any | null; // Supabase user object
  step:
    | "landing"
    | "auth"
    | "google_connect"
    | "dashboard"
    | "input"
    | "analyzing"
    | "review"
    | "generating"
    | "preview"
    | "profile"
    | "shared_view"
    | "pricing";
  businessInfo: BusinessInfo | null;
  analysis: MarketAnalysisResult | null;
  generatedPages: GeneratedPage[];
  activePreviewSlug: string | null;
  projectId?: string; // ID of the saved project in Supabase
  subscriptionActive?: boolean;

  // Google Integration State
  googleAccessToken?: string;
  gscPropertyId?: string;
  ga4PropertyId?: string;

  // Usage Tracking
  tokenUsage: TokenUsage;
}

export type SubscriptionTier = "free" | "starter" | "pro" | "enterprise";

export const PLAN_LIMITS: Record<
  SubscriptionTier,
  { projects: number; pagesPerProject: number; price: number; name: string }
> = {
  free: { projects: 3, pagesPerProject: 3, price: 0, name: "Free" },
  starter: {
    projects: 10,
    pagesPerProject: 9999,
    price: 59.99,
    name: "Starter",
  },
  pro: { projects: 30, pagesPerProject: 9999, price: 119.99, name: "Pro" },
  enterprise: {
    projects: 9999,
    pagesPerProject: 9999,
    price: -1,
    name: "Enterprise",
  },
};
