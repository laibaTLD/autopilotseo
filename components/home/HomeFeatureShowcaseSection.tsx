import React, { useState } from 'react';

const HomeFeatureShowcaseSection: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const handlePrev = () => {
    setActiveFeature((prev) => (prev === 0 ? 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveFeature((prev) => (prev === 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-12 space-y-10">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm font-medium text-slate-500 flex items-center gap-2">
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold ${
                activeFeature === 0 ? 'bg-purple-600 text-white border-purple-600' : 'border-slate-300 text-slate-600'
              }`}
            >
              1
            </span>
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold ${
                activeFeature === 1 ? 'bg-purple-600 text-white border-purple-600' : 'border-slate-300 text-slate-600'
              }`}
            >
              2
            </span>
            <span className="hidden sm:inline text-xs uppercase tracking-[0.18em] text-slate-400">
              Scroll through features
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
            >
              <span className="sr-only">Previous feature</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
            >
              <span className="sr-only">Next feature</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Feature 1 */}
        {activeFeature === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left content (original copy) */}
            <div className="space-y-8 order-2 lg:order-1">
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-4">
                  Automated Content Engine
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
                  Write 1,000 Pages in the Time it Takes to Write One
                </h2>
              </div>

              <p className="text-lg text-slate-600 max-w-xl">
                Our AI analyzes top-ranking content, extracts key semantic patterns, and generates unique, helpful
                content that satisfies search intent.
              </p>

              <ul className="space-y-4">
                {[
                  'Semantic analysis of top 10 results',
                  'Natural Language Processing (NLP) optimization',
                  'Plagiarism-free guarantee',
                  'Tone matching to your brand',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right visual: travel-hero style */}
            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="absolute -top-10 -right-8 w-80 h-80 md:w-96 md:h-96 bg-linear-to-tr from-purple-500 via-indigo-500 to-pink-400 rounded-[56%] rotate-[-8deg] blur-[1px]" />

              <div className="relative w-full max-w-md">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/40 bg-white/60 backdrop-blur-sm">
                  <img
                    src="https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Team using an AI content dashboard"
                    className="w-full h-[320px] md:h-[360px] object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="absolute -bottom-10 left-4 md:left-8 w-40 md:w-44 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                  <div className="h-24 w-full overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=600"
                      alt="Content snapshot"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between text-xs text-slate-700">
                    <span>Content engine</span>
                    <span className="text-purple-500 font-semibold">Live</span>
                  </div>
                </div>

                <div className="absolute -bottom-6 right-0 w-10 h-10 rounded-full border-4 border-purple-500 bg-white" />
              </div>
            </div>
          </div>
        )}

        {/* Feature 2 */}
        {activeFeature === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left visual: travel-hero style variant */}
            <div className="relative flex justify-center lg:justify-start order-1">
              <div className="absolute -top-10 -left-8 w-80 h-80 md:w-96 md:h-96 bg-linear-to-tr from-pink-500 via-rose-400 to-orange-400 rounded-[56%] rotate-[8deg] blur-[1px]" />

              <div className="relative w-full max-w-md">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/40 bg-white/60 backdrop-blur-sm">
                  <img
                    src="https://images.pexels.com/photos/6476580/pexels-photo-6476580.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Developers reviewing technical SEO analytics"
                    className="w-full h-[320px] md:h-[360px] object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="absolute -bottom-10 right-4 md:right-8 w-40 md:w-44 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                  <div className="h-24 w-full overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/6476580/pexels-photo-6476580.jpeg?auto=compress&cs=tinysrgb&w=600"
                      alt="Analytics snapshot"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between text-xs text-slate-700">
                    <span>Core vitals</span>
                    <span className="text-pink-500 font-semibold">99%</span>
                  </div>
                </div>

                <div className="absolute -bottom-6 left-0 w-10 h-10 rounded-full border-4 border-pink-500 bg-white" />
              </div>
            </div>

            {/* Right content (original copy) */}
            <div className="space-y-8 order-2">
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-semibold text-sm mb-4">
                  Technical SEO Excellence
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
                  Enterprise-Grade Technical Foundation
                </h2>
              </div>

              <p className="text-lg text-slate-600 max-w-xl">
                Don't let technical debt hold you back. Every page is built with performance, accessibility, and
                structured data at its core.
              </p>

              <ul className="space-y-4">
                {[
                  'Automatic JSON-LD Schema (FAQ, Article, Product)',
                  'Core Web Vitals optimized (<100ms LCP)',
                  'Mobile-first responsive design',
                  'WCAG 2.1 AA Accessibility compliant',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeFeatureShowcaseSection;
