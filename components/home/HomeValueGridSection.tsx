import React from 'react';

const HomeValueGridSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="flex items-center justify-between mb-12 gap-4">
          <div>
            <h2
              id="features-heading"
              className="text-4xl font-bold text-slate-900 mb-3"
            >
              Our Core SEO Plays
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-xl">
              A focused set of page types that bring in comp-ready traffic over and over again.
            </p>
          </div>

          <button className="hidden md:inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase px-4 py-2 rounded-full bg-slate-900 text-white shadow-sm">
            Drag
            <span className="text-[10px]">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              t: 'Competitor Alternatives',
              d: 'Capture users looking to switch from your rivals.',
              icon: (
                <svg viewBox="0 0 48 48" className="w-50 h-50" aria-hidden="true">
                  <rect x="4" y="10" width="18" height="14" rx="3" className="fill-purple-100" />
                  <rect x="26" y="16" width="18" height="14" rx="3" className="fill-purple-200" />
                  <path d="M10 20l4-4 3 3 5-5" className="stroke-purple-600" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M32 26l4-4 3 3 5-5" className="stroke-purple-500" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              t: '"Best Of" Lists',
              d: 'Rank for curated "best of" queries in your space.',
              icon: (
                <svg viewBox="0 0 48 48" className="w-50 h-50" aria-hidden="true">
                  <rect x="8" y="8" width="32" height="32" rx="6" className="fill-amber-100" />
                  <path d="M16 30l6-14 4 8 4-4 6 10" className="stroke-amber-600" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="18" cy="18" r="2" className="fill-amber-500" />
                </svg>
              ),
            },
            {
              t: 'Solution Pages',
              d: 'Map features directly to pains your buyers feel.',
              icon: (
                <svg viewBox="0 0 48 48" className="w-50 h-50" aria-hidden="true">
                  <rect x="6" y="10" width="36" height="24" rx="4" className="fill-sky-100" />
                  <path d="M10 18h10M10 24h7" className="stroke-sky-700" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <circle cx="32" cy="22" r="6" className="fill-sky-500" />
                  <path d="M32 19v4l2 2" className="stroke-white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              t: 'Comparison Pages',
              d: 'Head-to-head matchups that win the shortlist.',
              icon: (
                <svg viewBox="0 0 48 48" className="w-50 h-50" aria-hidden="true">
                  <rect x="6" y="12" width="16" height="24" rx="4" className="fill-emerald-100" />
                  <rect x="26" y="12" width="16" height="24" rx="4" className="fill-rose-100" />
                  <path d="M12 30l4-6-4-6" className="stroke-emerald-600" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M36 18l-4 6 4 6" className="stroke-rose-500" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
          ].map((f, i) => (
            <article
              key={f.t}
              className="relative flex flex-col justify-between h-full rounded-3xl bg-white border border-slate-200 px-6 pt-6 pb-7 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-purple-200 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-slate-300 text-[11px] font-semibold text-slate-600">
                  0{i + 1}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  Intent
                </span>
              </div>

              <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-4">
                {f.t}
              </h3>

              <div className="flex-1 flex items-center justify-center mb-5">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl flex items-center justify-center overflow-hidden">
                  {f.icon}
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {f.d}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeValueGridSection;
