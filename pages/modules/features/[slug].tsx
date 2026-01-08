import React from 'react';
import PageShell from '../../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../../types';

// Import features data from the main features page
const FEATURES_DATA = {
  generation: [
    {
      title: 'Alternative Pages',
      desc: 'Auto-generate "Best X Alternatives" pages that capture high-intent traffic from your competitors.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      ),
      details: {
        benefits: ['Capture competitor traffic', 'High purchase intent', 'Automated comparison tables', 'Feature gap highlighting'],
        useCases: ['SaaS alternatives', 'Tool comparisons', 'Service replacements', 'Product evaluations'],
        pricing: 'Included in all plans',
        setup: '5 minutes'
      }
    },
    {
      title: 'Best-Of Listicles',
      desc: 'Create authoritative "Top 10 Tools for X" lists that position your product as the category leader.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
      ),
      details: {
        benefits: ['Category leadership', 'Topical authority', 'High conversion rates', 'Brand positioning'],
        useCases: ['Industry roundups', 'Product comparisons', 'Service rankings', 'Tool evaluations'],
        pricing: 'Included in all plans',
        setup: '3 minutes'
      }
    },
    {
      title: 'Solution Pages',
      desc: 'Target specific user pain points with "How to Solve X" pages that pitch your product as the fix.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      ),
      details: {
        benefits: ['Problem-solving content', 'High conversion rates', 'Long-tail traffic', 'Solution positioning'],
        useCases: ['Problem-solving guides', 'Solution comparisons', 'How-to content', 'Fix-it pages'],
        pricing: 'Included in all plans',
        setup: '4 minutes'
      }
    },
    {
      title: 'FAQ Pages',
      desc: 'Win "People Also Ask" snippets with dedicated FAQ pages answering common industry questions.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      ),
      details: {
        benefits: ['Featured snippets', 'Voice search optimization', 'Question targeting', 'Authority building'],
        useCases: ['Product FAQs', 'Service questions', 'Common problems', 'Industry queries'],
        pricing: 'Included in all plans',
        setup: '2 minutes'
      }
    },
  ],
  intelligence: [
    {
      title: 'Review Mining',
      desc: 'Analyze thousands of G2 and Capterra reviews to find your competitors\' weaknesses.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      ),
      details: {
        benefits: ['Competitor insights', 'Feature gap analysis', 'Customer pain points', 'Market positioning'],
        useCases: ['Competitor research', 'Feature planning', 'Marketing messaging', 'Product development'],
        pricing: 'Pro plan and above',
        setup: '10 minutes'
      }
    },
    {
      title: 'Competitor Analysis',
      desc: 'Real-time tracking of competitor sitemaps, pricing changes, and keyword movements.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      ),
      details: {
        benefits: ['Real-time monitoring', 'Competitor tracking', 'Market intelligence', 'Strategic insights'],
        useCases: ['Competitor monitoring', 'Price tracking', 'Content analysis', 'Strategy planning'],
        pricing: 'Pro plan and above',
        setup: '15 minutes'
      }
    },
    {
      title: 'Market Intelligence',
      desc: 'Identify untapped keyword opportunities and content gaps in your niche.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
      ),
      details: {
        benefits: ['Keyword discovery', 'Content gap analysis', 'Market trends', 'Opportunity identification'],
        useCases: ['Keyword research', 'Content planning', 'Market analysis', 'Strategy development'],
        pricing: 'Pro plan and above',
        setup: '8 minutes'
      }
    },
  ],
  infrastructure: [
    {
      title: 'Technical SEO',
      desc: 'Perfect schema, site speed, and Core Web Vitals optimization on every generated page.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
      ),
      details: {
        benefits: ['Perfect scores', 'Schema markup', 'Fast loading', 'SEO compliance'],
        useCases: ['SEO optimization', 'Performance tuning', 'Schema implementation', 'Technical audits'],
        pricing: 'Included in all plans',
        setup: 'Automatic'
      }
    },
    {
      title: 'Internal Linking',
      desc: 'Smart internal linking that builds topic clusters and distributes authority.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
      ),
      details: {
        benefits: ['Topic clusters', 'Authority distribution', 'Site structure', 'SEO benefits'],
        useCases: ['Link building', 'Site architecture', 'Content organization', 'SEO strategy'],
        pricing: 'Included in all plans',
        setup: 'Automatic'
      }
    },
    {
      title: 'API Integration',
      desc: 'Connect to your data sources for real-time pricing, availability, and custom content.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
      ),
      details: {
        benefits: ['Real-time data', 'Custom integrations', 'Dynamic content', 'Data synchronization'],
        useCases: ['Product catalogs', 'Pricing updates', 'Inventory sync', 'Custom data'],
        pricing: 'Enterprise plan',
        setup: 'Custom implementation'
      }
    },
  ],
};

// Helper function to find feature by slug
const findFeatureBySlug = (slug: string) => {
  const allFeatures = [
    ...FEATURES_DATA.generation,
    ...FEATURES_DATA.intelligence,
    ...FEATURES_DATA.infrastructure
  ];
  
  return allFeatures.find(feature => {
    const featureSlug = feature.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    return featureSlug === slug;
  });
};

const FeatureDetailPage: React.FC<PageProps> = ({ navigateTo }) => {
  // Get the slug from the current route
  const slug = window.location.pathname.replace('/features/', '');
  const feature = findFeatureBySlug(slug);
  const isAlternativePages = feature?.title === 'Alternative Pages';
  const isBestOfListicles = feature?.title === 'Best-Of Listicles';
  const isSolutionPages = feature?.title === 'Solution Pages';
  const isFaqPages = feature?.title === 'FAQ Pages';

  if (!feature) {
    return (
      <PageShell title="Feature Not Found">
        <div className="w-full min-h-screen px-4 sm:px-6 lg:px-12 xl:px-20 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Feature Not Found</h1>
            <p className="text-slate-600 mb-8">The feature you're looking for doesn't exist.</p>
            <button
              onClick={() => navigateTo('features')}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Back to Features
            </button>
          </div>
        </div>
      </PageShell>
    );
  }

  const wrapperClass = `w-full min-h-screen px-4 sm:px-6 lg:px-12 xl:px-20 py-12 bg-slate-950/95`;

  return (
    <PageShell title={feature.title}>
      <div className={wrapperClass}>
        <div className="">
          {/* Blog-style hero */}
          <header className="mb-12">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/10 text-purple-600">
                  {feature.icon}
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-purple-300">
                    Feature Detail
                  </p>
                  <p className="text-xs text-slate-400">
                    {isAlternativePages && 'Alternatives / Comparison'}
                    {isBestOfListicles && 'Best-Of Listicles'}
                    {isSolutionPages && 'Solution Pages'}
                    {isFaqPages && 'FAQ Pages'}
                  </p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live feature
                </span>
                <span className="rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1">
                  ~6–8 min read
                </span>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-50 mb-4">
                  {feature.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-300 max-w-xl">
                  {feature.desc}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-slate-300">
                  <div className="rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">Key benefits</p>
                    <p className="font-medium text-slate-100 line-clamp-2">
                      {feature.details.benefits[0]}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">Primary use case</p>
                    <p className="font-medium text-slate-100 line-clamp-2">
                      {feature.details.useCases[0]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero visual mock as blog cover image */}
              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl bg-linear-to-tr from-purple-500/30 via-indigo-500/10 to-sky-400/20 blur-3xl" />
                <div className="relative rounded-3xl border border-slate-800 bg-slate-900/90 shadow-[0_28px_80px_rgba(15,23,42,0.9)] overflow-hidden">
                  <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/70">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-medium text-slate-200">
                      {isAlternativePages && 'Best X Alternatives'}
                      {isBestOfListicles && 'Top 10 / Best-Of'}
                      {isSolutionPages && 'How to Solve X'}
                      {isFaqPages && 'FAQ / Help Center'}
                    </span>
                  </div>

                  <div className="p-5 space-y-4 text-[11px] text-slate-200">
                    {isAlternativePages && (
                      <div className="space-y-3">
                        <div className="rounded-2xl bg-slate-900 border border-slate-700/80 p-3 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-slate-50">Notion vs Asana vs ClickUp</p>
                            <p className="text-[11px] text-slate-400">Side-by-side feature & pricing comparison</p>
                          </div>
                          <span className="rounded-full bg-emerald-500/10 text-emerald-300 text-[11px] font-semibold px-2 py-0.5">+142% CTR</span>
                        </div>
                        <div className="grid grid-cols-[1.2fr,1fr,0.7fr] gap-1.5 text-[10px] text-slate-300">
                          <span className="text-slate-400">Alternative</span>
                          <span className="text-slate-400">Ideal for</span>
                          <span className="text-right text-slate-400">Score</span>
                          <div className="col-span-3 h-px bg-slate-700/80" />
                          <span>Tool A</span>
                          <span className="truncate">Small teams</span>
                          <span className="text-right font-semibold text-emerald-300">9.2</span>
                          <span>Tool B</span>
                          <span className="truncate">Enterprise</span>
                          <span className="text-right font-semibold text-emerald-300">8.8</span>
                          <span>Tool C</span>
                          <span className="truncate">Freelancers</span>
                          <span className="text-right font-semibold text-emerald-300">8.5</span>
                        </div>
                      </div>
                    )}

                    {isFaqPages && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-medium text-slate-300">FAQ categories</p>
                          <span className="rounded-full bg-emerald-500/10 text-emerald-300 px-2 py-0.5 text-[10px] font-semibold">Self-serve answers</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div className="rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2">
                            <p className="font-semibold text-slate-50 mb-1">Pricing & billing</p>
                            <p className="text-slate-400 line-clamp-2">Trials, invoices, refunds, and upgrades.</p>
                          </div>
                          <div className="rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2">
                            <p className="font-semibold text-slate-50 mb-1">Product usage</p>
                            <p className="text-slate-400 line-clamp-2">Onboarding, features, and workflows.</p>
                          </div>
                          <div className="rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2">
                            <p className="font-semibold text-slate-50 mb-1">Integrations</p>
                            <p className="text-slate-400 line-clamp-2">Connect CRM, billing, and analytics tools.</p>
                          </div>
                          <div className="rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2">
                            <p className="font-semibold text-slate-50 mb-1">Policies</p>
                            <p className="text-slate-400 line-clamp-2">Security, data, and SLAs in plain language.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {isBestOfListicles && (
                      <div className="space-y-2">
                        <p className="text-[11px] font-medium text-slate-300">Sample best-of list</p>
                        <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-3 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-500 text-[11px] font-semibold text-white">1</span>
                            <span className="flex-1 ml-2 font-medium text-slate-50 truncate">Best overall project management tool</span>
                            <span className="rounded-full bg-sky-500/20 text-sky-300 px-2 py-0.5 text-[10px]">Editors pick</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-[11px] font-semibold text-slate-200">2</span>
                            <span className="flex-1 ml-2 font-medium text-slate-100 truncate">Best for small teams</span>
                            <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2 py-0.5 text-[10px]">Value pick</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-[11px] font-semibold text-slate-200">3</span>
                            <span className="flex-1 ml-2 font-medium text-slate-100 truncate">Best for enterprises</span>
                            <span className="rounded-full bg-indigo-500/20 text-indigo-200 px-2 py-0.5 text-[10px]">Scales up</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {isSolutionPages && (
                      <div className="space-y-3">
                        <p className="text-[11px] font-medium text-slate-300">Problem a solution path</p>
                        <div className="grid grid-cols-3 gap-2 text-[11px]">
                          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-3 py-2">
                            <p className="text-[10px] font-semibold text-red-200 mb-1">Problem</p>
                            <p className="text-slate-50 line-clamp-2">Manual, error-prone workflows and missed opportunities.</p>
                          </div>
                          <div className="rounded-2xl border border-amber-400/40 bg-amber-400/10 px-3 py-2">
                            <p className="text-[10px] font-semibold text-amber-100 mb-1">Impact</p>
                            <p className="text-slate-50 line-clamp-2">Lost revenue, context switching, and slow response times.</p>
                          </div>
                          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2">
                            <p className="text-[10px] font-semibold text-emerald-100 mb-1">Solution</p>
                            <p className="text-slate-50 line-clamp-2">Autopilot-powered pages that turn problems into conversions.</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Secondary meta section below hero (benefits, use cases, pricing/setup) */}
          <section className="mb-12 grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] text-sm">
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-50 mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {feature.details.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-4 h-4 text-emerald-400 mr-2 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-300 text-[13px] leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-50 mb-3">Use cases</h3>
                <ul className="space-y-2">
                  {feature.details.useCases.map((useCase, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-4 h-4 text-sky-400 mr-2 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="text-slate-300 text-[13px] leading-relaxed">{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-purple-500/40 bg-linear-to-br from-purple-900/80 via-slate-950/90 to-indigo-900/70 p-5 text-sm">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-purple-200 mb-1">Pricing</p>
                <p className="text-lg font-semibold text-slate-50 mb-1">{feature.details.pricing}</p>
                <p className="text-xs text-slate-300">Included as part of your Autopilot SEO feature set.</p>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-5 text-sm">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-emerald-200 mb-1">Setup time</p>
                <p className="text-sm font-medium text-slate-50 mb-1">{feature.details.setup}</p>
                <p className="text-xs text-slate-300">From first template to live pages in just a few clicks.</p>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('account')}
                className="w-full inline-flex items-center justify-center rounded-full bg-slate-50 text-slate-900 text-sm font-semibold px-4 py-2.5 hover:bg-white transition-colors"
              >
                Open Autopilot SEO workspace
              </button>
            </aside>
          </section>

          {isAlternativePages && (
          <>
            {/* 1. Introduction to Alternative Pages */}
            <section className="relative overflow-hidden rounded-3xl mb-12 bg-linear-to-br from-slate-950 via-slate-900 to-indigo-900 px-6 py-14">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,rgba(129,140,248,0.55),transparent_55%),radial-gradient(circle_at_bottom,rgba(45,212,191,0.35),transparent_55%)]" />
              <div className="relative max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center">
                <div className="space-y-6">
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-200 ring-1 ring-white/10">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white">1</span>
                    Feature 1 - Alternative Pages
                  </p>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                    Turn "X Alternatives" searches into high-intent, ready-to-buy traffic.
                  </h2>
                  <p className="text-base md:text-lg text-slate-200 max-w-xl">
                    Alternative pages act like a smart, visual comparison hub. Instead of sending visitors to a single product page, you give them a curated set of options, show the trade-offs, and gently guide them to the best-fit choice  often your product.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('alt-examples');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(129,140,248,0.5)] hover:bg-indigo-400 hover:-translate-y-0.5 transition-transform"
                    >
                      Explore examples
                      <span aria-hidden="true">2</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('alt-how-it-works');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-50 hover:bg-white/10 transition-colors"
                    >
                      See how it works
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-6 pt-4 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] leading-none font-semibold">SEO</span>
                      <span>Capture high-intent "alternatives" and "vs" keywords.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-sky-300 text-[10px] leading-none font-semibold">UX</span>
                      <span>Help visitors compare options without leaving your site.</span>
                    </div>
                  </div>
                </div>

                {/* Hero visual mock */}
                <div className="relative flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-sm">
                    <div className="absolute -top-10 -right-8 h-32 w-32 rounded-full bg-indigo-500/40 blur-3xl" />
                    <div className="relative rounded-3xl bg-slate-900/80 border border-white/10 shadow-[0_22px_60px_rgba(15,23,42,0.8)] p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex gap-1">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="rounded-full bg-slate-800/80 px-2.5 py-1 text-[10px] font-medium text-slate-200">"Best CRM alternatives"</span>
                      </div>

                      <div className="space-y-3">
                        <div className="rounded-2xl bg-slate-800/80 border border-slate-700/80 p-3 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-slate-100">Notion vs Asana vs ClickUp</p>
                            <p className="text-[11px] text-slate-400">Side-by-side feature & pricing comparison</p>
                          </div>
                          <span className="rounded-full bg-emerald-500/10 text-emerald-300 text-[11px] font-semibold px-2 py-0.5">+142% CTR</span>
                        </div>

                        <div className="grid grid-cols-[1.2fr,1fr,0.7fr] gap-1.5 text-[10px] text-slate-300">
                          <span className="text-slate-400">Alternative</span>
                          <span className="text-slate-400">Ideal for</span>
                          <span className="text-right text-slate-400">Score</span>
                          <div className="col-span-3 h-px bg-slate-700/80" />
                          <span>Tool A</span>
                          <span className="truncate">Small teams</span>
                          <span className="text-right font-semibold text-emerald-300">9.2</span>
                          <span>Tool B</span>
                          <span className="truncate">Enterprise</span>
                          <span className="text-right font-semibold text-emerald-300">8.8</span>
                          <span>Tool C</span>
                          <span className="truncate">Freelancers</span>
                          <span className="text-right font-semibold text-emerald-300">8.5</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-[11px] text-slate-300">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/40 text-[10px] font-bold text-white">AP</span>
                          <span>Autopilot SEO generates and keeps this page fresh.</span>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">Live</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual mock: FAQ performance snapshot */}
                <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-[11px] text-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-[11px] font-semibold">SEO</span>
                      <p className="text-[12px] font-semibold text-slate-900">FAQ impact snapshot</p>
                    </div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-slate-500 border border-slate-200">Last 30 days</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center text-[11px]">
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">+38%</p>
                      <p className="text-[10px] text-slate-500">Organic visits</p>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">-27%</p>
                      <p className="text-[10px] text-slate-500">Support tickets</p>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">+19%</p>
                      <p className="text-[10px] text-slate-500">Time on site</p>
                    </div>
                  </div>
                </div>

                {/* Visual mock: Listicle analytics snapshot */}
                <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-[11px] text-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-sky-700 text-[11px] font-semibold">TOP</span>
                      <p className="text-[12px] font-semibold text-slate-900">Best-of performance overview</p>
                    </div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-slate-500 border border-slate-200">Featured posts</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center text-[11px]">
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">4.3x</p>
                      <p className="text-[10px] text-slate-500">More shares</p>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">+51%</p>
                      <p className="text-[10px] text-slate-500">Click-through rate</p>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-2.5 py-2">
                      <p className="text-base font-semibold text-slate-900">+32%</p>
                      <p className="text-[10px] text-slate-500">Time on page</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Benefits of Alternative Pages */}
            <section className="py-16 bg-white mb-12 rounded-3xl px-6 border border-slate-100">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                  <div className="space-y-3 max-w-xl">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                      Why alternative pages work so well.
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base">
                      You reduce decision friction, showcase competitors fairly, and still position your product as the obvious, trusted choice.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center text-xs">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                      <p className="text-lg font-bold text-slate-900">+120%</p>
                      <p className="text-slate-500">Lift in organic clicks</p>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                      <p className="text-lg font-bold text-slate-900">3x</p>
                      <p className="text-slate-500">More time-on-page</p>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                      <p className="text-lg font-bold text-slate-900">5 min</p>
                      <p className="text-slate-500">To launch your first page</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="group rounded-2xl bg-slate-50 border border-slate-100 p-6 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center text-sm font-semibold">
                        UX
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900">Better buyer experience</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      Visitors explore real alternatives in one tab instead of bouncing between 10 open windows and generic review sites.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      <li> Less guesswork, more clarity</li>
                      <li> Clear pros & cons for each tool</li>
                      <li> Stronger trust in your brand as a guide</li>
                    </ul>
                  </div>

                  <div className="group rounded-2xl bg-slate-50 border border-slate-100 p-6 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-sm font-semibold">
                        SEO
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900">High-intent keyword coverage</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      Rank for "best X alternatives", "X vs Y", and "top tools like X"  queries from buyers already in research mode.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      <li> Structured headings & internal links</li>
                      <li> Intent-rich, comparison-focused copy</li>
                      <li> Ideal for programmatic SEO at scale</li>
                    </ul>
                  </div>

                  <div className="group rounded-2xl bg-slate-50 border border-slate-100 p-6 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center text-sm font-semibold">
                        Rev
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900">More conversions, less bias</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      You showcase competitors honestly but design the page so your product is clearly the best fit for the right segment.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      <li> Matchups by use case & budget</li>
                      <li> Strong CTAs into your funnel</li>
                      <li> Trust-building instead of hard sell</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Structuring an Effective Alternative Page */}
            <section
              id="alt-how-it-works"
              className="py-16 bg-slate-950 text-slate-50 rounded-3xl px-6 mb-12"
            >
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-2">
                      Playbook
                    </p>
                    <h2 className="text-3xl md:text-4xl font-semibold text-white">
                      How an alternative page comes together.
                    </h2>
                  </div>
                  <p className="text-sm md:text-base text-slate-300 max-w-xl">
                    Use this four-step blueprint to design pages that both search engines and humans love.
                    Autopilot SEO turns this structure into reusable templates you can generate at scale.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-purple-500 text-[11px] leading-none font-semibold">
                      01
                    </div>
                    <h3 className="text-sm font-semibold">Name the intent</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Start with the exact search your buyer makes: "X alternatives", "X vs Y", or "tools like X". Make this the hero promise.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-purple-500 text-[11px] leading-none font-semibold">
                      02
                    </div>
                    <h3 className="text-sm font-semibold">Build the comparison grid</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Lay out 68 tools, with key attributes like ideal customer, pricing, standout features, and star rating in a scannable table.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-purple-500 text-[11px] leading-none font-semibold">
                      03
                    </div>
                    <h3 className="text-sm font-semibold">Tell the mini-stories</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Add short, honest blurbs for each alternative: where it shines, where it struggles, and who its best for.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-purple-500 text-[11px] leading-none font-semibold">
                      04
                    </div>
                    <h3 className="text-sm font-semibold">Position your product</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Show clearly where your solution fits in the mix, then add strong, contextual CTAs into demos, trials, or deep-dive pages.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Examples of Alternative Pages */}
            <section
              id="alt-examples"
              className="py-16 bg-slate-50 rounded-3xl px-6 mb-12"
            >
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                      Example use cases across industries.
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base max-w-xl">
                      Alternative pages are flexible enough to work for SaaS, e-commerce, and services. You keep the same structure but change the angle and inputs.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Tech Tools card */}
                  <div className="group bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="space-y-3">
                      <span className="inline-flex text-[11px] font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 mb-1">
                        B2B SaaS
                      </span>
                      <h3 className="text-[17px] md:text-lg font-semibold text-slate-900">
                        CRM alternatives for startups
                      </h3>
                      <p className="text-[15px] md:text-base text-slate-700">
                        Compare tools like Salesforce, HubSpot, Pipedrive, and Close for seed-stage and Series A teams.
                      </p>
                      <ul className="text-sm text-slate-700 space-y-1 mt-2">
                        <li> Grid of features, integrations, and pricing</li>
                        <li> Verdict blurbs by team size</li>
                        <li> CTAs to demo your CRM for the ideal segment</li>
                      </ul>
                    </div>
                  </div>

                  {/* E-commerce card */}
                  <div className="group bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="space-y-3">
                      <span className="inline-flex text-[11px] font-semibold px-3 py-1 rounded-full bg-sky-50 text-sky-600 mb-1">
                        E-commerce
                      </span>
                      <h3 className="text-[17px] md:text-lg font-semibold text-slate-900">
                        "Best alternatives to [hero product]"
                      </h3>
                      <p className="text-[15px] md:text-base text-slate-700">
                        Showcase similar fashion items, gadgets, or home products that solve the same need at different price points.
                      </p>
                      <ul className="text-sm text-slate-700 space-y-1 mt-2">
                        <li> Visual grid of products with quick specs</li>
                        <li> Badges like "Best value" or "Premium pick"</li>
                        <li> Direct add-to-cart or view-product CTAs</li>
                      </ul>
                    </div>
                  </div>

                  {/* Services card */}
                  <div className="group bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-transform">
                    <div className="space-y-3">
                      <span className="inline-flex text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 mb-1">
                        Services
                      </span>
                      <h3 className="text-[17px] md:text-lg font-semibold text-slate-900">
                        Agency or provider alternatives
                      </h3>
                      <p className="text-[15px] md:text-base text-slate-700">
                        Compare multiple agencies or service providers on expertise, pricing model, vertical focus, and proof.
                      </p>
                      <ul className="text-sm text-slate-700 space-y-1 mt-2">
                        <li> Side-by-side niches & retainers</li>
                        <li> Pull quotes from case studies & testimonials</li>
                        <li> CTAs to book a strategy call with you</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Tips for Writing Engaging Alternative Pages */}
            <section className="py-16 bg-white rounded-3xl px-6 mb-12 border border-slate-100">
              <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Make every alternative page feel like a trusted guide.
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-6 text-sm md:text-base">
                    Great alternative pages are easy to skim, honest about trade-offs, and full of subtle CTAs. Use this checklist every time you launch a new one.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm mb-1">Write for scanners first, deep readers second.</p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Break long blocks into headings, bullets, and comparison rows so busy buyers can find what matters in a few seconds.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm mb-1">Be honest about pros and cons.</p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Credibility beats spin. Call out where each tool is strong or weak so your recommendation feels unbiased and helpful.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm mb-1">Anchor your page in real language.</p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Use the exact phrases people search and say on calls: "cheaper than X", "simpler than Y", "best for small teams".
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm mb-1">Keep pages fresh over time.</p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Update pricing, screenshots, and recommended tools as the market shifts. Stale pages erode trust and rankings.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonial / social proof */}
                <div className="rounded-3xl bg-slate-900 text-slate-50 p-7 md:p-8 border border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.8)] flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-indigo-500/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17a4 4 0 01-4-4V7a4 4 0 014-4h3v7H7v7zm11 0a4 4 0 01-4-4V7a4 4 0 014-4h3v7h-3v7z" />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200">Customer story</p>
                  </div>
                  <p className="text-sm md:text-base leading-relaxed text-slate-100">
                    "Alternative pages quietly became our top acquisition channel for high-intent traffic. We went from a few scattered comparison posts to a full library of highly-targeted alternatives pages, all generated and maintained automatically."
                  </p>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
                    <div>
                      <p className="font-semibold text-slate-50">Head of Demand Gen, B2B SaaS</p>
                      <p className="text-slate-400">Pseudonymous example, but very real numbers.</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 text-[11px] font-semibold">+132% SQLs</span>
                      <span className="rounded-full bg-indigo-500/20 text-indigo-200 px-2.5 py-0.5 text-[11px] font-semibold">+3.2x pages/session</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Common Mistakes to Avoid */}
            <section className="py-14 bg-linear-to-br from-amber-50 via-amber-50 to-white rounded-3xl px-6 mb-12 border border-amber-100">
              <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase mb-2">
                    Avoid These Pitfalls
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                    Common mistakes that quietly kill performance.
                  </h2>
                  <p className="text-slate-700 leading-relaxed mb-4 text-sm md:text-base">
                    Even strong brands lose conversions by treating alternative pages like thin lists or biased sales copy. Avoid these traps to keep your pages useful, credible, and conversion-ready.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Listing irrelevant or low-quality alternatives just to pad the list.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Skipping real comparisons and specific pros and cons for each option.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Overloading the page with too many tools and no clear guidance.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Ignoring mobile layouts, making comparison tables painful to read.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Forgetting CTAs, so visitors arent sure what to do next.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-amber-600">&times;</span>
                      <p className="text-sm text-slate-800">Letting pages go stale as pricing and competitors change.</p>
                    </div>
                  </div>
                </div>

                {/* Stats / CTA */}
                <div className="rounded-3xl bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)] border border-amber-100/70 p-6 flex flex-col gap-5">
                  <div className="grid grid-cols-3 gap-3 text-center text-xs">
                    <div className="rounded-2xl bg-emerald-50 px-3 py-3">
                      <p className="text-lg font-bold text-slate-900">+40%</p>
                      <p className="text-slate-500">Avg. lift in CTR</p>
                    </div>
                    <div className="rounded-2xl bg-indigo-50 px-3 py-3">
                      <p className="text-lg font-bold text-slate-900">2x</p>
                      <p className="text-slate-500">More pages per session</p>
                    </div>
                    <div className="rounded-2xl bg-sky-50 px-3 py-3">
                      <p className="text-lg font-bold text-slate-900">7 days</p>
                      <p className="text-slate-500">To build a full library</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-slate-900">
                      Autopilot SEO generates these pages for every important "alternatives" query in your space.
                    </p>
                    <p className="text-xs text-slate-600">
                      Define your core product and competitors once, then let the system roll out consistent, on-brand alternative pages that stay fresh over time.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('account')}
                      className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 hover:bg-slate-800 transition-colors"
                    >
                      Generate your first alternative page
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {isFaqPages && (
          <>
            {/* 1. Introduction to FAQ Pages */}
            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-full mx-auto">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-purple-600 uppercase mb-3">
                    Feature 4 - FAQ Pages
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                    Introduction to FAQ Pages
                  </h2>
                  <p className="text-lg text-slate-700 mb-4">
                    FAQ (Frequently Asked Questions) pages are dedicated hubs for answering the most common questions about your product, service, or niche. Instead of forcing users to dig through multiple pages or contact support, FAQs give them fast, self-serve answers.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    When visitors arrive with questions about pricing, usage, troubleshooting, or policies, a well-structured FAQ page saves time for everyone. Users get clarity in seconds, and your support team spends less time handling repetitive tickets.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    From an SEO standpoint, FAQ pages are powerful because they naturally target long-tail, conversational queries - the exact questions people type into Google or ask via voice search. With proper schema, they can also win rich snippets, expanding your visibility in search results.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Good FAQs do more than answer questions; they build trust. Clear, honest, and helpful responses signal transparency and customer focus while guiding users toward solution pages, product pages, or contact forms.
                  </p>
                </div>

                {/* Visual mock: FAQ layout preview */}
                <div className="relative mt-10">
                  <div className="absolute -inset-4 rounded-3xl bg-linear-to-tr from-purple-500/15 via-sky-400/10 to-emerald-400/15 blur-2xl" />
                  <div className="relative rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.12)] p-5">
                    <div className="flex items-center justify-between mb-3 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-600 text-[11px] font-semibold">?</span>
                        <span className="font-medium text-slate-800">Help center</span>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">24/7 self-serve</span>
                    </div>
                    <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="text-slate-400">Search FAQs</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[11px]">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <p className="font-semibold text-slate-800 mb-1">Getting started</p>
                        <p className="text-slate-500 line-clamp-2">Onboarding, setup, and invitations.</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <p className="font-semibold text-slate-800 mb-1">Billing & plans</p>
                        <p className="text-slate-500 line-clamp-2">Trials, invoices, and upgrades.</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <p className="font-semibold text-slate-800 mb-1">Using Autopilot SEO</p>
                        <p className="text-slate-500 line-clamp-2">Templates, content, and workflows.</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <p className="font-semibold text-slate-800 mb-1">Integrations & data</p>
                        <p className="text-slate-500 line-clamp-2">Connect your analytics and CRM.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Benefits of FAQ Pages */}
            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Benefits of FAQ Pages
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    FAQ pages enhance user experience by giving visitors instant answers without waiting for a reply from support. When people can solve issues themselves, frustration drops and satisfaction rises.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    They also reduce support workload. By preemptively addressing common questions, FAQs free your team to focus on deeper, more complex conversations instead of copy-pasting the same replies.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    On top of that, FAQs naturally contain long-tail, question-based keywords that map closely to real search behavior. With FAQ schema, they can occupy valuable SERP real estate and bring in more organic traffic.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      UX
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Better user experience</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Users quickly find clear, direct answers, which keeps them on your site and more likely to explore further.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      SEO
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">SEO & search visibility</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Natural language questions and answers align with how people search, helping you rank for specific, high-intent queries.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      Trust
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Credibility & conversion support</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Transparent, accurate answers increase trust and can nudge users toward pricing pages, signup flows, or solution content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Structuring an Effective FAQ Page */}
            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Playbook
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                  Structuring an Effective FAQ Page
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-2xl mb-8">
                  The best FAQ pages feel organized and effortless to browse. They group related questions, keep answers tight, and gently guide users toward deeper content and next steps.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      01
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Organize by topic</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Group questions under headings like Pricing, Features, Troubleshooting, Shipping, and Account. This helps users zero in on relevant answers.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      02
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Clear, concise answers</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Avoid long blocks of text. Use short paragraphs and bullets so users can understand the answer at a glance.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      03
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Visual aids & internal links</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Use screenshots, simple diagrams, or short clips when steps are complex. Link to solution pages, product docs, and tutorials for deeper help.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      04
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Search & CTAs</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Add a search bar for large FAQ libraries and always end with a next step: "Contact support," "View pricing," or "Start free trial."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Examples of FAQ Pages */}
            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Examples of FAQ Pages
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8 max-w-3xl">
                  FAQ pages can be tailored for software, e-commerce, or service businesses. Each should lean on organized categories, clear answers, and helpful links.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">SaaS Software FAQs</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      Covers account setup, integrations, pricing, and troubleshooting with step-by-step instructions and tutorial links.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Categories for onboarding, billing, and features</li>
                      <li>- Embedded videos or GIFs for key workflows</li>
                      <li>- Links to docs and solution pages</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">E-commerce FAQs</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      Answers questions about shipping, returns, product care, and payment options while pointing users to the right products.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Sections for shipping, returns, sizing, and payments</li>
                      <li>- Links back to product pages and support forms</li>
                      <li>- Clear policies that build trust and reduce chargebacks</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Service Provider FAQs</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      Explains timelines, pricing packages, contracts, and support expectations with social proof.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- FAQs grouped by process, pricing, and delivery</li>
                      <li>- Links to case studies or testimonials</li>
                      <li>- CTAs to book a call or submit a brief</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Tips for Writing Effective FAQ Pages */}
            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Tips for Writing Effective FAQ Pages
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Great FAQ pages are rooted in real questions and written in a voice that feels human. They are scannable, visual where needed, and always up to date.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Start with real questions.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Pull FAQs from support tickets, sales calls, emails, and social media. Prioritize the questions users genuinely ask.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Use a conversational tone.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Write answers the way you would speak to a customer on chat: clear, friendly, and free of unnecessary jargon.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Make content scannable.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Rely on headings, bullets, and short paragraphs to help users find what they need in seconds.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Add visuals where needed.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Incorporate diagrams, screenshots, or short videos for complex flows, so users can follow steps visually.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Keep content fresh and SEO-friendly.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Update FAQs as products, policies, and features change. Naturally weave in relevant keywords and use FAQ structured data.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Common Mistakes to Avoid */}
            <section className="py-14 bg-amber-50 rounded-2xl px-6 mb-12 border border-amber-100">
              <div className="max-w-3xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase mb-2">
                  Common Pitfalls
                </p>
                <p className="text-slate-700 leading-relaxed mb-4">
                  It's easy for FAQ sections to become cluttered, outdated, or disconnected from what users actually need. Avoid these common issues.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Listing dozens of edge-case or irrelevant questions.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Writing jargon-heavy answers that confuse instead of clarify.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Ignoring user intent or failing to address real pain points.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Skipping links to related docs, solution pages, or contact channels.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Letting content go stale, leading to outdated or inaccurate answers.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Advanced Strategies for FAQ Pages */}
            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Advanced Strategies
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                  Advanced Strategies for FAQ Pages
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-3xl mb-6">
                  Once your baseline FAQ is live, you can turn it into an interactive, data-informed asset that plugs directly into your broader content strategy.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Interactive layouts</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Use expandable accordions, collapsible sections, and search with auto-suggest so users can quickly jump to what they need.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Chatbots and assistants</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Integrate chatbots or AI assistants that use FAQ content as a knowledge base, escalating only complex questions to humans.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Analytics-driven optimization</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Track which questions get the most views and what users search for, then refine wording, ordering, and related links accordingly.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Deep content integration</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Turn high-interest questions into full blog posts, solution pages, or tutorials, and link them back into your FAQ for deeper engagement.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 8. Conclusion */}
            <section className="py-12 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto text-slate-800">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Conclusion</h2>
                <p className="text-slate-700 leading-relaxed">
                  FAQ pages are a core asset for user experience, SEO, and support efficiency. By organizing questions clearly, writing concise and friendly answers, incorporating visuals, and linking to related content, you help users find what they need fast while building trust and credibility. With regular updates and smart integrations, FAQ pages can drive organic traffic, answer objections, and quietly support conversions across your entire site.
                </p>
              </div>
            </section>
          </>
        )}

        {isBestOfListicles && (
          <>
            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-purple-600 uppercase mb-3">
                    Feature 2 - Best-Of Listicles
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                    Introduction to Best-Of Listicles
                  </h2>
                  <p className="text-lg text-slate-700 mb-4">
                    Best-of listicles are one of the most effective and familiar content formats on the internet. They package a curated list of top products, services, or solutions into a simple, skimmable structure that helps readers get value fast.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Instead of forcing users to sift through dense reviews or long-form guides, a best-of listicle lets them scan a numbered list, compare options at a glance, and quickly spot the choice that fits their needs. This format works across almost every industry - technology, travel, fashion, software, health, and more.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    From a marketing and SEO perspective, listicles are powerful because they naturally incorporate descriptive headings, keyword-rich phrases, and structured content. They invite engagement through visuals and clear sections, and they tend to perform well on social media because people love sharing lists.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    The best best-of listicles strike a balance between information and entertainment. They help readers make smart decisions while keeping them engaged, entertained, and confident that the list has been thoughtfully curated, not just thrown together.
                  </p>
                </div>

                {/* Visual mock: listicle layout preview */}
                <div className="relative mt-10">
                  <div className="absolute -inset-4 rounded-3xl bg-linear-to-tr from-purple-500/15 via-indigo-400/12 to-sky-400/15 blur-2xl" />
                  <div className="relative rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.12)] p-5 text-[11px] text-slate-700">
                    <p className="text-[11px] font-semibold text-slate-500 mb-3">Sample best-of layout</p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-[11px] font-semibold text-white">
                          1
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-[13px] font-semibold text-slate-900">Best overall</p>
                            <span className="rounded-full bg-emerald-50 text-emerald-600 px-2 py-0.5 text-[10px]">Editors pick</span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Balanced features, pricing, and ease of use for most teams.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-slate-100">
                          2
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-[13px] font-semibold text-slate-900">Best for small teams</p>
                            <span className="rounded-full bg-sky-50 text-sky-600 px-2 py-0.5 text-[10px]">Budget-friendly</span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Lightweight setup with simple workflows.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-slate-100">
                          3
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-[13px] font-semibold text-slate-900">Best for enterprises</p>
                            <span className="rounded-full bg-amber-50 text-amber-700 px-2 py-0.5 text-[10px]">Scales up</span>
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Robust controls and deep integrations.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Benefits of Best-Of Listicles
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Best-of listicles give readers a concise overview of their top options, helping them move from research to decision much faster. A page like "Top 10 Laptops for Students" can show specs, prices, and pros and cons in a single view.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Structurally, listicles are a dream for SEO. They encourage clear headings, keyword-rich descriptions, and internal links to deeper product or solution pages. Search engines favor scannable, well-organized content, making listicles more likely to rank for high-intent queries.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    They are also naturally shareable. Numbered lists look approachable on social feeds and in newsletters, which increases click-throughs, dwell time, and overall brand visibility.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      01
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Quick decision-making</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Readers see the top options side by side, with core details and verdicts summarized. That reduces friction and helps them choose without analysis paralysis.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      02
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">SEO-friendly structure</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Numbered headings, descriptive subheadings, and internal links help search engines understand the page and reward it with better visibility.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      03
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Authority, trust & repurposing</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Curating a definitive list shows expertise. With ratings, data, or user reviews, your list becomes a trusted reference that can be repurposed into videos, carousels, and email sequences.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Playbook
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                  Structuring an Effective Best-Of Listicle
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-2xl mb-8">
                  A high-performing listicle follows a consistent pattern: a clear promise in the headline, a short setup, and then a numbered sequence where every item earns its place. Use this structure as your default template.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      01
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Headline & introduction</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Use a specific, outcome-driven title like "Top 10 Project Management Tools for 2025." In the intro, set expectations and briefly explain how the list was selected.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      02
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Numbered format</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Clearly number each item (1, 2, 3...) to guide scanning. Pair each entry with a product or service name and a short tagline that captures its position in the list.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      03
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Key features, pros & cons</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        For each item, summarize the core features and unique benefits, then add 2-3 honest pros and cons. This gives readers enough depth to make a confident choice.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      04
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Visuals, tables & CTAs</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Support the list with images, screenshots, or comparison tables, and give each item a clear call-to-action such as "Learn more," "Watch demo," or "Start free trial."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Examples of High-Performing Best-Of Listicles
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8 max-w-3xl">
                  Best-of listicles are versatile and can be adapted to almost any vertical. Here are a few practical scenarios and what each list might include.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Technology Tools</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      "Top 10 Graphic Design Software for Beginners" with features, pricing, pros and cons, and links to tutorials.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Numbered list format with clear criteria</li>
                      <li>- Screenshots or logos for each tool</li>
                      <li>- Tutorial links for deeper learning</li>
                      <li>- CTAs to try or buy each product</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Travel Guides</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      "Best 15 Budget-Friendly Destinations in Europe" listing attractions, estimated costs, and travel tips.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Short intro explaining selection criteria</li>
                      <li>- Per-destination highlights and budget range</li>
                      <li>- Photos or hero images for key spots</li>
                      <li>- Links to in-depth city guides</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">E-commerce & Products</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      "Top 20 Fitness Gadgets to Buy in 2025" highlighting specs, benefits, and customer reviews.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Product tiles with images and specs</li>
                      <li>- Pros, cons, and who each gadget is for</li>
                      <li>- Star ratings or review excerpts</li>
                      <li>- Add-to-cart or product page CTAs</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Service Providers</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      "Best 10 Digital Marketing Agencies for Startups" outlining services, past clients, and pricing ranges.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Clear list of selection factors (niche, results, budget)</li>
                      <li>- Mini case-study highlights or logos</li>
                      <li>- Contact or discovery call CTAs</li>
                      <li>- Links to your own solution or comparison pages</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Tips for Writing Engaging Best-Of Listicles
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Strong listicles feel effortless to read but are carefully structured behind the scenes. Use these tips to keep readers scrolling, sharing, and converting.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Use scannable formatting.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Combine headings, subheadings, bullets, and short paragraphs so readers can jump straight to the items that matter most to them.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Be honest and transparent.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Include both pros and cons for each item. Readers quickly sense when a list is biased; transparency builds long-term trust and loyalty.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Include multimedia and comparison aids.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Images, charts, and comparison tables make complex choices feel simple. Visual structure keeps users engaged and reduces cognitive load.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Curate thoughtfully.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Only include products or services that are genuinely strong fits for your audience. A shorter, higher-quality list usually outperforms a bloated one.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Update regularly.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Refresh your listicles as new tools launch, prices change, or products get discontinued. Freshness keeps both readers and search engines happy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-14 bg-amber-50 rounded-2xl px-6 mb-12 border border-amber-100">
              <div className="max-w-3xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase mb-2">
                  Common Pitfalls
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  Mistakes to Avoid with Best-Of Listicles
                </h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Many listicles underperform not because the topic is wrong, but because the execution is shallow or misaligned with reader intent. Avoid these traps.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Creating lists without solid research or clear criteria.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Publishing walls of text with no images, charts, or visual structure.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Ignoring the real questions and intents your audience has.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Overcrowding the page with too many options and no guidance.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Forgetting to include CTAs or internal links that drive next steps.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Advanced Strategies
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                  Advanced Strategies for Best-Of Listicles
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-3xl mb-6">
                  Once you have the basics in place, you can turn standard listicles into high-converting, data-driven assets that evolve with your audience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Make lists interactive</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Add polls, rating widgets, or filters (e.g., by budget or use case) so readers can personalize the list. Interactivity increases time on page and gives you valuable preference data.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Layer in real user reviews</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Integrate user-generated reviews, testimonials, or star ratings to provide social proof. This makes your rankings feel earned, not arbitrary.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Optimize for voice search</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Use natural language headings that mirror spoken queries, such as "What is the best CRM for freelancers?" This helps capture voice and conversational search traffic.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Connect to deeper journeys</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Use internal links to alternative pages, solution pages, and comparison content. Track which items get the most clicks and refine your lists based on analytics.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-12 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto text-slate-800">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Conclusion</h2>
                <p className="text-slate-700 leading-relaxed">
                  Best-of listicles combine user value with SEO performance. When they are clearly structured, visually engaging, and regularly updated, they help readers make fast, informed decisions while positioning your brand as a trusted curator. With the right mix of headings, descriptions, visuals, and CTAs, a single listicle can drive sustained traffic, shares, and conversions over time.
                </p>
              </div>
            </section>
          </>
        )}

        {isSolutionPages && (
          <>
            {/* 1. Introduction to Solution Pages */}
            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-purple-600 uppercase mb-3">
                    Feature 3 - Solution Pages
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                    Introduction to Solution Pages
                  </h2>
                  <p className="text-lg text-slate-700 mb-4">
                    Solution pages are dedicated pages built around a specific problem or challenge your audience is facing. Instead of talking generically about your product, they show how it solves a real-world pain point.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Visitors rarely arrive on your site thinking "I need feature X"  they arrive thinking "I need to fix this." A solution page bridges that gap by speaking the language of the problem first, then mapping it clearly to what your product or service does.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    For example, someone searching for "how to automate email marketing" wants guidance and practical steps. A strong solution page for your email automation tool would explain the problem, outline the risks of staying manual, present your product as the solution, and invite the user to try a demo or free trial.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Done well, solution pages have high conversion potential, rank for problem-focused keywords, and build trust by demonstrating that you truly understand the user's situation.
                  </p>
                </div>

                {/* Visual mock: problem-to-solution journey */}
                <div className="relative mt-10">
                  <div className="absolute -inset-4 rounded-3xl bg-linear-to-tr from-rose-500/15 via-amber-400/12 to-emerald-400/15 blur-2xl" />
                  <div className="relative rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.12)] p-5 text-[11px] text-slate-700 space-y-4">
                    <p className="text-[11px] font-semibold text-slate-500">Problem  a solution funnel</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600 text-[11px] font-semibold">1</span>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-900 mb-0.5">Pain point defined</p>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Manual processes, missed opportunities, or bottlenecks.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-700 text-[11px] font-semibold">2</span>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-900 mb-0.5">Impact made visible</p>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Lost revenue, slow workflows, and frustrated teams.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold">3</span>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-900 mb-0.5">Solution introduced</p>
                          <p className="text-[11px] text-slate-600 line-clamp-2">Your product mapped cleanly to each part of the problem.</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 rounded-2xl border border-emerald-500/30 bg-emerald-50 px-3 py-2 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-emerald-800">Call-to-action</span>
                      <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[10px]">Start free trial</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Benefits of Solution Pages */}
            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    Benefits of Solution Pages
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Solution pages are built for targeted problem-solving. By clearly naming the pain point and walking through how your offer solves it, you attract visitors who are already motivated to act.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    Because these visitors have a clear need, solution pages tend to convert at higher rates. Well-placed calls-to-action, product tours, and case studies help them take the next step with confidence.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Focusing on problem-specific, long-tail keywords also improves your SEO. Queries like "best software for small business project management" or "how to reduce cart abandonment" are perfect targets for solution pages.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      01
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Targeted problem-solving</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Each page is anchored on one clear problem, making it easier for qualified leads to recognize themselves and see why your solution fits.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      02
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Higher conversion rates</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Visitors arrive with intent. With clear CTAs, demos, and proof, solution pages guide them smoothly from problem awareness to taking action.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
                      03
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">Authority, trust & funnel support</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        By showing real outcomes, metrics, and testimonials, these pages position you as a trusted expert and support every stage of the sales funnel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Structuring an Effective Solution Page */}
            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Playbook
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                  Structuring an Effective Solution Page
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-2xl mb-8">
                  A strong solution page mirrors the user e2 80 99s thought process: recognize the problem, feel understood, see a credible solution, then take a clear next step.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      01
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Headline and problem statement</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Lead with a clear, benefit-focused headline like "How to Streamline Your Team e2 80 99s Project Management in 2025" that names the problem and points to a better state.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      02
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Empathetic introduction</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Explain who is affected and why the problem matters. Reflect the user e2 80 99s frustrations so they feel seen and understood.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      03
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Present the solution clearly</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Introduce your product or service as the answer. Focus on features only in the context of how they remove friction, save time, cut costs, or improve results.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5 flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-purple-500 text-white text-sm font-semibold flex items-center justify-center">
                      04
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold mb-1">Visuals, proof and CTAs</h3>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        Use screenshots, flowcharts, short demo videos, and real case studies with metrics. Close with clear CTAs: "Request a demo," "Start free trial," or "Talk to sales."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Examples of Solution Pages */}
            <section className="py-16 bg-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Examples of Solution Pages
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8 max-w-3xl">
                  Solution pages can be shaped around software, services, or operational challenges. Each should clearly name the problem, explain how your approach works, and end with a strong next step.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Software Solutions</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      A project management platform solving missed deadlines and team miscommunication.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Clear problem statement (missed deadlines, chaos)</li>
                      <li>- How workflows, dashboards, and alerts resolve it</li>
                      <li>- Metrics such as projects shipped on time</li>
                      <li>- CTA to start a free trial or book a demo</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">E-commerce Solutions</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      A shipping or inventory tool that reduces delivery delays and stockouts for online stores.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Problem: delayed orders and unhappy customers</li>
                      <li>- Automated label printing, tracking and alerts</li>
                      <li>- Metrics like reduced delivery times or fewer support tickets</li>
                      <li>- CTA to connect a store and test the workflow</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">Service Solutions</h3>
                    <p className="text-sm text-slate-600 mb-3">
                      A marketing agency solving lead generation or brand awareness challenges.
                    </p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>- Problem: inconsistent pipeline or low visibility</li>
                      <li>- Outline of campaigns, channels and process</li>
                      <li>- Case studies with leads generated or ROI</li>
                      <li>- CTA to schedule a strategy call</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Tips for Writing Effective Solution Pages */}
            <section className="py-16 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Tips for Writing Effective Solution Pages
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Effective solution pages feel like a helpful guide, not a sales brochure. They start where the user is and gently lead them toward your product.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Understand your audience deeply.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Talk to customers, review support tickets, and mine reviews to understand real pain points, language, and desired outcomes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Use clear, conversational language.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Avoid heavy jargon. Write as if you were explaining the solution to a colleague over a call.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Incorporate visuals and proof.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Use diagrams, screenshots, short videos, and hard numbers from case studies or testimonials to back up your claims.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Make the next step obvious.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Use strong, visually distinct CTAs and supporting links so users always know how to move forward.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Optimize for search.</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Target long-tail, problem-specific keywords in your headings and meta descriptions so solution pages capture high-intent traffic.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Common Mistakes to Avoid */}
            <section className="py-14 bg-amber-50 rounded-2xl px-6 mb-12 border border-amber-100">
              <div className="max-w-3xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase mb-2">
                  Common Pitfalls
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  Mistakes to Avoid with Solution Pages
                </h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Many solution pages underperform because they prioritize product features over the user's journey. Avoid these common traps.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Talking only about the product and not enough about the problem.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Ignoring the user journey from awareness to decision.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Overloading pages with jargon-heavy, technical explanations.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Skipping visuals, examples, or proof that make the solution feel real.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 text-amber-600">&times;</span>
                    <p className="text-sm text-slate-800">Failing to provide clear CTAs or internal links to keep users moving.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Advanced Strategies for Solution Pages */}
            <section className="py-16 bg-slate-950 text-slate-50 rounded-2xl px-6 mb-12">
              <div className="max-w-5xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-300 uppercase mb-3">
                  Advanced Strategies
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                  Advanced Strategies for Solution Pages
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-3xl mb-6">
                  Once your core solution pages are live, you can level them up with interactivity, personalization, and data-driven optimization.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Interactive demos and walkthroughs</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Embed interactive product tours or guided demos directly on the page so users can see the solution in action without booking a call first.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Built-in FAQs</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Add an FAQ section to handle common objections and practical questions (pricing, integrations, data, onboarding) without leaving the page.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Industry-specific personalization</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Tailor examples, language, and visuals for key verticals so visitors instantly recognize themselves in the stories you tell.
                    </p>
                  </div>
                  <div className="bg-slate-900/70 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold mb-2">Analytics-driven optimization</h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      Track scroll depth, click patterns, and CTA performance. Use this data to refine copy, reorder sections, and add new proof or examples over time.
                    </p>
                </div>
              </div>
              </div>
            </section>

            {/* 8. Conclusion */}
            <section className="py-12 bg-white rounded-2xl px-6 mb-12 border border-slate-100">
              <div className="max-w-3xl mx-auto text-slate-800">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Conclusion</h2>
                <p className="text-slate-700 leading-relaxed">
                  Solution pages connect user problems to clear, actionable answers. By identifying pain points, presenting your solution with visuals and proof, and guiding visitors with strong CTAs, these pages can drive engagement, build trust, and increase conversions. Structured well, solution pages attract high-intent visitors, improve SEO, and position your brand as the go-to expert in your niche.
                </p>
              </div>
            </section>
          </>
        )}
        </div>
      </div>
    </PageShell>
  );
}
export default FeatureDetailPage;
