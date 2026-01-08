import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ToolsPage: React.FC<PageProps> = ({ navigateTo }) => {
  const toolsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Free SEO Tools by Autopilot SEO',
    description: 'Access free AI-powered SEO tools including SERP snippet optimizer, FAQ schema generator, internal link finder, alternative page outline generator, and readability analyzer.',
  };

  const tools = [
    {
      title: 'Free AI SERP Snippet Optimizer',
      description: 'Instantly improve your title and meta description to boost click-through rates in search results.',
      slug: 'tools/serp-snippet-optimizer',
      gradient: 'from-purple-500 via-fuchsia-500 to-orange-400',
      icon: (
        <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 18l2 2 3-4" />
        </svg>
      ),
    },
    {
      title: 'One-Click FAQ & How-To Schema Generator',
      description: 'Generate valid FAQ and How-To schema markup to win rich results without touching code.',
      slug: 'tools/faq-schema-generator',
      gradient: 'from-emerald-400 via-teal-500 to-sky-500',
      icon: (
        <svg className="w-8 h-8 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v4m0 4h.01" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a2 2 0 012 2v9a2 2 0 01-2 2h-5l-4 3v-3H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
        </svg>
      ),
    },
    {
      title: 'AI Internal Link Finder',
      description: 'Discover smart internal link opportunities across your content to strengthen topical authority.',
      slug: 'tools/internal-link-finder',
      gradient: 'from-blue-500 via-indigo-500 to-purple-500',
      icon: (
        <svg className="w-8 h-8 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 9h4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7a4 4 0 010-6h2a4 4 0 010 8H9m6 8a4 4 0 010 6h-2a4 4 0 010-8h2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h4" />
        </svg>
      ),
    },
    {
      title: "'Alternative To' Page Outline Generator",
      description: 'Create high-converting comparison and alternative pages with structured outlines.',
      slug: 'tools/alternative-outline-generator',
      gradient: 'from-orange-400 via-amber-500 to-rose-500',
      icon: (
        <svg className="w-8 h-8 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 6h7M5 10h7M5 14h4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5l-2 3 2 3h-5z" />
        </svg>
      ),
    },
    {
      title: 'Free Readability & Tone Analyzer',
      description: 'Analyze and refine your content readability, tone, and clarity for both users and search engines.',
      slug: 'tools/readability-tone-analyzer',
      gradient: 'from-sky-500 via-cyan-500 to-emerald-500',
      icon: (
        <svg className="w-8 h-8 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h4l2 4 2-8 2 4h4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 19h14" />
        </svg>
      ),
    },
  ];

  return (
    <PageShell
      title="Free SEO Tools"
      subtitle="AI-powered helpers for better titles, schema, internal links, outlines, and readability."
      seoTitle="Free SEO Tools | Autopilot SEO"
      seoDescription="Use free AI SEO tools from Autopilot SEO: SERP snippet optimizer, FAQ & How-To schema generator, internal link finder, alternative page outline generator, and readability & tone analyzer."
      schema={toolsSchema}
    >
      <div className="py-24 bg-linear-to-b from-slate-50 via-white to-slate-50/60">
        <div className="max-w-5xl mx-auto px-4 lg:px-12">
          <div className="mb-8 text-sm font-medium text-slate-500 uppercase tracking-[0.2em]">Featured Free Tools</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {tools.map((tool) => (
              <button
                key={tool.slug}
                onClick={() => navigateTo(tool.slug)}
                className="relative text-left group rounded-3xl bg-white shadow-sm overflow-hidden transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                {/* Top section: icon + title */}
                <div className="px-6 pt-6 pb-4 flex flex-col items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 border border-slate-200 shadow-sm">
                    {tool.icon}
                  </div>
                  <h3 className="text-base lg:text-lg font-semibold text-slate-900 text-center leading-snug">
                    {tool.title}
                  </h3>
                </div>

                {/* Wavy gradient bottom section */}
                <div className="relative">
                  <div className={`relative px-6 pt-6 pb-5 bg-linear-to-tr ${tool.gradient} text-white`}
                  >
                    {/* Wave overlay: extend further up so gradient never shows in card corners */}
                    <div className="absolute -top-4 left-0 right-0 h-10 bg-white rounded-t-[2rem]" />
                    <div className="relative z-10">
                      <p className="text-xs sm:text-sm leading-relaxed mb-4 opacity-90 text-center">
                        {tool.description}
                      </p>
                      <div className="flex items-center justify-center gap-2 text-sm font-semibold">
                        <span>Open tool</span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 border border-white/40 text-xs group-hover:bg-white group-hover:text-purple-600 transition-colors">
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: 'tools',
  route: 'tools',
  title: 'Tools',
  render: (props) => <ToolsPage {...props} />,
};

export default module;
