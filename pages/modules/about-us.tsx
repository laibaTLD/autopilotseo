/**
 * Page: About Us
 * Purpose: Company mission and story
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const AboutPage: React.FC<PageProps> = ({ navigateTo }) => {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Autopilot SEO',
    url: typeof window !== 'undefined' ? window.location.origin : '',
    logo: typeof window !== 'undefined' ? `${window.location.origin}/Autopilot-SEO-Logo.png` : ''
  };
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'About Autopilot SEO',
    description: 'Discover the mission behind Autopilot SEO and how we help small teams compete with big brands using AI-powered, programmatic SEO.',
  };
  return (
  <PageShell title="About Autopilot SEO" subtitle="Leveling the playing field for local businesses." seoTitle="About Autopilot SEO | AI-Powered SEO Automation Platform" seoDescription="Discover the mission behind Autopilot SEO. We help small teams compete with big brands using AI-powered, programmatic SEO to boost website growth, generate traffic, and build winning SEO strategies in seconds." schema={[orgSchema, pageSchema]}>
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
            <p>We automate the expensive parts of modern SEO — market analysis, coding, and copy — so small teams can compete with big brands.</p>
            <p>Our mission is to help experts in their craft win online without agency retainers.</p>
            <p>Founded by SEO engineers and content strategists, we bring enterprise-grade capabilities to businesses of all sizes. We believe in transparency, speed, and measurable outcomes.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img loading="lazy" decoding="async" src="https://image.pollinations.ai/prompt/photorealistic%20diverse%20startup%20team%20collaborating%20in%20modern%20office%20with%20natural%20light?width=1200&height=800&nologo=true" className="rounded-2xl shadow-lg" alt="Team" />
            <img loading="lazy" decoding="async" src="https://image.pollinations.ai/prompt/photorealistic%20happy%20customers%20using%20software%20on%20laptops%20in%20bright%20workspace?width=1200&height=800&nologo=true" className="rounded-2xl shadow-lg" alt="Customers" />
          </div>
        </div>

      </div>

      <div className="">

        <div className='max-w-7xl mx-auto'>
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {t:'Speed', d:'Ship optimized pages in hours, not weeks.'},
            {t:'Intelligence', d:'Data-driven insights guide every decision.'},
            {t:'Trust', d:'Transparent pricing and no lock-in.'}
          ].map((v,i)=> (
            <div key={i} className="p-8 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="text-3xl mb-4 text-purple-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l2 2" />
                </svg>
              </div>
              <div className="font-bold text-slate-900 mb-2">{v.t}</div>
              <div className="text-slate-600 text-sm">{v.d}</div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {t:'Customer First', d:'Decisions start from customer outcomes and work backwards.'},
              {t:'Bias for Action', d:'Move fast, iterate, and ship value continuously.'},
              {t:'Craft Quality', d:'Build with care, polish details, and measure impact.'},
              {t:'Open by Default', d:'Transparent communication and no vendor lock‑in.'}
            ].map((v,i)=> (
              <div key={i} className="p-6 bg-white rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-900 mb-2">{v.t}</div>
                <div className="text-slate-600 text-sm">{v.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            {t:'Companies', v:'2,000+'},
            {t:'Pages Generated', v:'100k+'},
            {t:'Avg. CTR Lift', v:'+35%'},
            {t:'Avg. Speed', v:'<100ms LCP'}
          ].map((s,i)=> (
            <div key={i} className="p-8 bg-white rounded-2xl border border-slate-200">
              <div className="text-3xl font-extrabold text-slate-900 mb-2">{s.v}</div>
              <div className="text-slate-600 text-sm">{s.t}</div>
            </div>
          ))}
        </div>
        </div>

        <section className="mt-24 py-16 relative w-full" aria-label="About call to action">
          {/* Gold banner background */}
          <div className="relative max-w-6xl mx-auto px-4 lg:px-0">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-purple-700 via-fuchsia-600 to-orange-500 shadow-[0_22px_70px_rgba(15,23,42,0.6)]">
              {/* Subtle gradient glow */}
              <div className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.22),transparent_55%),radial-gradient(circle_at_right,rgba(249,115,22,0.35),transparent_60%)]" />

              {/* Wavy line accents */}
              <svg
                className="pointer-events-none absolute inset-y-0 left-0 h-full w-full opacity-35 text-purple-300"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M-40 10 C 40 40, 120 -10, 200 20 S 360 70, 440 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M-40 50 C 40 80, 120 30, 200 60 S 360 110, 440 80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M-40 90 C 40 120, 120 70, 200 100 S 360 150, 440 120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>

              <div className="relative px-8 py-14 md:px-16 md:py-16 flex flex-col md:flex-row items-center md:items-center justify-between gap-10">
                {/* Left copy */}
                <div className="text-left text-white">
                  <p className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase mb-1 text-purple-100">
                    Careers at Autopilot SEO
                  </p>
                  <h3 className="text-3xl md:text-4xl font-extrabold tracking-[0.08em] mb-1">
                    Join us
                  </h3>
                  <p className="text-base md:text-lg font-medium tracking-wide mb-2 text-slate-50/90">
                    Your next role starts here.
                  </p>
                  <p className="text-sm md:text-base text-slate-100/85 max-w-xl">
                    We're hiring builders, thinkers, and creators to shape the future of AI-powered, programmatic SEO.
                  </p>
                </div>

                {/* Right side: button only */}
                <div className="flex flex-col items-center md:items-end">
                  <button
                    onClick={() => navigateTo('careers')}
                    className="inline-flex items-center justify-center rounded-full bg-slate-950 px-9 py-3 text-sm md:text-base font-semibold tracking-wide text-amber-100 shadow-[0_12px_40px_rgba(15,23,42,0.6)] hover:bg-slate-900 hover:-translate-y-0.5 hover:shadow-[0_16px_55px_rgba(15,23,42,0.75)] transition duration-200"
                  >
                    Read more
                    <span className="ml-2 text-base" aria-hidden="true">
                      »
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </PageShell>
  );
};

const module: PageModule = {
  id: 'about-us',
  route: 'about-us',
  title: 'About Us',
  render: (props) => <AboutPage {...props} />,
};

export default module;
