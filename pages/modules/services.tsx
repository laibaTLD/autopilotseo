import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ServicesPage: React.FC<PageProps> = ({ navigateTo }) => {
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Services',
    description: 'Explore Autopilot SEO modules: Alternative, Best‑Of, FAQ, Solution, and Testimonials pages.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Alternative Pages' },
        { '@type': 'ListItem', position: 2, name: 'Best‑Of Listicles' },
        { '@type': 'ListItem', position: 3, name: 'FAQ Pages' },
        { '@type': 'ListItem', position: 4, name: 'Solution Pages' },
        { '@type': 'ListItem', position: 5, name: 'Testimonials Pages' }
      ]
    }
  };

  const services = [
    {
      id: 'services/alternative-pages',
      title: 'Alternative Pages',
      description: 'Capture users searching for competitors and convert with better positioning.',
      img: 'https://image.pollinations.ai/prompt/abstract%20illustration%20of%20two%20software%20dashboards%20being%20compared%20with%20switch%20arrow%20between%20them%2C%20green%20and%20purple%20theme?width=1200&height=800&nologo=true',
      accent: 'from-purple-500 to-fuchsia-500',
      icon: (
        <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 17h12m0 0l-4-4m4 4l-4 4" />
        </svg>
      ),
    },
    {
      id: 'services/best-of-pages',
      title: 'Best‑Of Listicles',
      description: 'Rank for high‑intent “Best X for Y” queries across segments.',
      img: 'https://image.pollinations.ai/prompt/abstract%203d%20illustration%20of%20ranked%20cards%20and%20trophy%20showing%20top%2010%20list%2C%20blue%20and%20indigo%20theme?width=1200&height=800&nologo=true',
      accent: 'from-blue-500 to-indigo-500',
      icon: (
        <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14M5 11h10M5 17h6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 17l2 2 3-4" />
        </svg>
      ),
    },
    {
      id: 'services/faq-pages',
      title: 'FAQ Pages',
      description: 'Win featured snippets and voice search with structured Q&A.',
      img: 'https://image.pollinations.ai/prompt/minimal%20abstract%20illustration%20of%20chat%20bubbles%20and%20question%20marks%20over%20browser%20window%2C%20teal%20and%20green%20theme?width=1200&height=800&nologo=true',
      accent: 'from-emerald-400 to-teal-500',
      icon: (
        <svg className="w-8 h-8 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h2a2 2 0 100-4H9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 17h.01" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
        </svg>
      ),
    },
    {
      id: 'services/solution-pages',
      title: 'Solution Pages',
      description: 'Map features to problems customers are actively trying to solve.',
      img: 'https://image.pollinations.ai/prompt/abstract%20illustration%20of%20person%20mapping%20problems%20to%20solutions%20on%20board%2C%20orange%20and%20amber%20theme?width=1200&height=800&nologo=true',
      accent: 'from-orange-400 to-amber-500',
      icon: (
        <svg className="w-8 h-8 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5h10M11 10h7M11 15h4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 7l2-2m0 0l2 2m-2-2v12" />
        </svg>
      ),
    },
    {
      id: 'services/testimonials-pages',
      title: 'Testimonials Pages',
      description: 'Show social proof at scale with categorized quotes and ratings.',
      img: 'https://image.pollinations.ai/prompt/abstract%20illustration%20of%20wall%20of%20customer%20reviews%20and%20star%20ratings%2C%20cyan%20and%20blue%20theme?width=1200&height=800&nologo=true',
      accent: 'from-sky-500 to-cyan-500',
      icon: (
        <svg className="w-8 h-8 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h4v4H7zM13 8h4v4h-4zM7 14h4v4H7z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 18l2 2 3-4" />
        </svg>
      ),
    },
  ];

  return (
    <PageShell
      title="Services"
      subtitle="AI modules for programmatic SEO."
      seoTitle="Autopilot SEO Services"
      seoDescription="Alternative, Best‑Of, FAQ, Solution, and Testimonials modules to capture high‑intent traffic."
      schema={servicesSchema}
    >
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-blue-600 font-bold uppercase tracking-wide text-xs mb-2">Page Types</h2>
            <h3 className="text-3xl font-bold text-slate-900">Service Pages We Generate</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => navigateTo(s.id)}
                className="group flex flex-col bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden text-left transition-all duration-200 hover:-translate-y-1.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <div className="h-32 w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-7 pt-7 pb-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm">
                        {s.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-900 leading-tight">
                          {s.title}
                        </h4>
                        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                          Conversion service
                        </p>
                      </div>
                    </div>
                    <div className={`hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-tr ${s.accent} text-white text-xs shadow-lg`}>→</div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {s.description}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-sm font-semibold text-purple-600">
                    <span className="group-hover:text-purple-700">View details</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-50 text-[11px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      →
                    </span>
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
  id: 'services',
  route: 'services',
  title: 'Services',
  render: (props) => <ServicesPage {...props} />,
};

export default module;
