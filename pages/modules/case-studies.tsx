import React, { useEffect, useState } from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';
import { supabase } from '../../services/supabaseClient';
const defaultItems = [
  {
    title: 'E‑commerce Traffic Boost',
    slug: 'case-studies/ecommerce-traffic-boost',
    excerpt: 'How a mid‑market brand achieved +150% organic sessions with programmatic pages.',
    image: 'https://accommodationworld.in/wp-content/uploads/2024/02/68ad95f2-3bb6-4f93-9d46-458028c76dc6.jpg'
  },
  {
    title: 'SaaS Lead Generation',
    slug: 'case-studies/saas-lead-generation',
    excerpt: '500+ qualified leads per month from organic by aligning intent to features.',
    image: 'https://seousluga.ru/files/images/analiz-voronki-konversii.png'
  },
  {
    title: 'Publisher Scale‑Up',
    slug: 'case-studies/publisher-scale-up',
    excerpt: '10x topic coverage with structured templates and internal linking.',
    image: 'https://img.freepik.com/premium-photo/artificial-intelligence-neural-networks-background_1106493-34240.jpg'
  }
];
const CaseStudiesPage: React.FC<PageProps> = ({ navigateTo }) => {
  const [items, setItems] = useState(defaultItems);
  useEffect(() => {
    const loadCaseStudies = async () => {
      try {
        if (!supabase) return;
        const { data, error } = await supabase.from('blogs').select('title, slug, excerpt, image').limit(50);
        if (error || !data) return;
        const cs = data.filter((d: any) => {
          const t = (d.title || '').toLowerCase();
          return t.startsWith('case study');
        }).map((d: any) => ({
          title: d.title,
          slug: d.slug,
          excerpt: d.excerpt,
          image: d.image
        }));
        if (cs.length) setItems(cs);
      } catch {}
    };
    loadCaseStudies();
  }, []);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Case Studies',
    description: 'Detailed case studies on programmatic SEO outcomes.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title })),
    },
  };

  return (
    <PageShell
      title="Our Success Stories"
      subtitle="Explore how Autopilot SEO has helped businesses like yours achieve remarkable growth."
      seoTitle="Autopilot SEO Case Studies"
      seoDescription="Project overviews, challenges, solutions, results, and testimonials."
      schema={schema}
    >
      <section className="py-24 bg-slate-800 text-slate-50" aria-labelledby="portfolio-heading">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-purple-300 mb-3">
              Case Studies
            </p>
            <h2 id="portfolio-heading" className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Our Success Stories
            </h2>
            <p className="text-base md:text-lg text-slate-400">
              Explore how Autopilot SEO has helped businesses like yours achieve remarkable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {items.map((cs, i) => {
              const isPrimary = i === 0;
              const cardClass = isPrimary
                ? 'relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.9)] hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,1)] transition-all duration-200'
                : 'relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 text-slate-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200';
              const bulletTextClass = isPrimary ? 'text-slate-300' : 'text-slate-700';

              return (
                <article key={i} className={cardClass}>
                  <div>
                    <div className="h-full w-full bg-slate-900/80">
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <div className="relative flex-1 px-6 pb-7 pt-5">
                    <header className="mb-3 pr-6">
                      <h3 className="text-lg font-semibold leading-snug mb-2 text-slate-50">{cs.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {cs.excerpt}
                      </p>
                    </header>
                    <ul className={`mt-4 space-y-1.5 text-xs sm:text-sm ${bulletTextClass}`}>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-purple-400/80" />
                        <span>Challenge breakdown</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                        <span>Strategy & execution</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                        <span>Results & key metrics</span>
                      </li>
                    </ul>
                    <button
                      onClick={() => navigateTo(cs.slug)}
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white"
                      aria-label="Read case study"
                    >
                      <span>Read case study</span>
                      <span>↗</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
const module: PageModule = {
  id: 'case-studies',
  route: 'case-studies',
  title: 'Case Studies',
  render: (props) => <CaseStudiesPage {...props} />,
};
export default module;
