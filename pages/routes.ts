export type RouteItem = { id: string; title: string; slug: string };
export type Category = { title: string; items: RouteItem[] };
export type Routes = {
  categories: Record<string, Category>;
  main: string[];
};

export const ROUTES: Routes = {
  categories: {
    alternative: {
      title: 'Alternative',
      items: [
        { id: 'build-high-converting-alternative-pages', title: 'How to Build High‑Converting Alternative Pages', slug: 'alternative/build-high-converting-alternative-pages' },
        { id: 'top-seoai-alternatives-2026', title: 'Top SEO.ai Alternatives 2026', slug: 'alternative/top-seoai-alternatives-2026' },
        { id: 'top-surfer-seo-alternatives-2026', title: 'Top Surfer SEO Alternatives 2026', slug: 'alternative/top-surfer-seo-alternatives-2026' },
        { id: 'top-clearscope-alternatives-2026', title: 'Top Clearscope Alternatives 2026', slug: 'alternative/top-clearscope-alternatives-2026' },
        { id: 'top-frase-alternatives-2026', title: 'Top Frase Alternatives 2026', slug: 'alternative/top-frase-alternatives-2026' },
        { id: 'top-jasper-alternatives-2026', title: 'Top Jasper Alternatives 2026', slug: 'alternative/top-jasper-alternatives-2026' },
        { id: 'top-writesonic-alternatives-2026', title: 'Top Writesonic Alternatives 2026', slug: 'alternative/top-writesonic-alternatives-2026' },
        { id: 'top-marketmuse-alternatives-2026', title: 'Top MarketMuse Alternatives 2026', slug: 'alternative/top-marketmuse-alternatives-2026' },
        { id: 'top-scalenut-alternatives-2026', title: 'Top Scalenut Alternatives 2026', slug: 'alternative/top-scalenut-alternatives-2026' },
        { id: 'autopilotseo-vs-ctrify', title: 'AutopilotSEO vs Ctrify: Practical Comparison', slug: 'alternative/autopilotseo-vs-ctrify' },
        { id: 'autopilotseo-vs-seoai', title: 'AutopilotSEO vs SEO.ai: Practical Comparison', slug: 'alternative/autopilotseo-vs-seoai' },
        { id: 'autopilotseo-vs-jasper', title: 'AutopilotSEO vs Jasper: Practical Comparison', slug: 'alternative/autopilotseo-vs-jasper' },
        { id: 'autopilotseo-vs-aiseo', title: 'AutopilotSEO vs AISEO.ai: Practical Comparison', slug: 'alternative/autopilotseo-vs-aiseo' },
        { id: 'autopilotseo-vs-writesonic', title: 'AutopilotSEO vs Writesonic: Practical Comparison', slug: 'alternative/autopilotseo-vs-writesonic' }
      ]
    },
    bestof: {
      title: 'Best Of',
      items: [
        { id: 'build-high-converting-bestof-pages', title: "How to Build High‑Converting 'Best Of' Pages", slug: 'bestof/build-high-converting-bestof-pages' },
        { id: 'top-platforms-content-creation-optimization', title: 'Top Platforms for Content Creation & Optimization', slug: 'bestof/top-platforms-content-creation-optimization' },
        { id: 'seo-tools-performance-2026', title: 'SEO Tools Performance Deep‑Dive 2026', slug: 'bestof/seo-tools-performance-2026' },
        { id: 'b2b-saas-seo-tools-benchmark-2026', title: 'B2B SaaS SEO Tools Benchmark 2026', slug: 'bestof/b2b-saas-seo-tools-benchmark-2026' },
        { id: 'top-10-ai-tools-for-pseo-2026', title: 'Top 10 AI Tools for Programmatic SEO 2026', slug: 'bestof/top-10-ai-tools-for-pseo-2026' }
      ]
    },
    faq: {
      title: 'FAQ',
      items: [
        { id: 'build-high-converting-faq-pages', title: 'How to Build High‑Converting FAQ Pages', slug: 'faq/build-high-converting-faq-pages' },
        { id: 'faq-guide-seo', title: 'FAQ Guide for Modern SEO', slug: 'faq/faq-guide-seo' },
        { id: 'alternative-pages-faq', title: 'Alternative Pages: FAQ Overview', slug: 'faq/alternative-pages-faq' },
        { id: 'ai-content-expert-faq', title: 'AI Content Creation: Expert FAQ', slug: 'faq/ai-content-expert-faq' },
        { id: 'programmatic-seo-faq', title: 'Programmatic SEO: Comprehensive FAQ', slug: 'faq/programmatic-seo-faq' },
        { id: 'bestof-pages-faq', title: "'Best Of' Pages: Expert FAQ", slug: 'faq/bestof-pages-faq' },
        { id: 'autopilotseo-capabilities-faq', title: 'AutopilotSEO Capabilities: FAQ', slug: 'faq/autopilotseo-capabilities-faq' }
      ]
    },
    solution: {
      title: 'Solution',
      items: [
        { id: 'build-high-converting-solution-pages', title: 'How to Build High‑Converting Solution Pages', slug: 'solution/build-high-converting-solution-pages' },
        { id: 'autopilotseo-automation-platform', title: 'AutopilotSEO: The Content Automation Platform', slug: 'solution/autopilotseo-automation-platform' },
        { id: 'autopilotseo-comprehensive-solution', title: 'AutopilotSEO: The Comprehensive SEO Solution', slug: 'solution/autopilotseo-comprehensive-solution' }
      ]
    },
    testimonials: {
      title: 'Testimonials',
      items: [
        { id: 'build-high-converting-testimonials-page', title: 'How to Build High‑Converting Testimonials Page', slug: 'testimonials/build-high-converting-testimonials-page' },
        { id: 'autopilotseo-testimonials', title: 'AutopilotSEO Testimonials', slug: 'testimonials/autopilotseo-testimonials' }
      ]
    },
    tools: {
      title: 'Free SEO Tools',
      items: [
        { id: 'serp-snippet-optimizer', title: 'Free AI SERP Snippet Optimizer', slug: 'tools/serp-snippet-optimizer' },
        { id: 'faq-schema-generator', title: 'One‑Click FAQ & How‑To Schema Generator', slug: 'tools/faq-schema-generator' },
        { id: 'internal-link-finder', title: 'AI Internal Link Finder', slug: 'tools/internal-link-finder' },
        { id: 'alternative-outline-generator', title: "'Alternative To' Page Outline Generator", slug: 'tools/alternative-outline-generator' },
        { id: 'readability-tone-analyzer', title: 'Free Readability & Tone Analyzer', slug: 'tools/readability-tone-analyzer' },
        { id: 'serp-snippet-optimizer-en', title: 'SERP Snippet Optimizer (EN)', slug: 'tools/en/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-es', title: 'SERP Snippet Optimizer (ES)', slug: 'tools/es/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-de', title: 'SERP Snippet Optimizer (DE)', slug: 'tools/de/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-ja', title: 'SERP Snippet Optimizer (JA)', slug: 'tools/ja/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-ru', title: 'SERP Snippet Optimizer (RU)', slug: 'tools/ru/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-it', title: 'SERP Snippet Optimizer (IT)', slug: 'tools/it/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-fr', title: 'SERP Snippet Optimizer (FR)', slug: 'tools/fr/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-pt', title: 'SERP Snippet Optimizer (PT)', slug: 'tools/pt/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-ko', title: 'SERP Snippet Optimizer (KO)', slug: 'tools/ko/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-nl', title: 'SERP Snippet Optimizer (NL)', slug: 'tools/nl/serp-snippet-optimizer' },
        { id: 'serp-snippet-optimizer-sv', title: 'SERP Snippet Optimizer (SV)', slug: 'tools/sv/serp-snippet-optimizer' },
        { id: 'schema-generator-en', title: 'Schema Generator (EN)', slug: 'tools/en/schema-generator' },
        { id: 'schema-generator-es', title: 'Schema Generator (ES)', slug: 'tools/es/schema-generator' },
        { id: 'schema-generator-de', title: 'Schema Generator (DE)', slug: 'tools/de/schema-generator' },
        { id: 'schema-generator-ja', title: 'Schema Generator (JA)', slug: 'tools/ja/schema-generator' },
        { id: 'schema-generator-ru', title: 'Schema Generator (RU)', slug: 'tools/ru/schema-generator' },
        { id: 'schema-generator-it', title: 'Schema Generator (IT)', slug: 'tools/it/schema-generator' },
        { id: 'schema-generator-fr', title: 'Schema Generator (FR)', slug: 'tools/fr/schema-generator' },
        { id: 'schema-generator-pt', title: 'Schema Generator (PT)', slug: 'tools/pt/schema-generator' },
        { id: 'schema-generator-ko', title: 'Schema Generator (KO)', slug: 'tools/ko/schema-generator' },
        { id: 'schema-generator-nl', title: 'Schema Generator (NL)', slug: 'tools/nl/schema-generator' },
        { id: 'schema-generator-sv', title: 'Schema Generator (SV)', slug: 'tools/sv/schema-generator' },
        { id: 'internal-link-finder-en', title: 'Internal Link Finder (EN)', slug: 'tools/en/internal-link-finder' },
        { id: 'internal-link-finder-es', title: 'Internal Link Finder (ES)', slug: 'tools/es/internal-link-finder' },
        { id: 'internal-link-finder-de', title: 'Internal Link Finder (DE)', slug: 'tools/de/internal-link-finder' },
        { id: 'internal-link-finder-ja', title: 'Internal Link Finder (JA)', slug: 'tools/ja/internal-link-finder' },
        { id: 'internal-link-finder-ru', title: 'Internal Link Finder (RU)', slug: 'tools/ru/internal-link-finder' },
        { id: 'internal-link-finder-it', title: 'Internal Link Finder (IT)', slug: 'tools/it/internal-link-finder' },
        { id: 'internal-link-finder-fr', title: 'Internal Link Finder (FR)', slug: 'tools/fr/internal-link-finder' },
        { id: 'internal-link-finder-pt', title: 'Internal Link Finder (PT)', slug: 'tools/pt/internal-link-finder' },
        { id: 'internal-link-finder-ko', title: 'Internal Link Finder (KO)', slug: 'tools/ko/internal-link-finder' },
        { id: 'internal-link-finder-nl', title: 'Internal Link Finder (NL)', slug: 'tools/nl/internal-link-finder' },
        { id: 'internal-link-finder-sv', title: 'Internal Link Finder (SV)', slug: 'tools/sv/internal-link-finder' },
        { id: 'alternative-outline-en', title: "Alternative Page Outline (EN)", slug: 'tools/en/alternative-page-outline' },
        { id: 'alternative-outline-es', title: "Alternative Page Outline (ES)", slug: 'tools/es/alternative-page-outline' },
        { id: 'alternative-outline-de', title: "Alternative Page Outline (DE)", slug: 'tools/de/alternative-page-outline' },
        { id: 'alternative-outline-ja', title: "Alternative Page Outline (JA)", slug: 'tools/ja/alternative-page-outline' },
        { id: 'alternative-outline-ru', title: "Alternative Page Outline (RU)", slug: 'tools/ru/alternative-page-outline' },
        { id: 'alternative-outline-it', title: "Alternative Page Outline (IT)", slug: 'tools/it/alternative-page-outline' },
        { id: 'alternative-outline-fr', title: "Alternative Page Outline (FR)", slug: 'tools/fr/alternative-page-outline' },
        { id: 'alternative-outline-pt', title: "Alternative Page Outline (PT)", slug: 'tools/pt/alternative-page-outline' },
        { id: 'alternative-outline-ko', title: "Alternative Page Outline (KO)", slug: 'tools/ko/alternative-page-outline' },
        { id: 'alternative-outline-nl', title: "Alternative Page Outline (NL)", slug: 'tools/nl/alternative-page-outline' },
        { id: 'alternative-outline-sv', title: "Alternative Page Outline (SV)", slug: 'tools/sv/alternative-page-outline' },
        { id: 'readability-analyzer-en', title: 'Readability Analyzer (EN)', slug: 'tools/en/readability-analyzer' },
        { id: 'readability-analyzer-es', title: 'Readability Analyzer (ES)', slug: 'tools/es/readability-analyzer' },
        { id: 'readability-analyzer-de', title: 'Readability Analyzer (DE)', slug: 'tools/de/readability-analyzer' },
        { id: 'readability-analyzer-ja', title: 'Readability Analyzer (JA)', slug: 'tools/ja/readability-analyzer' },
        { id: 'readability-analyzer-ru', title: 'Readability Analyzer (RU)', slug: 'tools/ru/readability-analyzer' },
        { id: 'readability-analyzer-it', title: 'Readability Analyzer (IT)', slug: 'tools/it/readability-analyzer' },
        { id: 'readability-analyzer-fr', title: 'Readability Analyzer (FR)', slug: 'tools/fr/readability-analyzer' },
        { id: 'readability-analyzer-pt', title: 'Readability Analyzer (PT)', slug: 'tools/pt/readability-analyzer' },
        { id: 'readability-analyzer-ko', title: 'Readability Analyzer (KO)', slug: 'tools/ko/readability-analyzer' },
        { id: 'readability-analyzer-nl', title: 'Readability Analyzer (NL)', slug: 'tools/nl/readability-analyzer' },
        { id: 'readability-analyzer-sv', title: 'Readability Analyzer (SV)', slug: 'tools/sv/readability-analyzer' },
        { id: 'ai-text-humanizer-en', title: 'AI Text Humanizer (EN)', slug: 'tools/en/ai-text-humanizer' },
        { id: 'ai-text-humanizer-es', title: 'AI Text Humanizer (ES)', slug: 'tools/es/ai-text-humanizer' },
        { id: 'ai-text-humanizer-de', title: 'AI Text Humanizer (DE)', slug: 'tools/de/ai-text-humanizer' },
        { id: 'ai-text-humanizer-ja', title: 'AI Text Humanizer (JA)', slug: 'tools/ja/ai-text-humanizer' },
        { id: 'ai-text-humanizer-ru', title: 'AI Text Humanizer (RU)', slug: 'tools/ru/ai-text-humanizer' },
        { id: 'ai-text-humanizer-it', title: 'AI Text Humanizer (IT)', slug: 'tools/it/ai-text-humanizer' },
        { id: 'ai-text-humanizer-fr', title: 'AI Text Humanizer (FR)', slug: 'tools/fr/ai-text-humanizer' },
        { id: 'ai-text-humanizer-pt', title: 'AI Text Humanizer (PT)', slug: 'tools/pt/ai-text-humanizer' },
        { id: 'ai-text-humanizer-ko', title: 'AI Text Humanizer (KO)', slug: 'tools/ko/ai-text-humanizer' },
        { id: 'ai-text-humanizer-nl', title: 'AI Text Humanizer (NL)', slug: 'tools/nl/ai-text-humanizer' },
        { id: 'ai-text-humanizer-sv', title: 'AI Text Humanizer (SV)', slug: 'tools/sv/ai-text-humanizer' }
      ]
    },
    product: {
      title: 'Product',
      items: [
        { id: 'generate-alternative-pages', title: 'Generate Alternative Pages', slug: 'product/generate-alternative-pages' },
        { id: 'generate-best-pages', title: 'Generate Best Pages', slug: 'product/generate-best-pages' },
        { id: 'generate-faq-pages', title: 'Generate FAQ Pages', slug: 'product/generate-faq-pages' },
        { id: 'generate-solutions', title: 'Generate Solutions', slug: 'product/generate-solutions' },
        { id: 'generate-testimonials', title: 'Generate Testimonials', slug: 'product/generate-testimonials' }
      ]
    },
    company: {
      title: 'Company',
      items: [
        { id: 'partners', title: 'Partners', slug: 'company/partners' },
        { id: 'press-release', title: 'PR Release', slug: 'company/press-release' }
      ]
    },
    expertise: {
      title: 'Leading PSEO Expertise',
      items: [
        { id: 'automated-seo-complete-guide', title: 'Automated SEO: The Comprehensive Guide', slug: 'expertise/automated-seo-complete-guide' },
        { id: 'advanced-keyword-research', title: 'Advanced Keyword Research Techniques', slug: 'expertise/advanced-keyword-research' },
        { id: 'content-seo-formulas', title: 'Comprehensive Content SEO Formulas', slug: 'expertise/content-seo-formulas' },
        { id: 'cutting-edge-seo-advice', title: 'Cutting‑Edge Content SEO Advice', slug: 'expertise/cutting-edge-seo-advice' },
        { id: 'dynamic-content-seo-factors', title: 'Dynamic Content SEO Factors', slug: 'expertise/dynamic-content-seo-factors' }
      ]
    }
    ,
    reports: {
      title: 'Reports',
      items: [
        { id: 'build-ai-reports-center', title: 'How to Build an AI Reports Center', slug: 'reports/build-ai-reports-center' },
        { id: 'autopilotseo-reports', title: 'AutopilotSEO Reports Overview', slug: 'reports/autopilotseo-reports' }
      ]
    },
    pseo: {
      title: 'Programmatic SEO',
      items: [
        { id: 'automated-seo-scaling-2025', title: 'Automated SEO: Scaling Strategy 2025', slug: 'pseo/automated-seo-complete-guide-scaling-search-strategy-2025' },
        { id: 'advanced-keyword-research-2025', title: 'Advanced Keyword Research Techniques 2025', slug: 'pseo/advanced-keyword-research-techniques-in-2025' },
        { id: 'content-seo-formulas-proven', title: 'Content SEO Formulas & Proven Frameworks', slug: 'pseo/comprehensive-content-seo-formulas-proven-frameworks' },
        { id: 'cutting-edge-content-seo', title: 'Cutting‑Edge Content SEO Strategies 2025', slug: 'pseo/cutting-edge-content-seo-advice-2025-strategies' },
        { id: 'dynamic-content-factors', title: 'Dynamic Content SEO Factors & Optimization', slug: 'pseo/dynamic-content-seo-factors-performance-optimization' },
        { id: 'efficient-seo-formulas', title: 'Efficient Content SEO Formulas', slug: 'pseo/efficient-content-seo-formulas-proven-frameworks' },
        { id: 'enterprise-seo-audit', title: 'Enterprise SEO Audit Strategy', slug: 'pseo/enterprise-seo-audit-strategies-for-success' },
        { id: 'essential-writing-tools', title: 'Essential SEO Writing Tools', slug: 'pseo/essential-seo-writing-tools-boost-search-rankings' },
        { id: 'innovative-content-patterns', title: 'Innovative Content SEO Patterns', slug: 'pseo/innovative-content-seo-patterns-future-optimization' },
        { id: 'intelligent-content-approaches', title: 'Intelligent Content SEO Approaches', slug: 'pseo/intelligent-content-seo-approaches-advanced-strategies' },
        { id: 'saas-technical-seo', title: 'SaaS Technical SEO', slug: 'pseo/saas-technical-seo-specialized-strategies' },
        { id: 'technical-vs-content-seo', title: 'Technical SEO vs Content SEO', slug: 'pseo/technical-seo-vs-content-seo-guide-2025' },
        { id: 'local-seo-rapid-indexer', title: 'Local SEO Rapid URL Indexer Guide', slug: 'pseo/local-seo-rapid-url-indexer-2025-guide' },
        { id: 'faq-pages-llm', title: 'FAQ Pages & LLM Content Invocation', slug: 'pseo/faq-pages-key-llm-content-invocation' },
        { id: 'bestof-pages-traffic', title: 'Best‑Of Pages: Unlock Top SEO Traffic', slug: 'pseo/best-of-pages-unlock-top-seo-traffic-2025' },
        { id: 'alternative-pages-capture-traffic', title: 'Alternative Pages: Capture Competitor Traffic', slug: 'pseo/get-found-alternative-seo-pages-capture-competitor-traffic' },
        { id: 'page-type-matters', title: 'Why Page Type Matters', slug: 'pseo/why-page-type-matters-seopage-ai-for-ai-seo-pages' },
        { id: 'faq-what-are-alternatives', title: 'FAQ: What Are Alternative Pages?', slug: 'pseo/faq-what-are-alternative-pages-for-seo-strategy' },
        { id: 'autopilotseo-revolutionizes-marketing', title: 'How AutopilotSEO Revolutionizes Digital Marketing', slug: 'pseo/how-seopage-ai-revolutionizes-digital-marketing' },
        { id: 'enterprise-saas-seo-guide', title: 'Enterprise SaaS SEO Strategic Guide', slug: 'pseo/enterprise-saas-seo-strategic-guide-2025' },
        { id: 'best-seo-blogs-2025', title: 'Best SEO Blogs & Expert Strategies 2025', slug: 'pseo/best-seo-blogs-expert-strategies-2025' },
        { id: 'strategic-content-insights', title: 'Strategic Content SEO Insights', slug: 'pseo/strategic-content-seo-insights-competitive-advantage' }
      ]
    },
    'strategy-business-growth': {
      title: 'Strategy & Growth',
      items: [
        { id: 'b2b-saas-seo-complete-guide', title: 'B2B SaaS SEO: Complete Guide', slug: 'strategy-business-growth/b2b-saas-seo-complete-guide' },
        { id: 'seo-advantages-disadvantages', title: 'SEO Advantages & Disadvantages', slug: 'strategy-business-growth/advantages-disadvantages-seo-complete-analysis' },
        { id: 'startup-seo-agency-guide', title: 'Startup SEO Services: Growth Strategy', slug: 'strategy-business-growth/startup-seo-services-growth-strategy-guide' },
        { id: 'guest-posting-local-blogs', title: 'Guest Posting on Local Blogs', slug: 'strategy-business-growth/guest-posting-local-blogs-guide-2025' },
        { id: 'seo-leads-ultimate-guide', title: 'SEO Leads: Ultimate Guide', slug: 'strategy-business-growth/seo-leads-ultimate-guide-generating-qualified-prospects-2025' },
        { id: 'seo-outsourcing-strategic-guide', title: 'SEO Outsourcing: Strategic Guide', slug: 'strategy-business-growth/seo-outsourcing-strategic-guide' },
        { id: 'understanding-local-search-intent', title: 'Understanding Local Search Intent', slug: 'strategy-business-growth/understanding-local-search-intent-in-2025' },
        { id: 'why-unique-content-matters', title: 'Why Unique Content Matters', slug: 'strategy-business-growth/why-unique-content-so-important-in-seo-competitive-advantage' },
        { id: 'seo-agency-for-startups', title: 'SEO Agency for Startups', slug: 'strategy-business-growth/seo-agency-for-startups-growth-partnership' },
        { id: 'white-label-local-seo', title: 'White‑Label Local SEO: Complete Guide', slug: 'strategy-business-growth/white-label-local-seo-complete-guide-agencies-2025' },
        { id: 'small-business-seo-mistakes', title: 'Small Business SEO Mistakes to Avoid', slug: 'strategy-business-growth/small-business-seo-mistakes-to-avoid' }
      ]
    },
    'advanced-technical-seo': {
      title: 'Advanced Technical SEO',
      items: [
        { id: 'ai-seo-tools-scale-agile', title: 'AI SEO Tools: Scale with Agile', slug: 'advanced-technical-seo/ai-seo-tools-scale-agile-solutions' },
        { id: 'google-page-rank-evolution', title: 'Google PageRank Evolution', slug: 'advanced-technical-seo/google-page-rank-evolution-modern-search-rankings' },
        { id: 'avoid-keyword-stuffing', title: 'Avoid Keyword Stuffing', slug: 'advanced-technical-seo/how-to-avoid-keyword-stuffing' },
        { id: 'master-seo-blog-writing', title: 'Master SEO Blog Writing', slug: 'advanced-technical-seo/mastering-seo-blog-writing-strategy-engagement-rankings' },
        { id: 'modern-off-page-seo', title: 'Modern Off‑Page SEO Strategies', slug: 'advanced-technical-seo/modern-off-page-seo-strategies-build-authority-rankings' },
        { id: 'title-tag-optimization-local', title: 'Title Tag Optimization for Local SEO', slug: 'advanced-technical-seo/title-tag-optimization-local-seo' },
        { id: 'vital-content-seo-secrets', title: 'Vital Content SEO Secrets', slug: 'advanced-technical-seo/vital-content-seo-secrets-hidden-ranking-factors' },
        { id: 'link-exchange-strategic-guide', title: 'Link Exchange: Strategic Guide', slug: 'advanced-technical-seo/link-exchange-seo-strategic-guide-2025' }
      ]
    },
    'technical-seo': {
      title: 'Technical SEO',
      items: [
        { id: 'crawl-budget-optimization', title: 'Crawl Budget Optimization', slug: 'technical-seo/what-is-crawl-budget-optimization' },
        { id: 'log-file-analysis', title: 'Log File Analysis for SEO', slug: 'technical-seo/log-file-analysis-for-seo' },
        { id: 'robots-and-meta-tags', title: 'Robots.txt & Meta Tags Guide', slug: 'technical-seo/robots-txt-and-meta-tags-guide' },
        { id: 'faceted-navigation', title: 'Managing Faceted Navigation', slug: 'technical-seo/managing-faceted-navigation-seo' },
        { id: 'core-web-vitals', title: 'Core Web Vitals Guide', slug: 'technical-seo/core-web-vitals-guide' },
        { id: 'improve-lcp', title: 'How to Improve LCP', slug: 'technical-seo/how-to-improve-lcp' },
        { id: 'fix-cls', title: 'How to Fix CLS', slug: 'technical-seo/how-to-fix-cls' },
        { id: 'improve-inp', title: 'How to Improve INP', slug: 'technical-seo/how-to-improve-inp' },
        { id: 'image-optimization', title: 'Image Optimization for SEO', slug: 'technical-seo/image-optimization-for-seo' },
        { id: 'what-is-schema', title: 'What Is Schema Markup?', slug: 'technical-seo/what-is-schema-markup' },
        { id: 'implement-faq-schema', title: 'How to Implement FAQ Schema', slug: 'technical-seo/how-to-implement-faq-schema' },
        { id: 'product-and-review-schema', title: 'Product & Review Schema', slug: 'technical-seo/product-and-review-schema' },
        { id: 'schema-validation-testing', title: 'Schema Validation & Testing', slug: 'technical-seo/schema-validation-and-testing' },
        { id: 'javascript-seo-guide', title: 'JavaScript SEO Guide', slug: 'technical-seo/javascript-seo-guide' },
        { id: 'dynamic-rendering-vs-ssr', title: 'Dynamic Rendering vs SSR', slug: 'technical-seo/dynamic-rendering-vs-ssr' },
        { id: 'troubleshoot-js-seo', title: 'Troubleshoot JavaScript SEO Issues', slug: 'technical-seo/troubleshoot-javascript-seo-issues' },
        { id: 'seo-site-architecture', title: 'SEO Site Architecture Guide', slug: 'technical-seo/seo-site-architecture-guide' },
        { id: 'internal-linking-best-practices', title: 'Internal Linking Best Practices', slug: 'technical-seo/internal-linking-best-practices' },
        { id: 'url-structure-best-practices', title: 'URL Structure Best Practices', slug: 'technical-seo/url-structure-best-practices' },
        { id: 'sitemap-optimization', title: 'Sitemap Optimization Guide', slug: 'technical-seo/sitemap-optimization-guide' },
        { id: 'international-seo-guide', title: 'International SEO Guide', slug: 'technical-seo/international-seo-guide' },
        { id: 'what-is-hreflang', title: 'What Is hreflang?', slug: 'technical-seo/what-is-hreflang' },
        { id: 'subdomain-vs-subdirectory', title: 'Subdomain vs Subdirectory SEO', slug: 'technical-seo/subdomain-vs-subdirectory-seo' },
        { id: 'site-migration-checklist', title: 'Site Migration Checklist', slug: 'technical-seo/site-migration-checklist' },
        { id: 'http-to-https-migration', title: 'HTTP→HTTPS Migration Guide', slug: 'technical-seo/http-to-https-migration-guide' },
        { id: 'seo-redirect-strategy', title: 'SEO Redirect Strategy', slug: 'technical-seo/seo-redirect-strategy' }
      ]
    },
    'future-of-search-ai': {
      title: 'Future of Search & AI',
      items: [
        { id: 'is-seo-dead', title: 'Is SEO Dead? Evolution in 2025', slug: 'future-of-search-ai/is-seo-dead-evolution-not-expiring-in-2025' },
        { id: 'blog-post-ideas', title: 'Blog Post Ideas: Drive Traffic & Engagement', slug: 'future-of-search-ai/blog-post-ideas-drive-traffic-engagement' },
        { id: 'bounce-rate-relationship', title: 'Bounce Rate & SEO Relationship', slug: 'future-of-search-ai/bounce-rate-seo-relationship-guide' },
        { id: 'authority-backlinks', title: 'Building Authority Backlinks', slug: 'future-of-search-ai/building-authority-backlinks-strategic-approaches' },
        { id: 'optimize-landing-pages', title: 'Optimize Landing Pages for Lead Gen', slug: 'future-of-search-ai/how-to-optimize-landing-page-for-lead-generation' }
      ]
    },
    'seo-workflow-and-efficiency': {
      title: 'SEO Workflow & Efficiency',
      items: [
        { id: 'five-step-onpage-blueprint', title: 'Five‑Step Scalable On‑Page SEO Blueprint', slug: 'seo-workflow-and-efficiency/five-step-scalable-on-page-seo-blueprint' },
        { id: 'bulk-mindset-audit', title: 'Bulk Mindset SEO Audit', slug: 'seo-workflow-and-efficiency/bulk-mindset-seo-audit-time-saving' },
        { id: 'high-impact-matrix', title: 'High‑Impact Matrix: On‑Page Tasks', slug: 'seo-workflow-and-efficiency/high-impact-matrix-on-page-tasks' },
        { id: 'content-revival', title: 'Content Revival: Three‑Step Intent Fix', slug: 'seo-workflow-and-efficiency/content-revival-three-step-intent-fix' },
        { id: 'chaos-to-control', title: 'Chaos to Control: SEO Traffic Monitor', slug: 'seo-workflow-and-efficiency/chaos-to-control-seo-traffic-monitor' },
        { id: 'automate-top-five', title: 'Automate Top Five Tasks', slug: 'seo-workflow-and-efficiency/reclaiming-time-automating-top-five-tasks' }
      ]
    },
    'common-seo-mistake': {
      title: 'Common SEO Mistakes',
      items: [
        { id: 'ultimate-guide-seo-mistakes', title: 'Ultimate Guide to SEO Mistakes', slug: 'common-seo-mistake/ultimate-guide-to-seo-mistakes' },
        { id: 'common-keyword-mistakes', title: 'Common Keyword Mistakes', slug: 'common-seo-mistake/common-keyword-mistakes' },
        { id: 'seo-content-mistakes', title: 'SEO Content Mistakes', slug: 'common-seo-mistake/seo-content-mistakes' },
        { id: 'technical-seo-mistakes', title: 'Technical SEO Mistakes', slug: 'common-seo-mistake/technical-seo-mistakes' },
        { id: 'seo-strategy-mistakes', title: 'SEO Strategy Mistakes', slug: 'common-seo-mistake/seo-strategy-mistakes' }
      ]
    },
    'philosophy-of-white-hat-seo': {
      title: 'Philosophy of White Hat SEO',
      items: [
        { id: 'white-hat-seo-philosophy', title: 'Guide to White Hat SEO Philosophy', slug: 'philosophy-of-white-hat-seo/guide-to-white-hat-seo-philosophy' },
        { id: 'creating-content-that-serves', title: 'Creating Content That Serves', slug: 'philosophy-of-white-hat-seo/creating-content-that-serves' },
        { id: 'ux-as-seo', title: 'User Experience as SEO', slug: 'philosophy-of-white-hat-seo/user-experience-as-seo' },
        { id: 'healthy-technical-seo', title: 'Healthy Technical SEO', slug: 'philosophy-of-white-hat-seo/healthy-technical-seo' },
        { id: 'building-reputation-with-links', title: 'Building Reputation with Links', slug: 'philosophy-of-white-hat-seo/building-reputation-with-links' },
        { id: 'long-game-seo-mindset', title: 'Long‑Game SEO Mindset', slug: 'philosophy-of-white-hat-seo/long-game-seo-mindset' },
        { id: 'why-black-hat-loses', title: 'Why Black Hat SEO Loses', slug: 'philosophy-of-white-hat-seo/why-black-hat-seo-loses' },
        { id: 'dangers-of-grey-hat', title: 'Dangers of Grey Hat SEO', slug: 'philosophy-of-white-hat-seo/dangers-of-grey-hat-seo' },
        { id: 'business-value-white-hat', title: 'Business Value of White Hat SEO', slug: 'philosophy-of-white-hat-seo/business-value-of-white-hat-seo' },
        { id: 'white-hat-action-plan', title: 'White Hat SEO: Action Plan', slug: 'philosophy-of-white-hat-seo/white-hat-seo-action-plan' }
      ]
    },
    'black-hat-seo': {
      title: 'Black Hat SEO',
      items: [
        { id: 'black-hat-definition', title: 'Black Hat SEO: Definition & Concepts', slug: 'black-hat-seo/black-hat-seo-definition-concepts' },
        { id: 'onpage-black-hat-tactics', title: 'On‑Page Black Hat Content Tactics', slug: 'black-hat-seo/on-page-black-hat-content-tactics' },
        { id: 'cloaking-doorway-pages', title: 'Cloaking & Doorway Pages', slug: 'black-hat-seo/cloaking-and-doorway-pages' },
        { id: 'manipulative-link-building', title: 'Manipulative Link Building Schemes', slug: 'black-hat-seo/manipulative-link-building-schemes' },
        { id: 'private-blog-networks', title: 'Private Blog Networks (PBNs)', slug: 'black-hat-seo/private-blog-networks-pbns' },
        { id: 'google-penalties', title: 'Google Penalties & Ranking Drops', slug: 'black-hat-seo/google-penalties-ranking-drops' },
        { id: 'penalty-recovery', title: 'Black Hat SEO Penalty Recovery', slug: 'black-hat-seo/black-hat-seo-penalty-recovery' },
        { id: 'gray-hat-middle-ground', title: 'Gray Hat SEO: Middle Ground', slug: 'black-hat-seo/gray-hat-seo-middle-ground' },
        { id: 'white-hat-alternatives', title: 'White Hat SEO: Sustainable Alternatives', slug: 'black-hat-seo/white-hat-seo-sustainable-alternatives' },
        { id: 'content-scraping-abuse', title: 'Content Scraping & Automation Abuse', slug: 'black-hat-seo/content-scraping-automation-abuse' }
      ]
    },
    'grey-hat-seo': {
      title: 'Grey Hat SEO',
      items: [
        { id: 'ambiguous-territory', title: 'Ambiguous SEO Territory', slug: 'grey-hat-seo/ambiguous-seo-territory' },
        { id: 'link-manipulation-strategies', title: 'Link Manipulation Strategies', slug: 'grey-hat-seo/link-manipulation-strategies' },
        { id: 'content-ethical-boundaries', title: 'Content Ethical Boundaries', slug: 'grey-hat-seo/content-ethical-boundaries' },
        { id: 'hidden-technical-techniques', title: 'Hidden Technical Techniques', slug: 'grey-hat-seo/hidden-technical-techniques' },
        { id: 'algorithm-grey-tactics', title: 'Algorithm Grey Tactics & Penalties', slug: 'grey-hat-seo/algorithm-grey-tactics-penalties' },
        { id: 'manual-actions-consequences', title: 'Manual Actions: Direct Consequences', slug: 'grey-hat-seo/manual-actions-direct-consequences' },
        { id: 'brand-reputation-eroding', title: 'Brand Reputation: Eroding Trust', slug: 'grey-hat-seo/brand-reputation-eroding-trust' },
        { id: 'balancing-short-long-term', title: 'Balancing Short‑Term & Long‑Term', slug: 'grey-hat-seo/balancing-short-term-long-term' },
        { id: 'transition-grey-to-white', title: 'Transition Grey to White Hat', slug: 'grey-hat-seo/transition-grey-to-white-hat' },
        { id: 'case-studies-grey-outcomes', title: 'Case Studies: Grey Hat Outcomes', slug: 'grey-hat-seo/case-studies-grey-hat-outcomes' }
      ]
    },
    'local-seo': {
      title: 'Local SEO',
      items: [
        { id: 'local-seo-ultimate-guide', title: 'Local SEO: Ultimate Guide', slug: 'local-seo/local-seo-ultimate-guide' },
        { id: 'gbp-daily-optimization', title: 'GBP Daily Optimization Checklist', slug: 'local-seo/gbp-daily-optimization-checklist' },
        { id: 'nap-consistency', title: 'NAP Consistency: Three Steps', slug: 'local-seo/nap-consistency-three-steps' },
        { id: 'citations-workflow', title: 'Citations: Five‑Step Workflow', slug: 'local-seo/citations-five-step-workflow' },
        { id: 'local-keyword-research', title: 'Local Keyword Research: Practical', slug: 'local-seo/local-keyword-research-practical' },
        { id: 'reviews-automation', title: 'Reviews Automation & Ranking', slug: 'local-seo/reviews-automation-ranking' },
        { id: 'local-landing-page-template', title: 'Local Landing Page Template', slug: 'local-seo/local-landing-page-template' },
        { id: 'thirty-min-seo-audit', title: 'Thirty‑Min SEO Audit Workflow', slug: 'local-seo/thirty-min-seo-audit-workflow' },
        { id: 'localbusiness-schema-nocode', title: 'LocalBusiness Schema: No‑Code', slug: 'local-seo/localbusiness-schema-nocode' },
        { id: 'local-seo-reporting-efficiency', title: 'Local SEO Reporting Efficiency', slug: 'local-seo/local-seo-reporting-efficiency' },
        { id: 'competitor-reverse-analysis', title: 'Competitor Reverse Analysis', slug: 'local-seo/competitor-reverse-analysis' },
        { id: 'ai-efficiency-local-seo', title: 'AI Efficiency in Local SEO', slug: 'local-seo/ai-efficiency-local-seo' }
      ]
    },
    'freelance-seo': {
      title: 'Freelance SEO',
      items: [
        { id: 'starter-checklist', title: 'Freelance SEO Starter Checklist', slug: 'freelance-seo/freelance-seo-starter-checklist' },
        { id: 'efficiency-tools', title: 'SEO Freelance Efficiency Tools', slug: 'freelance-seo/seo-freelance-efficiency-tools' },
        { id: 'service-pricing-workflow', title: 'SEO Service Pricing Workflow', slug: 'freelance-seo/seo-service-pricing-workflow' },
        { id: 'ai-content-generation', title: 'AI Content Generation Workflow', slug: 'freelance-seo/ai-content-generation-workflow' },
        { id: 'project-management-notion', title: 'SEO Project Management in Notion', slug: 'freelance-seo/seo-project-management-notion' },
        { id: 'reporting-client-value', title: 'SEO Reporting: Client Value', slug: 'freelance-seo/seo-reporting-client-value' },
        { id: 'technical-seo-audit-checklist', title: 'Technical SEO Audit Checklist', slug: 'freelance-seo/technical-seo-audit-checklist' },
        { id: 'effective-link-building-workflow', title: 'Effective Link Building Workflow', slug: 'freelance-seo/effective-link-building-workflow' },
        { id: 'client-communication-sop', title: 'Client Communication SOP Optimization', slug: 'freelance-seo/client-communication-sop-optimization' },
        { id: 'time-management-high-roi', title: 'Time Management for High‑ROI SEO', slug: 'freelance-seo/time-management-high-roi-seo' },
        { id: 'freelance-contract-legal-basics', title: 'Freelance Contract Legal Basics', slug: 'freelance-seo/freelance-contract-legal-basics' }
      ]
    },
    'link-building': {
      title: 'Link Building',
      items: [
        { id: 'what-is-link-building', title: 'What Is Link Building? Guide', slug: 'link-building/what-is-link-building-guide' },
        { id: 'guest-posting', title: 'Guest Posting for SEO', slug: 'link-building/guest-posting-for-seo' },
        { id: 'broken-link-building', title: 'Broken Link Building', slug: 'link-building/broken-link-building' },
        { id: 'digital-pr', title: 'Digital PR Link Building', slug: 'link-building/digital-pr-link-building' },
        { id: 'high-quality-backlink', title: 'What Is a High‑Quality Backlink?', slug: 'link-building/what-is-a-high-quality-backlink' },
        { id: 'competitor-backlink-analysis', title: 'Competitor Backlink Analysis', slug: 'link-building/competitor-backlink-analysis' },
        { id: 'anchor-text-optimization', title: 'Anchor Text Optimization', slug: 'link-building/anchor-text-optimization' },
        { id: 'link-building-outreach', title: 'Link Building Outreach', slug: 'link-building/link-building-outreach' },
        { id: 'best-link-building-tools', title: 'Best Link Building Tools', slug: 'link-building/best-link-building-tools' }
      ]
    },
    'geo-fundamentals-and-content-structure': {
      title: 'Geo Fundamentals & Content Structure',
      items: [
        { id: 'geo-fundamentals-guide', title: 'Geo Fundamentals Guide', slug: 'geo-fundamentals-and-content-structure/geo-fundamentals-guide' },
        { id: 'customer-intent-to-buy', title: 'Customer Intent to Buy', slug: 'geo-fundamentals-and-content-structure/customer-intent-to-buy' },
        { id: 'search-intent-retargeting-basics', title: 'Search Intent Retargeting Basics', slug: 'geo-fundamentals-and-content-structure/search-intent-retargeting-basics' },
        { id: 'llms-generative-ai-explained', title: 'LLMs & Generative AI Explained', slug: 'geo-fundamentals-and-content-structure/llms-generative-ai-explained' },
        { id: 'what-is-geo-ranking', title: 'What Is Geo Ranking?', slug: 'geo-fundamentals-and-content-structure/what-is-geo-ranking' },
        { id: 'geo-keywords-local-authority', title: 'Geo Keywords for Local Authority', slug: 'geo-fundamentals-and-content-structure/geo-keywords-for-local-authority' },
        { id: 'geo-rank-tracker-strategy', title: 'Geo Rank Tracker Strategy', slug: 'geo-fundamentals-and-content-structure/geo-rank-tracker-strategy' },
        { id: 'ai-word-search-simple-language', title: 'AI Word Search: Simple Language', slug: 'geo-fundamentals-and-content-structure/ai-word-search-simple-language' }
      ]
    }
  },
  main: ['home','about-us','features','services','reviews','blogs','guides','pricing','contact','partner','tutorials']
};
