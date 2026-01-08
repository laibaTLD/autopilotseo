import React, { useState } from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const FAQsPage: React.FC<PageProps> = () => {
  const faqs = [
    {
      q: 'Why are FAQ pages important for SEO?',
      a: 'They increase visibility for featured snippets and voice search.',
    },
    {
      q: 'Can I generate pages automatically?',
      a: 'Yes, use the Autopilot modules to create pages at scale.',
    },
    {
      q: 'Do you support custom templates?',
      a: 'You can customize layouts using Tailwind classes and components.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const activeFaq = faqs[activeIndex];

  return (
    <PageShell
      title="Frequently Asked Questions"
      subtitle="Answers to the questions people ask us most. To understand more, contact us."
      seoTitle="Autopilot SEO FAQs"
      seoDescription="Find answers about programmatic SEO, templates, automation, and more."
      schema={faqSchema}
    >
      <div className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">FAQ</p>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Get quick answers to your questions.</h1>
            <p className="text-slate-500 text-sm md:text-base">To understand more, contact us.</p>
          </div>

          <div className="relative max-w-4xl mx-auto bg-white rounded-[2rem] shadow-[0_22px_70px_rgba(15,23,42,0.15)] border border-slate-100 px-4 py-8 sm:px-8 sm:py-10">
            <div className="absolute inset-x-10 -top-3 h-6 rounded-full bg-slate-100 border border-slate-200/80" />

            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-semibold">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-slate-900 text-xs font-bold">
                    Q
                  </span>
                  Popular question
                </div>

                <div className="mt-2 rounded-3xl bg-slate-900 text-slate-50 px-6 py-6 md:px-7 md:py-7 shadow-lg">
                  <h2 className="text-base md:text-lg font-semibold mb-3">{activeFaq.q}</h2>
                  <p className="text-sm md:text-base text-slate-200 leading-relaxed">{activeFaq.a}</p>
                </div>
              </div>

              <div className="space-y-3">
                {faqs.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`w-full flex items-center justify-between gap-4 rounded-full px-5 py-3 text-left text-sm font-medium transition-all border ${
                        isActive
                          ? 'bg-slate-900 text-slate-50 border-slate-900 shadow-md'
                          : 'bg-slate-800 text-slate-100 border-slate-900/40 hover:bg-slate-900'
                      }`}
                    >
                      <span className="truncate">{item.q}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold ${
                          isActive
                            ? 'border-amber-400 bg-amber-400 text-slate-900'
                            : 'border-slate-500 bg-slate-700 text-slate-100'
                        }`}
                      >
                        +
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#faqs-all"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50"
              >
                Read all FAQ
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-amber-400 bg-amber-400 px-6 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-amber-300"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: 'faqs',
  route: 'faqs',
  title: 'FAQs',
  render: (props) => <FAQsPage {...props} />,
};

export default module;
