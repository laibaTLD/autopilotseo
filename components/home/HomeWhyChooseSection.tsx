import React from 'react';
import { Zap, Brain, TrendingUp, Puzzle, Link2, FileText } from 'lucide-react';

type HomeWhyChooseSectionProps = {
  navigateTo: (view: string) => void;
  onGetStarted: () => void;
};

const HomeWhyChooseSection: React.FC<HomeWhyChooseSectionProps> = ({ navigateTo, onGetStarted }) => (
  <section className="py-24 bg-white" aria-labelledby="why-choose-us-heading">
    <div className="max-w-7xl mx-auto px-4 lg:px-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase mb-2">Autopilot Advantages</p>
        <h2 id="why-choose-us-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Why Choose Autopilot SEO?</h2>
        <p className="text-sm md:text-base text-slate-600">Experience the difference with a platform built for scale, performance, and unparalleled SEO results.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10">
        {[
          { label: 'Unmatched Speed & Scale', Icon: Zap },
          { label: 'AI-Powered Precision', Icon: Brain },
          { label: 'Guaranteed Organic Growth', Icon: TrendingUp },
          { label: 'Structured Data by Default', Icon: Puzzle },
          { label: 'Internal Linking Engine', Icon: Link2 },
          { label: 'Done-For-You Templates', Icon: FileText }
        ].map((item, i) => {
          const Icon = item.Icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-400 hover:bg-teal-50/60 transition-colors"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500 text-white">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold text-slate-800">{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
        <button
          onClick={onGetStarted}
          className="px-8 py-3 text-sm md:text-base font-semibold rounded-full text-white bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-xl transition-colors"
        >
          Learn More
        </button>
        <button
          onClick={() => navigateTo('contact')}
          className="px-8 py-3 text-sm md:text-base font-semibold rounded-full text-purple-700 bg-purple-50 border border-purple-200 hover:bg-white hover:border-purple-400 transition-colors"
        >
          Contact Us
        </button>
      </div>
    </div>
  </section>
);

export default HomeWhyChooseSection;
