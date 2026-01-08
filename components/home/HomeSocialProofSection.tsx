"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '../../services/supabaseClient';

const HomeSocialProofSection: React.FC = () => {
  const [projectsCount, setProjectsCount] = useState<number | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        if (!supabase) return;
        const { count, error } = await supabase
          .from('blogs')
          .select('*', { count: 'exact', head: true });
        if (error || count == null) return;
        setProjectsCount(count);
      } catch {}
    };
    loadStats();
  }, []);

  const displayCount = projectsCount && projectsCount > 0 ? projectsCount : 2000;

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50" aria-label="Trust badges">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="text-center md:text-left">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-purple-500 mb-2">
              Social proof
            </p>
            <p className="text-base md:text-lg text-slate-600">
              Trusted by <span className="font-extrabold text-slate-900">{displayCount.toLocaleString()}+ growth teams</span> shipping SEO at scale.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50/80 px-4 py-2 shadow-sm">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold">
              ★
            </span>
            <span className="text-sm font-bold text-slate-900">4.9/5</span>
            <span className="text-xs text-slate-600">average rating on G2</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -top-2 -bottom-2 left-1/2 -translate-x-1/2 w-3/4 bg-gradient-to-r from-transparent via-purple-50/40 to-transparent blur-xl pointer-events-none" />
          <div className="relative flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-12">
            {[
              { name: 'Forbes', color: 'text-slate-800' },
              { name: 'TechCrunch', color: 'text-slate-800' },
              { name: 'G2', color: 'text-slate-800' },
              { name: 'Product Hunt', color: 'text-slate-800' },
              { name: 'Y Combinator', color: 'text-slate-800' },
            ].map((brand, i) => (
              <div
                key={i}
                className="flex items-center gap-2 group"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-500 shadow-sm group-hover:border-purple-200 group-hover:text-purple-600 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`text-lg md:text-xl font-semibold tracking-wide ${brand.color} group-hover:text-purple-600 transition-colors`}>
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#5A168C] to-[#D52D74]" />
            <span>AI-powered programmatic SEO</span>
          </div>
          <span className="hidden md:inline">•</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#D52D74] to-[#F97316]" />
            <span>Enterprise-grade security</span>
          </div>
          <span className="hidden md:inline">•</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#22C1C3]" />
            <span>24/7 customer support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSocialProofSection;
