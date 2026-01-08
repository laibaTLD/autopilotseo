"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";

interface HomeHeroSectionProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({ onGetStarted, onSignIn }) => {
  const [projectsCount, setProjectsCount] = useState<number | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        if (!supabase) return;
        const { count, error } = await supabase
          .from("blogs")
          .select("*", { count: "exact", head: true });
        if (error || count == null) return;
        setProjectsCount(count);
      } catch {}
    };
    loadStats();
  }, []);

  const displayCount = projectsCount && projectsCount > 0 ? projectsCount : 120;

  return (
    <section className="relative overflow-hidden bg-gradient-to-tr from-[#FFF7FB] via-white to-[#F4FBFF]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-10 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_top,#FDE1FF,#FFFFFF00)]" />
        <div className="absolute -bottom-32 right-4 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_bottom,#E0F2FF,#FFFFFF00)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-12 pt-24 pb-20 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-black/80 border border-orange-100 px-4 py-1 shadow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#F973FF]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-orange-500">
              Digital growth with AI
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Elevate Your Traffic with Proven
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5A168C] via-[#D52D74] to-[#F97316]">
              {" "}
              Programmatic SEO
            </span>
            Solutions.
          </h1>

          <p className="text-base md:text-lg text-slate-500 max-w-xl">
            Turn competitor insights into high-intent pages that rank. Autopilot SEO analyzes, plans, and ships SEO content so your team can focus on strategy.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(to_right,#5A168C,#D52D74,#F97316)] px-7 py-3 text-sm md:text-base font-semibold text-white shadow-lg shadow-purple-900/30 hover:shadow-xl hover:translate-y-0.5 transition-all"
            >
              Start Free Analysis
            </button>
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Watch Demo
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">
                ★
              </span>
              <div>
                <p className="font-semibold text-slate-900">4.9/5 average rating</p>
                <p className="text-xs text-slate-500">Based on early customers and beta users</p>
              </div>
            </div>

            <div className="h-10 w-px bg-slate-200 hidden md:block" />

            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Trusted by teams
              </p>
              <p className="text-sm text-slate-800">
                Over <span className="font-semibold text-slate-900">{displayCount}+ projects</span> analyzed with Autopilot SEO.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            <div className="absolute -top-6 -left-6 h-20 w-20 rounded-3xl bg-gradient-to-br from-[#F973FF]/60 to-[#F97316]/40 blur-lg" />
            <div className="absolute -bottom-10 -right-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#5A168C]/40 to-[#22C1C3]/30 blur-lg" />

            <div className="relative rounded-[2.5rem] bg-white shadow-[0_28px_80px_rgba(15,23,42,0.28)] border border-slate-100 px-8 pt-8 pb-6 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-500">Live overview</p>
                  <p className="text-sm font-semibold text-slate-900">Organic growth dashboard</p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white text-xs font-semibold">
                  AI
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>High-intent pages shipped</span>
                  <span className="font-semibold text-slate-900">+128%</span>
                </div>
                <div className="relative h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-3/4 rounded-full bg-gradient-to-r from-[#5A168C] via-[#D52D74] to-[#F97316]" />
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-2xl bg-slate-50 px-3 py-3">
                    <p className="text-[11px] text-slate-500">Intent clusters</p>
                    <p className="text-base font-semibold text-slate-900">24</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-3 py-3">
                    <p className="text-[11px] text-slate-500">Pages in pipeline</p>
                    <p className="text-base font-semibold text-slate-900">180+</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-3 py-3">
                    <p className="text-[11px] text-slate-500">Avg. uplift</p>
                    <p className="text-base font-semibold text-emerald-600">+62%</p>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Autopilot SEO keeps shipping while you sleep.</span>
                  <span className="inline-flex items-center gap-1 text-orange-500 font-semibold">
                    Live
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHeroSection;
