"use client";
import { cn } from "@/lib/utils";
import { motion, MotionValue, type Transition } from "motion/react";
import React from "react";

const transition: Transition = {
  duration: 0,
  ease: "linear",
};

export const GoogleGeminiEffect = ({
  pathLengths,
  title,
  description,
  className,
  onSignIn,
}: {
  pathLengths: MotionValue[];
  title?: string;
  description?: string;
  className?: string;
  onSignIn?: () => void;
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-16",
        className,
      )}
    >
      {/* subtle background glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_top,#5A168C55,transparent_70%)] blur-3xl"
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          {/* LEFT: copy & CTA */}
          <div className="flex flex-col items-start text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-slate-900/80 px-4 py-1 text-[11px] font-medium text-purple-200 shadow-sm shadow-purple-900/40">
              <span className="h-1.5 w-1.5 rounded-full bg-linear-to-r from-[#5A168C] to-[#D52D74]" />
              <span>Your AI Programmatic SEO Suite</span>
            </div>

            <p className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-50 leading-tight">
              {title || `Capture Competitors' Traffic With AI`}
            </p>
            <p className="mt-5 text-base md:text-lg lg:text-xl font-normal text-slate-300 max-w-xl">
              {description ||
                `Generate high-intent "Alternative To", "Best Of", and solution pages at scale with an AI-powered programmatic SEO engine.`}
            </p>

            <button
              type="button"
              onClick={onSignIn}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[linear-gradient(to_right,#5A168C,#D52D74,#7F2A12)] px-8 py-3.5 text-sm md:text-base font-semibold text-white shadow-lg shadow-purple-900/40 transition-all duration-200 hover:translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70"
            >
              Analyze Competitors
            </button>
          </div>

          {/* RIGHT: radar-style visual */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="relative aspect-square w-full max-w-sm rounded-full bg-slate-900/70 border border-slate-800 shadow-[0_40px_120px_rgba(15,23,42,1)] flex items-center justify-center overflow-hidden">
              {/* concentric rings */}
              <div className="absolute inset-6 rounded-full border border-slate-700/80" />
              <div className="absolute inset-12 rounded-full border border-slate-700/70" />
              <div className="absolute inset-20 rounded-full border border-slate-700/60" />
              <div className="absolute inset-28 rounded-full border border-slate-700/50" />

              {/* sweeping radar arc */}
              <motion.div
                aria-hidden
                className="absolute inset-8 origin-center rounded-full bg-[conic-gradient(from_0deg,rgba(139,92,246,0.5),transparent_40%,transparent_100%)] mix-blend-screen"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />

              {/* radar dot */}
              <motion.div
                aria-hidden
                className="absolute h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.9)]"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7],
                  x: [40, 70, 40],
                  y: [-10, 20, -10],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* labels */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 space-y-1 text-center text-xs text-slate-300">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1 border border-slate-700/80">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-medium">+128% organic traffic</span>
                </div>
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
;
