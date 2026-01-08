import React, { useState } from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';            

const FEATURES_DATA = {
  generation: [
    {
      title: 'Alternative Pages',
      desc: 'Auto-generate "Best X Alternatives" pages that capture high-intent traffic from your competitors.',
    },
    {
      title: 'Best-Of Listicles',
      desc: 'Create authoritative "Top 10 Tools for X" lists that position your product as the category leader.',
    },
    {
      title: 'Solution Pages',
      desc: 'Target specific user pain points with "How to Solve X" pages that pitch your product as the fix.',
    },
    {
      title: 'FAQ Pages',
      desc: 'Win "People Also Ask" snippets with dedicated FAQ pages answering common industry questions.',
    },
  ],
  intelligence: [
    {
      title: 'Review Mining',
      desc: 'Analyze thousands of G2 and Capterra reviews to find your competitors\' weaknesses.',
    },
    {
      title: 'Competitor Analysis',
      desc: 'Real-time tracking of competitor sitemaps, pricing changes, and keyword movements.',
    },
    {
      title: 'SERP Analyzer',
      desc: 'Reverse engineer top-ranking pages to understand the exact structure needed to win.',
    },
  ],
  infrastructure: [
    {
      title: 'SEO Architect',
      desc: 'Automatically design a perfect site structure with topic clusters and internal linking.',
    },
    {
      title: 'Schema Generator',
      desc: 'One-click JSON-LD schema implementation for FAQ, Review, and Article types.',
    },
    {
      title: 'Analytics Integration',
      desc: 'Built-in tracking for conversions, bounce rates, and keyword rankings.',
    },
  ]
};

const FeaturesPage: React.FC<PageProps> = ({ navigateTo }) => {
  const [activeTab, setActiveTab] = useState<'generation' | 'intelligence' | 'infrastructure'>('generation');
  const featuresSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Features Overview',
    description: 'Overview of Autopilot SEO features for content generation, market intelligence, and SEO infrastructure.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: FEATURES_DATA[activeTab].map((f, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: f.title,
        description: f.desc
      }))
    }
  };

  return (
    <PageShell title="Features Overview" subtitle="Everything you need to dominate search results, all in one platform." seoTitle="Autopilot SEO Features" seoDescription="Explore Autopilot SEO features for programmatic content generation, competitor intelligence, and SEO infrastructure." schema={featuresSchema}>
      
      {/* 1. Feature Categories Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="flex space-x-8 overflow-x-auto no-scrollbar">
            {[
              { id: 'generation', label: 'Content Generation' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'border-purple-600 text-purple-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Feature Grid */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {FEATURES_DATA[activeTab].map((feature, idx) => {
              const slug = feature.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

              // Determine a stable shape index per feature (for generation tab) so all 4 cards use one graphic each
              const baseIndex =
                activeTab === 'generation'
                  ? feature.title === 'Alternative Pages'
                    ? 0
                    : feature.title === 'Best-Of Listicles'
                    ? 1
                    : feature.title === 'Solution Pages'
                    ? 2
                    : feature.title === 'FAQ Pages'
                    ? 3
                    : idx
                  : idx;

              const shapeIndex = baseIndex % 4;

              // Light card base with subtle theme accent by index
              const cardGradients: string[] = [
                // 0: amber/orange (matches CTA orange/amber)
                'bg-linear-to-tr from-white via-amber-50 to-amber-100',
                // 1: purple/pink (matches CTA purple/fuchsia)
                'bg-linear-to-tr from-white via-fuchsia-50 to-purple-100',
                // 2: teal/emerald (matches green accent)
                'bg-linear-to-tr from-white via-emerald-50 to-teal-100',
                // 3: slate/indigo (neutral cool variant)
                'bg-linear-to-tr from-white via-slate-50 to-indigo-100',
              ];

              const activeGradient = cardGradients[shapeIndex];

              return (
                <article
                  key={idx}
                  className={`relative overflow-hidden rounded-3xl border border-slate-100 shadow-[0_18px_45px_rgba(15,23,42,0.08)] ${activeGradient} p-px group transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(15,23,42,0.12)]`}
                >
                  <div className="relative h-full rounded-3xl bg-white px-6 py-6 sm:px-8 sm:py-7">
                    {/* Content */}
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 h-full">
                      {/* Left: title + text */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-semibold text-slate-900">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-md">
                          {feature.desc}
                        </p>
                      </div>

                      {/* Right: geometric brand graphic only (no circular icon) */}
                      <div className="hidden sm:flex flex-col items-end justify-center self-stretch min-h-[96px]">
                        {/* Geometric mock matching provided graphic icons (rotated rounded-square + pill in different theme colors) */}
                        <div className="relative w-24 h-20 mt-1">
                          {shapeIndex === 0 && (
                            <>
                              {/* Amber variant */}
                              <div className="absolute inset-2 origin-center rotate-12 rounded-3xl bg-amber-400 shadow-lg" />
                              <div className="absolute inset-5 origin-center rotate-12 rounded-3xl bg-amber-300" />
                              <div className="absolute inset-x-7 inset-y-6 rounded-[999px] bg-white shadow-md" />
                            </>
                          )}

                          {shapeIndex === 1 && (
                            <>
                              {/* Emerald variant */}
                              <div className="absolute inset-2 origin-center rotate-12 rounded-3xl bg-emerald-400 shadow-lg" />
                              <div className="absolute inset-5 origin-center rotate-12 rounded-3xl bg-emerald-300" />
                              <div className="absolute inset-x-7 inset-y-6 rounded-[999px] bg-white shadow-md" />
                            </>
                          )}

                          {shapeIndex === 2 && (
                            <>
                              {/* Fuchsia / pink variant */}
                              <div className="absolute inset-2 origin-center rotate-12 rounded-3xl bg-fuchsia-400 shadow-lg" />
                              <div className="absolute inset-5 origin-center rotate-12 rounded-3xl bg-fuchsia-300" />
                              <div className="absolute inset-x-7 inset-y-6 rounded-[999px] bg-white shadow-md" />
                            </>
                          )}

                          {shapeIndex === 3 && (
                            <>
                              {/* Slate / blue-grey variant */}
                              <div className="absolute inset-2 origin-center rotate-12 rounded-3xl bg-slate-300 shadow-lg" />
                              <div className="absolute inset-5 origin-center rotate-12 rounded-3xl bg-slate-200" />
                              <div className="absolute inset-x-7 inset-y-6 rounded-[999px] bg-white shadow-md" />
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="">
                      <button
                        type="button"
                        onClick={() => navigateTo(`features/${slug}`)}
                        className="inline-flex items-center text-[13px] font-semibold text-slate-900 group-hover:text-slate-950"
                      >
                        <span className="underline decoration-slate-400/70 decoration-1 underline-offset-[3px] group-hover:decoration-slate-900">
                          Learn more
                        </span>
                        <svg
                          className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Comparison Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Autopilot vs. The Old Way</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Stop spending months on manual research and writing. Switch to the modern stack.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 pl-4 text-slate-500 font-medium w-1/3">Feature</th>
                  <th className="py-4 text-slate-900 font-bold text-lg w-1/3">Autopilot SEO</th>
                  <th className="py-4 text-slate-400 font-medium w-1/3">Manual / Agencies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { feature: 'Time to Publish 100 Pages', us: '20 Minutes', them: '3-4 Months' },
                  { feature: 'Cost Per Page', us: '$0.15 (Tokens)', them: '$150 - $300' },
                  { feature: 'Research Depth', us: '10,000+ Reviews Analyzed', them: 'Google Search Results' },
                  { feature: 'Update Frequency', us: 'Instant Refresh', them: 'Never Updated' },
                  { feature: 'Technical SEO', us: 'Perfect Schema & Vitals', them: 'Hit or Miss' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="py-6 pl-4 font-medium text-slate-700">{row.feature}</td>
                    <td className="py-6 text-purple-600 font-bold flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {row.us}
                    </td>
                    <td className="py-6 text-slate-400 decoration-slate-300">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4. Interactive Demo / CTA */}
      <section className="py-24 bg-slate-950 relative overflow-hidden" aria-label="Features call to action">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-0 w-96 h-96 bg-purple-600/40 blur-3xl rounded-full motion-safe:animate-pulse" />
          <div className="absolute right-0 bottom-0 w-[420px] h-[420px] bg-orange-500/30 blur-3xl rounded-full motion-safe:animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-12">
          <div className="relative rounded-[32px] bg-linear-to-r from-purple-500 via-fuchsia-500 to-orange-400 p-px shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
            <div className="relative overflow-hidden rounded-[30px] bg-slate-950/90 px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row items-start md:items-center gap-8">
              {/* Sparkle texture */}
              <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_55%),radial-gradient(circle_at_bottom,rgba(129,140,248,0.24),transparent_60%)]" />

              {/* Left copy (keep existing text) */}
              <div className="relative flex-1 text-left">
                <p className="text-xs font-semibold tracking-[0.22em] text-purple-200 uppercase mb-3">Features Overview</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-4">
                  Ready to scale your organic traffic?
                </h2>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  Join 10,000+ companies using Autopilot SEO to dominate their niche.
                </p>
              </div>

              {/* Right actions (preserve behavior) */}
              <div className="relative w-full md:w-auto shrink-0">
                <div className="flex flex-col gap-3 md:items-end">
                  <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                    <button
                      onClick={() => navigateTo('pricing')}
                      className="inline-flex justify-center items-center px-7 py-3.5 rounded-full bg-linear-to-r from-orange-400 via-amber-400 to-pink-500 text-slate-950 font-semibold text-sm shadow-[0_12px_40px_rgba(248,250,252,0.35)] hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(248,250,252,0.45)] transition-all motion-safe:animate-pulse"
                    >
                      Start Free Trial
                    </button>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="inline-flex justify-center items-center px-7 py-3.5 rounded-full border border-white/15 bg-white/5 text-slate-50 text-sm font-semibold hover:bg-white/10 transition-colors"
                    >
                      Schedule Demo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </PageShell>
  );
};

const module: PageModule = {
  id: 'features',
  route: 'features',
  title: 'Features',
  render: (props) => <FeaturesPage {...props} />,
};

export default module;
