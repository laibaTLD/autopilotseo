import React, { useEffect, useState } from "react";
import { APP_BASE_URL } from "../../services/supabaseClient";
import PageShell from "../../components/pages/common/PageShell";
import type { PageModule, PageProps } from "../types";
import HomeHeroSection from "../../components/home/HomeHeroSection";
import HomeSocialProofSection from "../../components/home/HomeSocialProofSection";
import HomeCaseStudiesSection from "../../components/home/HomeCaseStudiesSection";
import HomeAboutSection from "../../components/home/HomeAboutSection";
import HomeWhyChooseSection from "../../components/home/HomeWhyChooseSection";
import HomeValueGridSection from "../../components/home/HomeValueGridSection";
import HomeFeatureShowcaseSection from "../../components/home/HomeFeatureShowcaseSection";
import { HomeTestimonialsSection } from "../../components/home/HomeTestimonialsSection";
import HomeCtaSection from "../../components/home/HomeCtaSection";

const HomePage: React.FC<PageProps> = ({
  navigateTo,
  onGetStarted,
  onSignIn,
}) => {
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.scrollBehavior = "smooth";
    }
  }, []);

  const faqs = [
    {
      q: "Why are FAQ pages important for SEO?",
      a: "They increase visibility for featured snippets and voice search.",
    },
    {
      q: "Can I generate pages automatically?",
      a: "Yes, use the Autopilot modules to create pages at scale.",
    },
    {
      q: "Do you support custom templates?",
      a: "You can customize layouts using Tailwind classes and components.",
    },
  ];

  const [activeFaqIndex, setActiveFaqIndex] = useState(0);

  const activeFaq = faqs[activeFaqIndex];

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Autopilot SEO",
    url: APP_BASE_URL,
    logo: `${APP_BASE_URL}/Autopilot-SEO-Logo.png`,
  };

  const siteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Autopilot SEO",
    url: APP_BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${APP_BASE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <PageShell
      title="Grow Your Website SEO with AI Automation"
      subtitle="Programmatic SEO made simple."
      hideHeader={true}
      seoTitle="Grow Your Website SEO with AI Automation | Autopilot SEO"
      seoDescription="Autopilot SEO is an AI-powered SEO automation platform that helps you grow your website traffic in seconds. Automate keyword research, content, and on-page SEO to boost your rankings and scale your business effortlessly."
      schema={[orgSchema, siteSchema]}
    >
      <div className="bg-white selection:bg-purple-100 selection:text-purple-900 font-sans">
        {/* Hero Section */}
        <HomeHeroSection onGetStarted={onGetStarted} onSignIn={onSignIn} />

        {/* Social Proof */}
        <HomeSocialProofSection />

        {/* Portfolio Section */}
        <HomeCaseStudiesSection navigateTo={navigateTo} />

        {/* About Us Section */}
        <HomeAboutSection navigateTo={navigateTo} />

        {/* Why Choose Us Section */}
        <HomeWhyChooseSection
          navigateTo={navigateTo}
          onGetStarted={onGetStarted}
        />

        {/* Value Proposition Grid */}
        <HomeValueGridSection />

        {/* Feature Showcase (Alternating) */}
        <HomeFeatureShowcaseSection />

        {/* Complete SEO Toolbelt */}
        <section className="py-24 bg-slate-950 text-slate-50">
          <div className="max-w-6xl mx-auto px-4 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Complete SEO Toolbelt
                </h2>
                <p className="text-sm md:text-base text-slate-300">
                  Everything you need to research, build, and optimize your
                  programmatic SEO campaigns in one place.
                </p>
              </div>

              <div className="flex justify-start lg:justify-end">
                <button
                  type="button"
                  onClick={() => navigateTo && navigateTo("tools")}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-50 hover:bg-slate-800/80 hover:border-purple-400 transition-colors shadow-[0_0_0_1px_rgba(148,163,184,0.2)]"
                >
                  <span>Explore all tools</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">⌕</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Keyword Clustering
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Group thousands of keywords by intent automatically.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">⇄</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Internal Linking
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Smart interlinking to boost authority flow.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">{`{}`}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Schema Builder
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Custom JSON-LD generator for rich results.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">🖼</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Image Optimizer
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Auto-convert to WebP and resize on the fly.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">?</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  FAQ Generator
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Turn “People Also Ask” into high-intent content.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">★</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Listicle Composer
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Build “Top 10” lists in seconds.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">↗</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Rank Tracker
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Monitor position changes daily.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo && navigateTo("tools")}
                className="group relative overflow-hidden rounded-2xl bg-slate-900/70 border border-slate-800 px-4 py-4 text-left transition-colors hover:border-purple-400 hover:bg-slate-900"
              >
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 text-purple-300 group-hover:bg-purple-500/25">
                  <span className="text-lg">✓</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Audit Tool
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Find and fix critical technical errors.
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <HomeTestimonialsSection />

        {/* FAQs (inline redesigned section) */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-full px-4 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                FAQ
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Get quick answers to your questions.
              </h2>
              <p className="text-slate-500 text-sm md:text-base">
                To understand more, contact us.
              </p>
            </div>

            <div className="relative w-full bg-white rounded-[2rem] shadow-[0_22px_70px_rgba(15,23,42,0.15)] border border-slate-100 px-4 py-8 sm:px-8 sm:py-10">
              <div className="absolute inset-x-10 -top-3 h-6 rounded-full bg-slate-100 border border-slate-200/80" />

              <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 text-purple-800 px-3 py-1 text-xs font-semibold">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-300 text-slate-900 text-xs font-bold">
                      Q
                    </span>
                    Popular question
                  </div>

                  <div className="mt-2 rounded-3xl bg-slate-900 text-slate-50 px-6 py-6 md:px-7 md:py-7 shadow-lg">
                    <h3 className="text-base md:text-lg font-semibold mb-3">
                      {activeFaq.q}
                    </h3>
                    <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                      {activeFaq.a}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {faqs.map((item, index) => {
                    const isActive = index === activeFaqIndex;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveFaqIndex(index)}
                        className={`w-full flex items-center justify-between gap-4 rounded-full px-5 py-3 text-left text-sm font-medium transition-all border ${
                          isActive
                            ? "bg-slate-900 text-slate-50 border-slate-900 shadow-md"
                            : "bg-slate-800 text-slate-100 border-slate-900/40 hover:bg-slate-900"
                        }`}
                      >
                        <span className="truncate">{item.q}</span>
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold ${
                            isActive
                              ? "border-purple-400 bg-purple-400 text-slate-900"
                              : "border-slate-500 bg-slate-700 text-slate-100"
                          }`}
                        ></span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo && navigateTo("faqs")}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50"
                >
                  Read all FAQ
                </button>
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center rounded-full border border-purple-500 bg-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-600"
                >
                  Contact us
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Blogs */}
        <section className="py-24 bg--950 text-slate-50">
          <div className="max-w-6xl mx-auto px-4 lg:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-200">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-500 text-white text-xs font-bold">
                    ●
                  </span>
                  Autopilot SEO Blog
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
                  SEO playbooks
                  <span className="block text-purple-500">built from real experiments.</span>
                </h2>
                <p className="text-slate-900 text-sm md:text-base">
                  Deep dives, teardown case studies, and frameworks to help growth teams ship content faster and scale programmatic SEO.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo && navigateTo("blogs")}
                  className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(to_right,#5A168C,#D52D74,#7F2A12)] hover:opacity-90 text-sm font-semibold px-6 py-2.5 shadow-lg shadow-purple-900/40"
                >
                  Visit the blog
                </button>
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center rounded-full border border-slate-900 bg-slate-900 text-sm font-semibold px-6 py-2.5 hover:bg-slate-900"
                >
                  Get SEO playbook
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() =>
                  navigateTo &&
                  navigateTo("blogs/programmatic-seo-vs-manual-seo")
                }
                className="group text-left rounded-2xl border border-slate-900 bg-slate-900 px-5 py-5 hover:border-purple-400 hover:bg-slate-900 transition-colors flex flex-col gap-3"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-500">
                  Programmatic SEO
                </div>
                <p className="text-sm text-slate-500 group-hover:text-slate-50">
                  Frameworks to launch thousands of pages that actually rank.
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-200 group-hover:text-purple-200">
                  Read article
                  <span aria-hidden>↗</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  navigateTo &&
                  navigateTo("blogs/how-to-scale-content-marketing-with-ai")
                }
                className="group text-left rounded-2xl border border-slate-900 bg-slate-900 px-5 py-5 hover:border-purple-500 hover:bg-slate-900 transition-colors flex flex-col gap-3"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-500">
                  AI Content Systems
                </div>
                <p className="text-sm text-slate-500 group-hover:text-slate-50">
                  Workflows to pair LLMs with editorial standards.
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-200 group-hover:text-purple-200">
                  Read article
                  <span aria-hidden>↗</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  navigateTo &&
                  navigateTo("blogs/local-seo-ranking-factors-guide")
                }
                className="group text-left rounded-2xl border border-slate-900 bg-slate-900 px-5 py-5 hover:border-purple-500 hover:bg-slate-900 transition-colors flex flex-col gap-3"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-500">
                  Analytics & Strategy
                </div>
                <p className="text-sm text-slate-500 group-hover:text-slate-50">
                  Dashboards, attribution, and experiments that compound over time.
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-200 group-hover:text-purple-200">
                  Read article
                  <span aria-hidden>↗</span>
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <HomeCtaSection onGetStarted={onGetStarted} onSignIn={onSignIn} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: "home",
  route: "home",
  title: "Home",
  render: (props) => <HomePage {...props} />,
};

export default module;
