import React from 'react';

type HomeCaseStudiesSectionProps = {
  navigateTo: (view: string) => void;
};

const HomeCaseStudiesSection: React.FC<HomeCaseStudiesSectionProps> = ({ navigateTo }) => (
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
        {/* Case Study 1 */}
        <article className="relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.9)] hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,1)] transition-all duration-200">
          <div className="">
            <div className="h-full w-full bg-slate-900/80">
              <img
                src="https://accommodationworld.in/wp-content/uploads/2024/02/68ad95f2-3bb6-4f93-9d46-458028c76dc6.jpg"
                alt="Neon ecommerce cart with upward growth arrow"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="relative flex-1 px-6 pb-7 pt-5">
            <header className="mb-3 pr-6">
              <h3 className="text-lg font-semibold leading-snug mb-2 text-slate-50">E-commerce Traffic Boost</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Increased organic traffic by 150% for a leading online retailer using programmatic landing pages.
              </p>
            </header>
            <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-purple-400/80" />
                <span>Category expansion pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>Programmatic landing templates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>+150% organic sessions</span>
              </li>
            </ul>
            <button
              onClick={() => navigateTo('case-studies/ecommerce-traffic-boost')}
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white"
              aria-label="View e-commerce traffic boost case study"
            >
              <span>Read case study</span>
              <span>↗</span>
            </button>
          </div>
        </article>

        {/* Case Study 2 */}
        <article className="relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 text-slate-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
          <div className="">
            <div className="h-full w-full bg-slate-900/80">
              <img
                src="https://seousluga.ru/files/images/analiz-voronki-konversii.png"
                alt="Neon funnel converting visitors into qualified leads"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="relative flex-1 px-6 pb-7 pt-5">
            <header className="mb-3 pr-6">
              <h3 className="text-lg font-semibold leading-snug mb-2 text-slate-50">SaaS Lead Generation</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Generated 500+ qualified leads monthly for a B2B SaaS company through targeted content automation.
              </p>
            </header>
            <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>Intent-mapped comparison pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>Lead-qualified CTAs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>500+ MQLs per month</span>
              </li>
            </ul>
            <button
              onClick={() => navigateTo('case-studies/saas-lead-generation')}
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white"
              aria-label="View SaaS lead generation case study"
            >
              <span>Read case study</span>
              <span>↗</span>
            </button>
          </div>
        </article>

        {/* Case Study 3 */}
        <article className="relative flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/80 text-slate-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
          <div className="">
            <div className="h-full w-full bg-slate-900/80">
              <img
                src="https://img.freepik.com/premium-photo/artificial-intelligence-neural-networks-background_1106493-34240.jpg"
                alt="Neon content tree showing branching topics"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="relative flex-1 px-6 pb-7 pt-5">
            <header className="mb-3 pr-6">
              <h3 className="text-lg font-semibold leading-snug mb-2 text-slate-50">Content Scale-Up for Publishers</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Enabled a digital publisher to scale content production by 10x, covering niche topics effectively.
              </p>
            </header>
            <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>Template-driven article production</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>Internal linking across hubs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-orange-400" />
                <span>10x topic coverage</span>
              </li>
            </ul>
            <button
              onClick={() => navigateTo('case-studies/publisher-scale-up')}
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-white"
              aria-label="View publisher scale-up case study"
            >
              <span>Read case study</span>
              <span>↗</span>
            </button>
          </div>
        </article>
      </div>
      <div className="text-center mt-12">
        <button
          onClick={() => navigateTo('case-studies')}
          className="px-8 py-4 text-base md:text-lg font-bold rounded-full text-white bg-[linear-gradient(to_right,#5A168C,#D52D74,#7F2A12)] hover:opacity-90 transition-colors shadow-lg shadow-purple-900/40 hover:shadow-xl"
        >
          View All Case Studies &rarr;
        </button>
      </div>
    </div>
  </section>
);

export default HomeCaseStudiesSection;
