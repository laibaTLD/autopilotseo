import React, { useState, useEffect } from "react";
import { SiteHeader } from "./SiteChrome";
import SEO from "./SEO";
import { PLAN_LIMITS } from "../types";
import { ROUTES } from "../pages/routes";
import { PAGES } from "../pages";
import CategoryList from "./pages/category/CategoryList";
import CategoryDetail from "./pages/category/CategoryDetail";
import FeatureDetailPage from "../pages/modules/features/[slug]";

interface Props {
  onGetStarted: () => void;
  onSignIn: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
  isAuthenticated?: boolean;
}

type View =
  | "home"
  | "about-us"
  | "features"
  | "reviews"
  | "blog"
  | "help-center"
  | "faqs"
  | "contact"
  | "privacy"
  | "terms"
  | "cookies"
  | "pricing"
  | string;

// --- DATA & CONTENT ---

const SERVICES_DATA = [
  {
    id: "alternative-pages",
    title: "Alternative Pages",
    slug: "services/alternative-pages",
    category: "service",
    shortDesc:
      'Capture high-intent traffic by ranking for "[Competitor] Alternatives".',
    fullDesc:
      'The "Alternative To" page is the single highest-converting page type in B2B and SaaS. When a user searches for "Best Mailchimp Alternatives", they have their credit card in hand. Our AI analyzes your top 3 competitors, identifies their weaknesses from G2/Capterra reviews, and generates a comparison page that positions YOU as the superior choice.',
    benefits: [
      "Steal competitor traffic",
      "High purchase intent",
      "Automated comparison tables",
      "Feature gap highlighting",
    ],
    subFeatures: [
      {
        title: "Review Mining",
        desc: "AI scans G2 & Capterra to find what users hate about your rival.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        ),
      },
      {
        title: "Comparison Matrix",
        desc: "Auto-generates a 'Us vs Them' feature table favoring your product.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        ),
      },
      {
        title: "Dynamic vs Static",
        desc: "Creates hundreds of 'Us vs X' pages programmatically.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
        ),
      },
      {
        title: "Switching Incentive",
        desc: "Writes persuasive copy on why switching is easy and risk-free.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/software%20comparison%20table%20ui%20dashboard%20dark%20mode%20modern?width=1200&height=800&nologo=true",
    stats: [
      { label: "Conversion Rate", value: "8-15%" },
      { label: "Competitors", value: "Unlimited" },
      { label: "Setup Time", value: "2 min" },
    ],
    howItWorks: [
      {
        title: "Identify Rivals",
        desc: "Enter the domains of your top 5 competitors.",
      },
      {
        title: "Extract Weaknesses",
        desc: "We pull negative sentiment data from public reviews.",
      },
      {
        title: "Generate Pages",
        desc: "We build dedicated landing pages for 'Best [Competitor] Alternative'.",
      },
    ],
    painPoints: [
      { before: "Losing leads to big brands", after: "Capturing switchers" },
      { before: "Manual comparison writing", after: "Auto-generated matrices" },
      { before: "Low trust", after: "Data-backed superiority" },
    ],
    comparison: [
      { feature: "Time per Page", manual: "4-6 Hours", auto: "30 Seconds" },
      {
        feature: "Research Depth",
        manual: "Google Search",
        auto: "G2, Capterra, Reddit, SERP API",
      },
      {
        feature: "Scalability",
        manual: "Linear (1 by 1)",
        auto: "Exponential (100+ at once)",
      },
      {
        feature: "Cost Efficiency",
        manual: "$$$ (Copywriters)",
        auto: "$ (AI Token usage)",
      },
    ],
    serviceFaq: [
      {
        q: "How do you find competitor weaknesses?",
        a: "We scrape public review sites like G2, Capterra, and Google Reviews to find 1-3 star reviews, extracting common complaints to highlight how your product solves them.",
      },
      {
        q: "Is it legal to compare my product to others?",
        a: "Yes, comparative advertising is legal in most jurisdictions (like the US and EU) as long as the claims are truthful and verifiable.",
      },
      {
        q: "Can I edit the comparison tables?",
        a: "Absolutely. All generated HTML is fully editable via our Magic Editor before you publish.",
      },
    ],
    productAlternativesMatrix: {
      title: "Autopilot vs. Competitors",
      headers: ["Feature", "Autopilot SEO", "Jasper", "Copy.ai", "Agency"],
      rows: [
        {
          feature: "Data Source",
          values: [
            "Live G2/Capterra Mining",
            "GPT-3 Training Data",
            "GPT-3.5",
            "Manual Research",
          ],
        },
        {
          feature: "Output",
          values: ["Full HTML Page", "Text Only", "Text Only", "PDF/Doc"],
        },
        {
          feature: "Sentiment Analysis",
          values: ["✅ Native", "❌", "❌", "❓ Varies"],
        },
        {
          feature: "Cost per Page",
          values: ["$0.50", "$2.50", "$2.00", "$350+"],
        },
      ],
    },
    prosCons: {
      pros: [
        "Automated Competitor Analysis",
        "Real-time Review Mining",
        "Production-Ready HTML",
        "SEO-Optimized Schema",
      ],
      cons: ["Requires OpenAI API Key", "Subscription needed for bulk"],
    },
    whyChooseUs: [
      {
        title: "Data-Driven",
        desc: "We don't guess. We scrape actual user reviews to find what people hate about your competitors.",
      },
      {
        title: "Full Stack",
        desc: "We don't just write copy. We build the entire landing page, styled and ready to host.",
      },
      {
        title: "Scalable",
        desc: "Generate 100s of comparison pages in minutes, not months.",
      },
    ],
    competitiveAdvantage: [
      "Only tool that scrapes live G2 reviews",
      "Generates full React/HTML components",
      "Auto-injects 'Comparison' Schema",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
        />
      </svg>
    ),
  },
  {
    id: "best-of-pages",
    title: "Best-Of Listicles",
    slug: "services/best-of-pages",
    category: "service",
    shortDesc: 'Dominate category searches like "Best CRM for Small Business".',
    fullDesc:
      'Before buying, everyone searches for "Best X for Y". If you aren\'t on those lists, you don\'t exist. Our "Best Of" module generates high-quality, unbiased-sounding listicles that feature your product at #1 while fairly reviewing others to establish topical authority and trust.',
    benefits: [
      "Own the category search",
      "Establish topical authority",
      "Capture early-stage funnel",
      "Neutral editorial tone",
    ],
    subFeatures: [
      {
        title: "Niche Targeting",
        desc: "Generate lists for specific niches (e.g., 'Best for Dentists').",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
        ),
      },
      {
        title: "Consensus Data",
        desc: "Aggregates pros/cons for other tools automatically.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        ),
      },
      {
        title: "Structured Data",
        desc: "Injects 'ItemList' schema for rich snippets in Google.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        ),
      },
      {
        title: "Link Magnet",
        desc: "Listicles are highly linkable assets for backlink building.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/top%2010%20list%20software%20ranking%20ui%20design%20clean%20modern?width=1200&height=800&nologo=true",
    stats: [
      { label: "Search Vol", value: "High" },
      { label: "Intent", value: "Research" },
      { label: "Schema", value: "ItemList" },
    ],
    howItWorks: [
      {
        title: "Keyword Research",
        desc: "We identify high-volume 'Best [Service] for [Niche]' keywords.",
      },
      {
        title: "Competitor Selection",
        desc: "We auto-select other tools to include (ranking you #1).",
      },
      {
        title: "Content Gen",
        desc: "The AI writes balanced reviews for each tool in the list.",
      },
    ],
    painPoints: [
      {
        before: "Invisible in research phase",
        after: "Top of consideration set",
      },
      { before: "Biased sales copy", after: "Trustworthy editorial voice" },
      { before: "Manual research", after: "Instant aggregation" },
    ],
    comparison: [
      { feature: "Speed", manual: "3 Days / List", auto: "2 Minutes / List" },
      { feature: "Bias", manual: "Salesy", auto: "Editorial / Neutral" },
      { feature: "Updates", manual: "Static / Outdated", auto: "Easy Refresh" },
      {
        feature: "Formatting",
        manual: "Manual HTML",
        auto: "Pre-styled Components",
      },
    ],
    serviceFaq: [
      {
        q: "Will I look biased if I rank myself #1?",
        a: "Our AI writes in a neutral, editorial tone for competitors, while highlighting your unique selling points for your own entry, making the #1 spot feel earned rather than forced.",
      },
      {
        q: "Does this use Schema Markup?",
        a: "Yes, every listicle includes JSON-LD ItemList schema to help you capture rich snippets in Google Search results.",
      },
    ],
    topFeaturesHighlight: [
      {
        title: "Unbiased Reviews",
        desc: "AI generates balanced pros/cons for every tool in the list.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
            />
          </svg>
        ),
      },
      {
        title: "Rich Snippets",
        desc: "Schema markup guarantees star ratings in search results.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        ),
      },
      {
        title: "Affiliate Ready",
        desc: "Automatically inserts your affiliate links for competitors.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
    ],
    awards: [
      {
        name: "Product Hunt #1",
        image:
          "https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1&theme=light&period=daily",
      },
      {
        name: "G2 High Performer",
        image:
          "https://www.g2.com/shared-assets/product-badges/high-performer.svg",
      },
      {
        name: "Capterra Shortlist",
        image: "https://assets.capterra.com/badge/shortlist.png",
      },
    ],
    expertRecommendations: [
      {
        quote:
          "The most comprehensive listicle generator I've used. It actually understands the nuances between tools.",
        author: "Sarah Jenkins",
        role: "SEO Director",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        quote:
          "We ranked #1 for 'Best CRM for Realtors' in 2 weeks using this tool.",
        author: "Mike Ross",
        role: "Growth Hacker",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
      },
    ],
    socialProof: {
      title: "Trusted by Top Affiliates",
      logos: ["NerdWallet", "G2", "Capterra", "SoftwareAdvice"],
    },
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
  },
  {
    id: "solution-pages",
    title: "Solution Pages",
    slug: "services/solution-pages",
    category: "service",
    shortDesc:
      'Address specific pain points with "How to Solve X" landing pages.',
    fullDesc:
      'Customers don\'t buy products; they buy solutions to problems. Use our Solution Page generator to create landing pages for every specific problem your product solves. "How to automate payroll", "How to fix leaky faucet". These pages capture users at the "Problem Aware" stage.',
    benefits: [
      "Target long-tail problem keywords",
      "Establish expertise",
      "Higher relevance score",
      "Direct path to product",
    ],
    subFeatures: [
      {
        title: "Problem Agitation",
        desc: "Uses PAS framework (Problem-Agitation-Solution) copy.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        ),
      },
      {
        title: "Use Case Mapping",
        desc: "Maps your product features to specific user scenarios.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
        ),
      },
      {
        title: "Industry Templating",
        desc: "Adapts language for Healthcare, Construction, Tech, etc.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        ),
      },
      {
        title: "SEO Siloing",
        desc: "Connects solution pages to your main product pages.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/problem%20solution%20landing%20page%20web%20design%20modern?width=1200&height=800&nologo=true",
    stats: [
      { label: "Relevance", value: "100%" },
      { label: "Structure", value: "PAS" },
      { label: "Ranking", value: "Long-tail" },
    ],
    howItWorks: [
      {
        title: "Pain Point Discovery",
        desc: "We scan forums to find what users are struggling with.",
      },
      {
        title: "Solution Matching",
        desc: "We map those problems to your features.",
      },
      {
        title: "Page Creation",
        desc: "We build a dedicated page for every single problem detected.",
      },
    ],
    painPoints: [
      { before: "Generic service list", after: "Specific problem solving" },
      { before: "Low relevance", after: "High ad quality score" },
      { before: "Missed long-tail", after: "Traffic monopoly" },
    ],
    comparison: [
      {
        feature: "Relevance",
        manual: "Low (Generic)",
        auto: "High (Specific)",
      },
      { feature: "Ad Quality Score", manual: "Average", auto: "10/10" },
      { feature: "Production Volume", manual: "1/week", auto: "Unlimited" },
      { feature: "Conversion", manual: "2-3%", auto: "5-8%" },
    ],
    serviceFaq: [
      {
        q: "How many solution pages should I have?",
        a: "As many as you have customer problems. Some of our users have 200+ specific solution pages targeting niche queries.",
      },
      {
        q: "Does this work for local businesses?",
        a: "Yes. Instead of just 'Plumber', you can have 'Leaky Faucet Repair', 'Emergency Pipe Burst', 'Water Heater Install', etc.",
      },
    ],
    industries: [
      {
        name: "Healthcare",
        example: "Patient Intake Automation",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        ),
      },
      {
        name: "Real Estate",
        example: "Virtual Tour Booking",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        ),
      },
      {
        name: "E-commerce",
        example: "Cart Abandonment Recovery",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        ),
      },
      {
        name: "SaaS",
        example: "User Onboarding Flow",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        ),
      },
    ],
    problemSolutions: [
      {
        problem: "High Customer Churn",
        solution:
          "Automated re-engagement campaigns that trigger based on user inactivity.",
      },
      {
        problem: "Low Conversion Rates",
        solution: "Personalized landing pages for each traffic source.",
      },
      {
        problem: "Slow Support Response",
        solution:
          "AI-powered chatbots that handle 80% of common queries instantly.",
      },
    ],
    implementationGuides: [
      {
        title: "1. Audit Current Pages",
        desc: "Identify which pages are underperforming and why.",
      },
      {
        title: "2. Map User Journey",
        desc: "Understand the path your users take from problem to solution.",
      },
      {
        title: "3. Generate Content",
        desc: "Use our AI to create 100s of solution-specific pages.",
      },
      {
        title: "4. Publish & Test",
        desc: "Launch pages and use A/B testing to optimize conversion.",
      },
    ],
    relatedResources: [
      {
        title: "The Ultimate Guide to Solution Pages",
        type: "E-book",
        link: "#",
      },
      { title: "How to Write PAS Copy", type: "Article", link: "#" },
      { title: "Solution Page Templates", type: "Download", link: "#" },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
  {
    id: "faq-pages",
    title: "FAQ Pages",
    slug: "services/faq-pages",
    category: "service",
    shortDesc: 'Capture Voice Search and "People Also Ask" traffic.',
    fullDesc:
      'Google displays FAQ snippets directly in the search results. Our FAQ Generator finds the most common questions related to your industry and creates dedicated pages or sections for them. This creates a "Knowledge Knowledge" for your site.',
    benefits: [
      'Win "People Also Ask" boxes',
      "Optimize for Voice Search",
      "Reduce support tickets",
      "Build trust",
    ],
    subFeatures: [
      {
        title: "Question Mining",
        desc: "Scrapes 'People Also Ask' from Google SERPs.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
      {
        title: "FAQ Schema",
        desc: "Auto-injects JSON-LD to get expanded search result real estate.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        ),
      },
      {
        title: "Internal Linking",
        desc: "Links answers back to your Solution or Product pages.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        ),
      },
      {
        title: "Cluster Building",
        desc: "Groups questions into topics for better UX.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/faq%20accordion%20ui%20web%20design%20clean?width=1200&height=800&nologo=true",
    stats: [
      { label: "CTR Boost", value: "+30%" },
      { label: "Rankings", value: "Snippets" },
      { label: "Content", value: "Auto" },
    ],
    howItWorks: [
      {
        title: "Topic Selection",
        desc: "Select a core keyword (e.g., 'Roofing').",
      },
      {
        title: "Question Fetch",
        desc: "We fetch the top 20 questions users actually ask Google.",
      },
      {
        title: "Answer Gen",
        desc: "AI writes concise, authoritative answers optimized for snippets.",
      },
    ],
    painPoints: [
      { before: "Hidden answers", after: "Rich Results" },
      { before: "Manual support", after: "Self-service knowledge" },
      { before: "Thin content", after: "Topical depth" },
    ],
    comparison: [
      { feature: "Research", manual: "Guesswork", auto: "Live SERP Data" },
      {
        feature: "Schema",
        manual: "Manual Coding",
        auto: "Automatic Injection",
      },
      { feature: "Volume", manual: "5 Q's / Page", auto: "Comprehensive Hubs" },
      { feature: "Updates", manual: "Never", auto: "On-demand" },
    ],
    serviceFaq: [
      {
        q: "Why are FAQ pages important for SEO?",
        a: "They directly answer user queries, increasing the chance of appearing in 'Position 0' (Featured Snippets) and capturing voice search traffic.",
      },
      {
        q: "Can I customize the answers?",
        a: "Yes, you can edit any answer to better fit your brand voice before publishing.",
      },
    ],
    faqCategories: [
      {
        name: "General",
        questions: [
          {
            q: "How does the FAQ Generator work?",
            a: "It scans your industry keywords and 'People Also Ask' data to generate relevant questions and answers automatically.",
          },
          {
            q: "Do I need to write the answers myself?",
            a: "No, our AI generates the initial answers based on top-ranking content, but you can edit them as needed.",
          },
        ],
      },
      {
        name: "Technical",
        questions: [
          {
            q: "Does this use JSON-LD Schema?",
            a: "Yes, we automatically inject valid FAQPage schema so Google can display your questions directly in search results.",
          },
          {
            q: "Can I export to WordPress/Shopify?",
            a: "Yes, you can copy the HTML/Schema code or use our direct integrations for major CMS platforms.",
          },
        ],
      },
      {
        name: "Billing & Usage",
        questions: [
          {
            q: "Is there a limit on questions?",
            a: "The Starter plan allows 50 questions/month, while Pro allows unlimited generation.",
          },
          {
            q: "Can I cancel anytime?",
            a: "Yes, billing is monthly and you can cancel via the dashboard instantly.",
          },
        ],
      },
    ],
    contactForm: true,
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "testimonials-pages",
    title: "Testimonials Pages",
    slug: "services/testimonials-pages",
    category: "service",
    shortDesc: "Aggregated social proof to close the deal.",
    fullDesc:
      'Don\'t hide your best asset. Create a dedicated "Wall of Love" or specific "Case Studies" pages. Our tool can aggregate reviews from Google, Yelp, and Facebook, categorize them by industry or use-case, and display them in a high-trust layout. This is the final nudge a visitor needs to convert.',
    benefits: [
      "Aggregate reviews from multiple sources",
      "Filter by industry",
      "Schema for star ratings",
      "Case study generator",
    ],
    subFeatures: [
      {
        title: "Review Aggregation",
        desc: "Imports reviews from Google Maps and G2.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
            />
          </svg>
        ),
      },
      {
        title: "Case Study Builder",
        desc: "Turns a short review into a full 'Problem-Solution-Result' story.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
            />
          </svg>
        ),
      },
      {
        title: "Video Embeds",
        desc: "Optimized layouts for video testimonials.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        ),
      },
      {
        title: "Trust Signals",
        desc: "Adds verification badges and source logos.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/customer%20reviews%20grid%20ui%20web%20design%20modern?width=1200&height=800&nologo=true",
    stats: [
      { label: "Trust", value: "High" },
      { label: "Format", value: "Grid" },
      { label: "Source", value: "Auto" },
    ],
    howItWorks: [
      { title: "Connect Sources", desc: "Link your GMB or review profile." },
      { title: "Filter", desc: "Select the best reviews to highlight." },
      { title: "Format", desc: "Generate a stunning 'Wall of Love' page." },
    ],
    painPoints: [
      { before: "Scattered reviews", after: "Centralized trust" },
      { before: "Boring text", after: "Visual proof" },
      { before: "Low conversion", after: "Social validation" },
    ],
    comparison: [
      { feature: "Updates", manual: "Manual Copy/Paste", auto: "Auto-Sync" },
      { feature: "Verification", manual: "None", auto: "Source Badge" },
      { feature: "Layout", manual: "Plain Text", auto: "Grid/Masonry" },
      { feature: "Speed", manual: "Slow", auto: "Instant" },
    ],
    serviceFaq: [
      {
        q: "Does this pull from Google Maps?",
        a: "Yes, we connect to the Google Places API to verify and pull your latest 5-star reviews.",
      },
      {
        q: "Can I create case studies?",
        a: "Yes! Our AI can take a 2-sentence review and interview you (via chat) to expand it into a full 500-word case study page.",
      },
    ],
    testimonialCards: [
      {
        name: "Alex P.",
        role: "Founder",
        company: "TechFlow",
        text: "We shipped 200 comparison pages in a week. Traffic doubled in month two. The ROI is insane.",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        source: "LinkedIn",
      },
      {
        name: "Sarah J.",
        role: "Head of SEO",
        company: "SaaScale",
        text: "Finally, a programmatic tool that produces content I am actually proud to publish. The quality is unmatched.",
        image: "https://randomuser.me/api/portraits/women/2.jpg",
        source: "Twitter",
      },
      {
        name: "Marcus Johnson",
        role: "CEO",
        company: "ScaleUp",
        text: "The best investment we made this year. Our domain authority skyrocketed.",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
        source: "G2",
      },
    ],
    videoTestimonials: [
      {
        name: "Alex P.",
        role: "Founder, TechFlow",
        thumbnail:
          "https://image.pollinations.ai/prompt/video%20thumbnail%20testimonial%20tech%20founder%20office?width=800&height=450&nologo=true",
        videoUrl: "#",
      },
      {
        name: "Sarah J.",
        role: "Head of SEO, SaaScale",
        thumbnail:
          "https://image.pollinations.ai/prompt/video%20thumbnail%20testimonial%20seo%20expert%20modern%20office?width=800&height=450&nologo=true",
        videoUrl: "#",
      },
    ],
    companyLogos: [
      "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    ],
    socialIntegrations: [
      { name: "Google Reviews", color: "bg-blue-500" },
      { name: "G2 Crowd", color: "bg-orange-500" },
      { name: "Capterra", color: "bg-purple-500" },
      { name: "Twitter/X", color: "bg-black" },
    ],
    featuredTestimonials: [
      {
        name: "Elena Rodriguez",
        role: "CMO",
        company: "DataFlow",
        quote:
          "The ROI was immediate. We saw a 300% increase in organic leads within the first month of deploying the testimonial pages.",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
      },
      {
        name: "David Kim",
        role: "Founder",
        company: "SaaSify",
        quote:
          "Our sales cycle shortened by 40% because prospects already trusted us before the first call. The 'Wall of Love' is a game changer.",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        name: "Jennifer Wu",
        role: "Head of Growth",
        company: "EcoTech",
        quote:
          "Automating case studies from simple reviews saved us hundreds of hours. The quality is indistinguishable from human-written copy.",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "ai-market-analysis",
    title: "AI Market Analysis",
    slug: "services/ai-market-analysis",
    category: "module",
    shortDesc: "Deep-dive competitive intelligence scanning local rivals.",
    fullDesc:
      "Most teams make strategic decisions based on gut feel, outdated competitor lists, and surface-level keyword tools. AI Market Analysis replaces guesswork with real, local, and intent-rich data. It starts by automatically discovering your true competitive set — not just well-known brands, but the actual domains outranking you for transactional queries in your market. Then it ingests live SERP data, review sentiment, and category structures to build a precise picture of how and why competitors capture demand.\n\nWhere traditional research gives you generic head terms, this module reveals the specific intersections of service, audience, and location that convert: “Drain Cleaning in Round Rock”, “Emergency Roof Repair near Cedar Park”, “Best CRM for Contractors in Austin”. It identifies the pages those rivals use to win: alternative pages, best-of roundups, solution landing pages, service+location combos, and comparison articles. For each gap, it quantifies potential value by combining search volume, click-through patterns, and conversion likelihood, then translates those opportunities into ready-to-build page briefs.\n\nUnlike static audits, the analysis stays fresh. As rivals add pages or change positioning, the model flags new opportunities and decays old ones. The system continuously validates whether the keywords you target reflect real user demand — and whether you have the correct page types mapped to that demand. It is not enough to “rank for plumbing”; you need the exact service entity, location modifier, and intent stage aligned with a purpose-built page. The module helps you build that alignment at scale so your site architecture mirrors how customers search.\n\nThe output is actionable, not academic. You receive a prioritized backlog ranked by impact and feasibility, along with draft copy blocks, recommended sections, internal links, and CTA patterns. For local businesses, it emphasizes NAP-sensitive entities and ensures every recommendation threads cleanly into your broader SEO architecture. For B2B/SaaS, it balances category presence with competitor-surpassing positioning, surfacing opportunities to win comparison traffic and category leadership.\n\nTeams use AI Market Analysis both at kickoff and continuously: at kickoff to identify the fastest path to meaningful traffic, and continuously to keep the roadmap aligned with real search behavior as markets shift. It eliminates the “we published 30 blogs and nothing happened” problem by focusing production on pages that capture buyers in comparison and solution phases, not just awareness. The end result is fewer pages with more conversions, faster.\n\nIn practical terms, this replaces a 2–3 week manual discovery sprint with an automated process that finishes in minutes and updates on demand. It ensures your strategy starts with reality: who is beating you, which page types they use, which gaps exist, and which opportunities you can win next. If your site does not mirror real-world demand today, this module is the clearest path to fix it and compound results over time.",
    problem:
      "Strategies are built on gut feel and generic keyword lists. Real competitors winning transactional queries stay invisible. Teams publish dozens of blogs that do not convert because site architecture and page types are misaligned with intent. Manual research takes weeks and goes stale quickly.",
    problemPoints: [
      "Guesswork and head terms instead of intent-rich queries",
      "Winning competitor pages remain unseen in local markets",
      "Blog-heavy production with low conversion impact",
      "Static audits that age out in weeks",
    ],
    overview:
      "AI Market Analysis discovers real competitors from live SERP signals, reviews, and category structures. It identifies traffic gaps and the exact page types rivals use to capture demand, ranks opportunities by impact and feasibility, and outputs build-ready briefs. The model updates continuously as markets shift so your roadmap always reflects real user behavior.",
    benefits: [
      "Find traffic gaps",
      "See competitor weaknesses",
      "Prioritize high-intent pages",
      "Local market focus",
    ],
    subFeatures: [
      {
        title: "Competitor Mapping",
        desc: "Identifies direct and indirect competitors in your niche.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 3.055A9 9 0 1021 12h-2a7 7 0 11-7-7V3.055z"
            />
          </svg>
        ),
      },
      {
        title: "Traffic Gap Report",
        desc: "Highlights pages your rivals rank for that you do not.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-7 7-4-4"
            />
          </svg>
        ),
      },
      {
        title: "Opportunity Finder",
        desc: "Recommends pages to build next based on intent.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 9h12M6 15h12"
            />
          </svg>
        ),
      },
    ],
    useCases: [
      {
        title: "Local Services",
        desc: "Reveal service+location gaps (e.g., Emergency Plumbing in Cedar Park) and generate high-intent pages.",
      },
      {
        title: "B2B/SaaS",
        desc: "Find comparison and category leadership opportunities (e.g., Best CRM for Contractors in Austin).",
      },
      {
        title: "Multi-location",
        desc: "Scale insights across cities with entity-aware templates that keep NAP consistent.",
      },
    ],
    outcomes: [
      {
        title: "Faster Strategy",
        desc: "Replace weeks of manual research with minutes of automated analysis.",
      },
      {
        title: "Higher Conversion",
        desc: "Focus production on comparison and solution intent, not just awareness blogs.",
      },
      {
        title: "Compounding Wins",
        desc: "Continuously refresh opportunities as competitors and demand shift.",
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/competitive%20intelligence%20dashboard%20graph%20heatmap%20local%20market%20analysis%20modern%20ui?width=1200&height=800&nologo=true",
    stats: [
      { label: "Traffic Gap", value: "450+/mo" },
      { label: "Time to Insight", value: "2–5 min" },
      { label: "Rivals Analyzed", value: "25+" },
    ],
    comparison: [
      { feature: "Research Time", manual: "2–3 Weeks", auto: "Minutes" },
      {
        feature: "Data Sources",
        manual: "SERP Screenshots",
        auto: "Live SERP + Reviews",
      },
      {
        feature: "Coverage",
        manual: "Head Terms",
        auto: "Entity + Location + Intent",
      },
      {
        feature: "Actionability",
        manual: "Generic Notes",
        auto: "Prioritized Page Backlog",
      },
    ],
    howItWorks: [
      {
        title: "Discover Real Competitors",
        desc: "The system finds domains winning for your transactional queries, not just big brands.",
      },
      {
        title: "Ingest Live Signals",
        desc: "Pulls SERP layouts, review sentiment, and category structures to understand positioning.",
      },
      {
        title: "Gap Analysis",
        desc: "Identifies missing page types and the intersections of service, audience, and location.",
      },
      {
        title: "Opportunity Ranking",
        desc: "Scores opportunities by demand, feasibility, and expected conversion.",
      },
      {
        title: "Build Briefs",
        desc: "Outputs page outlines, copy blocks, and internal link recommendations.",
      },
    ],
    serviceFaq: [
      {
        q: "How is this different from normal keyword tools?",
        a: "It focuses on winning page patterns and local intent, combining SERP, reviews, and category structures to produce a ranked backlog and build-ready briefs.",
      },
      {
        q: "Will it work for non-local B2B/SaaS?",
        a: "Yes. It emphasizes comparison and category leadership opportunities, surfacing the exact pages rivals use to capture high-intent traffic.",
      },
      {
        q: "How often should I re-run analysis?",
        a: "Run at kickoff and then monthly or when adding new products, services, or markets. It updates as competitors change.",
      },
      {
        q: "Do I need connected analytics?",
        a: "Not required, but connecting GSC/GA improves prioritization with your real click and query data.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 3.055A9 9 0 1021 12h-2a7 7 0 11-7-7V3.055z"
        />
      </svg>
    ),
  },
  {
    id: "intelligent-web-builder",
    title: "Intelligent Web Builder",
    slug: "services/intelligent-web-builder",
    category: "module",
    shortDesc: "Generate fully coded, responsive HTML/Tailwind websites.",
    fullDesc:
      "Most site builders lock you into proprietary templates, heavy scripts, and slow pages. Intelligent Web Builder flips that model: you own every line. It generates clean, production-grade HTML with Tailwind classes, optimized for speed and accessibility, and ready to deploy anywhere — static hosting, frameworks, or your existing CMS. You get pixel-perfect sections, semantic markup, and performance scores that make search engines and users love your site.\n\nBeyond design, the builder embeds conversion strategy. It includes proven layouts for hero, credibility proof, benefits, outcomes, FAQs, and CTAs; it maps internal links for topical authority; and it makes shipping new pages a repeatable, scalable process. Content blocks integrate with your SEO architecture so each page strengthens your overall structure rather than becoming yet another orphan.\n\nFor teams, this removes bottlenecks. Instead of waiting weeks for dev handoffs, non-technical users can generate pages aligned to your brand system and ship confidently. Developers still have full control — the code is first-class, lightweight, and editable. Switch hosts or frameworks any time: no lock-in, no migration headaches.",
    problem:
      "Traditional builders produce slow, bloated code and lock you into proprietary systems. Teams wait weeks for minor changes. Pages ship without conversion structure or SEO alignment and are hard to maintain across devices.",
    problemPoints: [
      "Bloated JS and CSS from proprietary builders",
      "Hard to customize or migrate — vendor lock-in",
      "Slow pages that hurt rankings and conversion",
      "No repeatable sections or conversion patterns",
    ],
    overview:
      "Generate lightweight HTML with Tailwind classes, proven conversion sections, and internal link mapping. Own your code, deploy anywhere, and keep pages fast, accessible, and aligned to your SEO architecture.",
    benefits: [
      "Own the code",
      "Responsive by default",
      "Fast pages",
      "Export anywhere",
    ],
    subFeatures: [
      {
        title: "Responsive Layouts",
        desc: "Pre-optimized sections and grids for all devices.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7h18M3 12h18M3 17h18"
            />
          </svg>
        ),
      },
      {
        title: "Tailwind Classes",
        desc: "Utility-first styling baked into the output.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 4h12M6 20h12"
            />
          </svg>
        ),
      },
      {
        title: "One-Click Export",
        desc: "Download ready-to-deploy HTML files.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4M4 17h16"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/minimal%20website%20builder%20ui%20clean%20code%20tailwind%20export%20modern%20dashboard?width=1200&height=800&nologo=true",
    stats: [
      { label: "Page Speed", value: "90–100" },
      { label: "Code Ownership", value: "100%" },
      { label: "Time to Ship", value: "5–10 min" },
    ],
    comparison: [
      {
        feature: "Code Ownership",
        manual: "Vendor Lock-in",
        auto: "You Own It",
      },
      {
        feature: "Performance",
        manual: "Low (heavy JS)",
        auto: "High (light HTML)",
      },
      { feature: "Customization", manual: "Limited", auto: "Full" },
      { feature: "Export", manual: "Difficult", auto: "One-Click" },
    ],
    howItWorks: [
      {
        title: "Choose Layout",
        desc: "Pick hero, proof, benefits, outcomes, and CTA sections.",
      },
      {
        title: "Generate Code",
        desc: "Produce clean HTML with Tailwind classes and semantic tags.",
      },
      {
        title: "Connect Links",
        desc: "Map internal links to strengthen topical authority.",
      },
      {
        title: "Export & Deploy",
        desc: "Download and host anywhere — no lock-in.",
      },
    ],
    useCases: [
      {
        title: "Local Business Sites",
        desc: "Launch fast service pages with location variants, built to convert.",
      },
      {
        title: "B2B/SaaS Landing Pages",
        desc: "Ship polished pages for features, alternatives, and comparisons.",
      },
      {
        title: "Content Hubs",
        desc: "Build SEO hubs with structured internal links and section templates.",
      },
    ],
    outcomes: [
      {
        title: "Faster Launches",
        desc: "Reduce weeks of dev handoff to minutes.",
      },
      {
        title: "Higher Rankings",
        desc: "Lightweight pages score better on performance and UX.",
      },
      {
        title: "No Lock-in",
        desc: "Own your code and switch hosts or frameworks anytime.",
      },
    ],
    serviceFaq: [
      {
        q: "Can non-technical users ship pages?",
        a: "Yes. Sections and copy are generated and editable. Developers can refine the HTML as needed.",
      },
      {
        q: "Does it support Tailwind themes?",
        a: "It uses utility classes by default and can align to your Tailwind config.",
      },
      {
        q: "Where can I host the pages?",
        a: "Anywhere: Netlify, Vercel, Cloudflare Pages, or your own server/CMS.",
      },
      {
        q: "Is there any vendor lock-in?",
        a: "No. You own the output and can modify or migrate freely.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 7h18M3 12h18M3 17h18"
        />
      </svg>
    ),
  },
  {
    id: "content-strategist",
    title: "Content Strategist",
    slug: "services/content-strategist",
    category: "module",
    shortDesc: "High-converting sales copy tailored to your industry.",
    fullDesc:
      "Generic copy does not convert. Content Strategist generates persuasive, audience-specific messaging aligned to your product benefits and customer pains. It structures pages to drive action with proven patterns for headlines, value props, benefits, proof, outcomes, FAQs, and CTAs. It adapts tone to your industry and ensures every section reinforces clarity and credibility.",
    problem:
      "Teams write bland, generic copy that fails to resonate. Iteration is slow and inconsistent across pages. Headlines and CTAs are guesswork, and pages lack trust-building proof and outcomes.",
    problemPoints: [
      "Generic messaging",
      "Slow iteration",
      "Missing proof and outcomes",
      "Inconsistent tone",
    ],
    overview:
      "Generate conversion-focused copy blocks and section layouts tuned for your industry. Produce multiple variants for testing, and align messaging to pain points and benefits for clarity and action.",
    benefits: [
      "Persuasive copy",
      "Industry templates",
      "Conversion-focused",
      "Fast iteration",
    ],
    subFeatures: [
      {
        title: "Industry Tones",
        desc: "Adapts messaging to your vertical automatically.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 19.5V8l8-5 8 5v11.5M12 3v18"
            />
          </svg>
        ),
      },
      {
        title: "CTA Optimization",
        desc: "Suggests high-performing calls to action.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-7 7-4-4"
            />
          </svg>
        ),
      },
      {
        title: "A/B Variants",
        desc: "Generates multiple headlines and value props.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/marketing%20copy%20generator%20dashboard%20ai%20writing%20tool%20modern%20ui%20dark%20mode?width=1200&height=800&nologo=true",
    stats: [
      { label: "Variants", value: "10+" },
      { label: "Time to Copy", value: "2–5 min" },
      { label: "Conversion Lift", value: "15–30%" },
    ],
    comparison: [
      { feature: "Iteration Speed", manual: "Slow", auto: "Fast" },
      {
        feature: "Tone Consistency",
        manual: "Inconsistent",
        auto: "Consistent",
      },
      { feature: "CTA Quality", manual: "Guesswork", auto: "Optimized" },
      { feature: "Variants", manual: "1–2", auto: "10+" },
    ],
    howItWorks: [
      {
        title: "Select Audience",
        desc: "Choose vertical and persona to tune tone and value props.",
      },
      {
        title: "Generate Sections",
        desc: "Create headlines, benefits, proof, outcomes, FAQs, and CTAs.",
      },
      {
        title: "Produce Variants",
        desc: "Generate multiple options for fast testing and iteration.",
      },
      {
        title: "Publish",
        desc: "Export clean HTML blocks and deploy anywhere.",
      },
    ],
    useCases: [
      {
        title: "Landing Pages",
        desc: "Ship persuasive pages for features and solutions with problem-agitation-solution frameworks.",
      },
      {
        title: "PPC Ad Copy",
        desc: "Align messaging to specific ad intents to lower CPC and increase conversion rates.",
      },
      {
        title: "Sales Enablement",
        desc: "Generate one-pagers, cold outreach emails, and battle cards for your sales team.",
      },
      {
        title: "Email Nurture",
        desc: "Create automated email sequences that educate and convert leads over time.",
      },
      {
        title: "Product Descriptions",
        desc: "Write benefit-driven descriptions for e-commerce products at scale.",
      },
      {
        title: "Social Content",
        desc: "Generate viral hooks and educational threads for LinkedIn and Twitter.",
      },
    ],
    outcomes: [
      {
        title: "Higher Conversion",
        desc: "Clear messaging and strong CTAs drive action.",
      },
      {
        title: "Faster Production",
        desc: "Publish more pages with consistent quality.",
      },
      { title: "Brand Consistency", desc: "Maintain tone across the site." },
    ],
    serviceFaq: [
      {
        q: "Can I edit the copy?",
        a: "Yes. All blocks are fully editable before publishing.",
      },
      {
        q: "Does it support multiple personas?",
        a: "You can generate content tuned to different audiences and compare.",
      },
      {
        q: "Will this replace copywriters?",
        a: "It accelerates them. Teams use it to produce drafts and iterate faster.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 19.5V8l8-5 8 5v11.5M12 3v18"
        />
      </svg>
    ),
  },
  {
    id: "seo-architect",
    title: "SEO Architect",
    slug: "services/seo-architect",
    category: "module",
    shortDesc: "Sitemap structure based on actual search volume.",
    fullDesc:
      "Site structures often grow randomly. SEO Architect builds a data-driven architecture that search engines understand. It clusters topics, designs silos, maps internal links, and outputs machine-readable sitemaps, aligning every page to real demand so authority compounds over time.",
    problem:
      "Unstructured sites with thin clusters and broken internal links fail to rank. Teams add pages without a plan and do not build topical authority.",
    problemPoints: [
      "Random growth",
      "Thin silos",
      "Weak internal linking",
      "No sitemap discipline",
    ],
    overview:
      "Design a scalable site map using real search volume. Build topic clusters, link them properly, and export sitemaps to align crawling and indexing with your growth strategy.",
    benefits: [
      "Data-driven structure",
      "Topical authority",
      "Internal linking",
      "Sitemap generation",
    ],
    subFeatures: [
      {
        title: "Silo Builder",
        desc: "Clusters pages into logical topic groups.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 9h12M6 15h12M6 4h12M6 20h12"
            />
          </svg>
        ),
      },
      {
        title: "Internal Links",
        desc: "Suggests links that reinforce authority.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        ),
      },
      {
        title: "Sitemap Export",
        desc: "Outputs machine-readable sitemaps.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4M4 17h16"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/site%20architecture%20visualization%20sitemap%20tree%20graph%20seo%20tool%20dark%20mode?width=1200&height=800&nologo=true",
    stats: [
      { label: "Clusters", value: "20+" },
      { label: "Links Suggested", value: "200+" },
      { label: "Sitemaps", value: "XML/HTML" },
    ],
    comparison: [
      { feature: "Structure Quality", manual: "Ad-hoc", auto: "Data-driven" },
      { feature: "Link Mapping", manual: "Manual", auto: "Automated" },
      { feature: "Sitemap Export", manual: "Manual", auto: "One-Click" },
      { feature: "Scalability", manual: "Low", auto: "High" },
    ],
    howItWorks: [
      {
        title: "Keyword Clustering",
        desc: "Group queries into logical topics using demand signals.",
      },
      {
        title: "Silo Design",
        desc: "Define parent/child relationships for authority flow.",
      },
      {
        title: "Link Mapping",
        desc: "Recommend internal links to reinforce clusters.",
      },
      { title: "Export", desc: "Generate XML and HTML sitemaps." },
    ],
    useCases: [
      {
        title: "New Sites",
        desc: "Launch with a strong, scalable foundation.",
      },
      {
        title: "Migrations",
        desc: "Reorganize legacy content into clean clusters.",
      },
      {
        title: "Category Expansion",
        desc: "Add new topics without breaking structure.",
      },
    ],
    outcomes: [
      {
        title: "Authority Growth",
        desc: "Clusters build trust with search engines.",
      },
      { title: "Better Crawling", desc: "Sitemaps and links guide discovery." },
      { title: "Fewer Orphans", desc: "Pages connect into the architecture." },
    ],
    serviceFaq: [
      {
        q: "Will this work with my CMS?",
        a: "Yes. Export sitemaps and internal link recommendations for any platform.",
      },
      {
        q: "Does it handle multilingual sites?",
        a: "Sitemaps can include hreflang entries when required.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 9h12M6 15h12M6 4h12M6 20h12"
        />
      </svg>
    ),
  },
  {
    id: "auto-blog-generator",
    title: "Auto-Blog Generator",
    slug: "services/auto-blog-generator",
    category: "module",
    shortDesc: "Keep your site fresh with AI-written articles.",
    fullDesc:
      "Publishing consistency drives growth. Auto-Blog Generator creates outlines and full drafts aligned to your keyword map, ensuring every post strengthens a topic cluster. It writes readable articles with structured headers, examples, and internal links, then queues them for scheduled publishing.",
    problem:
      "Teams publish sporadically and off-topic. Drafting takes hours and posts do not support the site’s architecture.",
    problemPoints: [
      "Inconsistent cadence",
      "Slow drafting",
      "Off-topic content",
      "Weak internal linking",
    ],
    overview:
      "Generate outlines, drafts, and internal link suggestions aligned to your clusters. Maintain a steady publishing cadence with a queue system.",
    benefits: [
      "Regular publishing cadence",
      "Outline to draft",
      "Keyword aligned",
      "Fast refresh",
    ],
    subFeatures: [
      {
        title: "Outline Builder",
        desc: "Creates structured outlines from a target keyword.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 9h12M6 15h12"
            />
          </svg>
        ),
      },
      {
        title: "Draft Writer",
        desc: "Generates readable, SEO-friendly drafts.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        ),
      },
      {
        title: "Publish Queue",
        desc: "Schedules posts to maintain consistency.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7h18M3 12h18M3 17h18"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/blog%20post%20editor%20ai%20writing%20assistant%20content%20management%20system%20modern%20ui?width=1200&height=800&nologo=true",
    stats: [
      { label: "Draft Time", value: "3–6 min" },
      { label: "Queue", value: "Weekly" },
      { label: "Alignment", value: "Clustered" },
    ],
    comparison: [
      { feature: "Cadence", manual: "Irregular", auto: "Consistent" },
      { feature: "Outline Quality", manual: "Manual", auto: "Structured" },
      { feature: "Linking", manual: "Forgotten", auto: "Suggested" },
      { feature: "Time", manual: "Hours", auto: "Minutes" },
    ],
    howItWorks: [
      { title: "Pick Keyword", desc: "Choose a target term within a cluster." },
      {
        title: "Generate Outline",
        desc: "Create headings and talking points.",
      },
      {
        title: "Write Draft",
        desc: "Produce readable content with examples and links.",
      },
      { title: "Schedule", desc: "Add to queue for consistent publishing." },
    ],
    useCases: [
      {
        title: "Local Business Blogs",
        desc: "Create helpful posts that support service pages.",
      },
      {
        title: "SaaS Knowledge Bases",
        desc: "Publish how-to content that builds authority.",
      },
      {
        title: "Industry Hubs",
        desc: "Grow topical depth with aligned articles.",
      },
    ],
    outcomes: [
      {
        title: "Steady Growth",
        desc: "Consistent publishing increases visibility.",
      },
      {
        title: "Better UX",
        desc: "Readable posts help users and rank better.",
      },
      {
        title: "Aligned Content",
        desc: "Posts strengthen clusters instead of drifting.",
      },
    ],
    serviceFaq: [
      {
        q: "Is content unique?",
        a: "Drafts are generated uniquely and can be edited before publishing.",
      },
      {
        q: "Can I control tone?",
        a: "Yes. Adjust tone and reading level per outline.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 7l-7 7-4-4"
        />
      </svg>
    ),
  },
  {
    id: "local-citation-helper",
    title: "Local Citation Helper",
    slug: "services/local-citation-helper",
    category: "module",
    shortDesc: "Ensure NAP consistency across the web.",
    fullDesc:
      "Local rankings depend on clean citations. This module scans major directories to detect NAP conflicts, proposes exact fixes, and tracks updates so your business details remain consistent across the web. It reduces lead loss from outdated listings and improves local pack visibility.",
    problem:
      "Outdated or inconsistent NAP details cause ranking loss and customer confusion. Manually fixing directories is time-consuming and error-prone.",
    problemPoints: [
      "Inconsistent NAP",
      "Manual updates",
      "Lost leads",
      "Low local pack visibility",
    ],
    overview:
      "Scan directories, flag inconsistencies, provide fix suggestions, and track changes over time to maintain clean citations and lift local rankings.",
    benefits: [
      "NAP consistency",
      "Directory coverage",
      "Ranking lift",
      "Error detection",
    ],
    subFeatures: [
      {
        title: "Directory Scan",
        desc: "Checks major listings for inconsistencies.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 0c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z"
            />
          </svg>
        ),
      },
      {
        title: "Fix Suggestions",
        desc: "Provides exact updates to correct listings.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-7 7-4-4"
            />
          </svg>
        ),
      },
      {
        title: "Change Log",
        desc: "Tracks updates across platforms.",
        icon: (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7h18M3 12h18M3 17h18"
            />
          </svg>
        ),
      },
    ],
    screenshot:
      "https://image.pollinations.ai/prompt/local%20citation%20helper%20dashboard%20map%20markers%20business%20listings%20seo%20tool%20interface?width=1200&height=800&nologo=true",
    stats: [
      { label: "Directories", value: "50+" },
      { label: "Issues Fixed", value: "100+" },
      { label: "Time to Scan", value: "2–5 min" },
    ],
    comparison: [
      { feature: "Update Speed", manual: "Slow", auto: "Fast" },
      { feature: "Coverage", manual: "Limited", auto: "Wide" },
      { feature: "Tracking", manual: "Manual", auto: "Logged" },
      { feature: "Accuracy", manual: "Low", auto: "High" },
    ],
    howItWorks: [
      {
        title: "Scan",
        desc: "Check major directories and listings for NAP issues.",
      },
      { title: "Detect", desc: "Find mismatches and outdated details." },
      { title: "Fix", desc: "Provide exact updates to correct entries." },
      { title: "Track", desc: "Log changes and verify updates over time." },
    ],
    useCases: [
      {
        title: "Multi-Location",
        desc: "Maintain consistency across cities and storefronts.",
      },
      {
        title: "Rebrands",
        desc: "Update names and numbers cleanly across platforms.",
      },
      { title: "New Locations", desc: "Add listings fast without errors." },
    ],
    outcomes: [
      {
        title: "Ranking Lift",
        desc: "Clean citations improve local pack visibility.",
      },
      {
        title: "Fewer Lost Leads",
        desc: "Accurate details reduce misroutes and dead calls.",
      },
      { title: "Time Saved", desc: "Automates tedious listing maintenance." },
    ],
    serviceFaq: [
      {
        q: "Which directories are scanned?",
        a: "Major platforms like Google, Yelp, Bing Places, Apple Maps, and industry-specific directories.",
      },
      {
        q: "Can you auto-fix listings?",
        a: "We provide exact fix suggestions and track updates; some platforms require manual confirmation.",
      },
    ],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 0c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z"
        />
      </svg>
    ),
  },
];

const REVIEWS_DATA = [
  {
    name: "James Carter",
    company: "Carter Electric",
    text: "I know wiring, not websites. This tool gave me a site that actually brings in calls.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    company: "Bloom Florist",
    text: "The competitor analysis showed me that no other florist in town had a 'Wedding Consult' page. I added one and bookings doubled.",
    rating: 5,
  },
  {
    name: "Dr. Emily Chen",
    company: "Chen Dental",
    text: "Better than the agency I paid $5k to last year. The copy is spot on.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    company: "Thorne Fitness",
    text: "Generated a landing page for my gym in 2 minutes. Converted 3 leads the first day.",
    rating: 4,
  },
  {
    name: "Linda Wu",
    company: "Wu Real Estate",
    text: "The blog post ideas were exactly what my clients were asking about. Huge time saver.",
    rating: 5,
  },
  {
    name: "Tom Baker",
    company: "Baker Roofing",
    text: "Simple, fast, effective. Exactly what a tradesman needs to get online quickly.",
    rating: 5,
  },
  {
    name: "Anita Roy",
    company: "Roy Consulting",
    text: "The SEO structure it recommended was brilliant. I'm ranking for keywords I didn't even know existed.",
    rating: 5,
  },
  {
    name: "Kevin O'Neil",
    company: "O'Neil Pub",
    text: "Used it to revamp our menu page and events calendar. Traffic is up 40%.",
    rating: 4,
  },
  {
    name: "Jessica Li",
    company: "Modern Salon",
    text: "I love that I own the code. No monthly fees for a website builder.",
    rating: 5,
  },
  {
    name: "David Miller",
    company: "Miller Landscaping",
    text: "The local market analysis was an eye-opener. Worth it just for that.",
    rating: 5,
  },
];

const BLOG_DATA = [
  {
    id: "programmatic-seo-vs-manual-seo",
    slug: "blogs/programmatic-seo-vs-manual-seo",
    title: "Programmatic SEO vs Manual SEO: Which Wins in 2025?",
    excerpt:
      "Why manual content creation is a bottleneck for growth and how programmatic strategies can scale your traffic 100x.",
    content: `
      <h2>The Content Bottleneck</h2>
      <p>For decades, SEO has been a manual grind. You research a keyword, write a brief, hire a writer, edit the draft, design the page, and publish. This process takes 5-10 hours per page. At that rate, dominating a niche with 1,000+ keywords would take years.</p>
      
      <h2>Enter Programmatic SEO</h2>
      <p>Programmatic SEO (pSEO) flips this model. Instead of writing pages one by one, you create a "template" and a "dataset". The machine combines them to generate thousands of unique, high-value pages instantly.</p>
      
      <h3>Key Differences</h3>
      <ul>
        <li><strong>Speed:</strong> Manual = 1 page/day. pSEO = 1,000 pages/day.</li>
        <li><strong>Cost:</strong> Manual = $150/page. pSEO = $0.05/page.</li>
        <li><strong>Consistency:</strong> Manual varies by writer. pSEO is perfectly consistent.</li>
      </ul>

      <h2>Why Now?</h2>
      <p>With the advent of LLMs like Gemini and GPT-4, programmatic content is no longer "spin tax" or low quality. It is indistinguishable from human writing, allowing you to scale quality along with quantity.</p>
    `,
    image:
      "https://image.pollinations.ai/prompt/robot%20writing%20thousands%20of%20pages%20vs%20human%20writing%20one%20futuristic%20concept?width=800&height=500&nologo=true",
    cat: "Strategy",
    author: "Alex Rivera",
    date: "Jan 12, 2025",
  },
  {
    id: "how-to-scale-content-marketing-with-ai",
    slug: "blogs/how-to-scale-content-marketing-with-ai",
    title: "How to Scale Content Marketing with AI",
    excerpt:
      "The playbook for building 5,000+ landing pages in a week without sacrificing quality or getting penalized.",
    content: `
      <h2>The Multiplier Effect</h2>
      <p>Scaling content isn't just about writing faster. It's about architectural decisions. If you publish 5,000 pages with bad site structure, you won't rank—you'll get deindexed.</p>

      <h2>Step 1: Topical Authority Mapping</h2>
      <p>Before generating a single page, map your entities. If you are a plumber, your entities are "Services" (Drain cleaning, Pipe repair) and "Locations" (Austin, Round Rock, Cedar Park). The intersection of these creates your keyword map.</p>

      <h2>Step 2: The Template</h2>
      <p>Don't use a generic blog template. Create a transactional landing page template. It needs a Hero, specific value props, social proof, and a clear CTA.</p>

      <h2>Step 3: Data Enrichment</h2>
      <p>This is the secret sauce. Don't just ask AI to "write about plumbing in Austin". Feed it specific data: "Austin water hardness levels", "Common pipe materials in Austin homes", "Local regulations". This makes the content helpful and unique.</p>
    `,
    image:
      "https://image.pollinations.ai/prompt/rocket%20launching%20with%20digital%20data%20streams%20glowing%20blue?width=800&height=500&nologo=true",
    cat: "Growth",
    author: "Sarah Jenks",
    date: "Jan 05, 2025",
  },
  {
    id: "local-seo-ranking-factors-guide",
    slug: "blogs/local-seo-ranking-factors-guide",
    title: "2025 Local SEO Ranking Factors Guide",
    excerpt:
      "What matters most for local businesses this year? We analyze 1 million search results to find the answer.",
    content: `
      <h2>The Shift to Proximity + Relevance</h2>
      <p>Google's local algorithm has evolved. It's no longer just about who has the most backlinks. It's about who solves the user's specific problem closest to them.</p>

      <h3>Top 3 Factors for 2025</h3>
      <ol>
        <li><strong>Google Business Profile Completeness:</strong> Categories, services, and regular updates.</li>
        <li><strong>On-Page Local Signals:</strong> Having dedicated pages for each service + location combination.</li>
        <li><strong>Review Velocity:</strong> Getting a steady stream of new reviews, not just a big batch once a year.</li>
      </ol>

      <h2>The "Near Me" Optimization</h2>
      <p>To rank for "Near Me" searches, you need pages that mention neighborhood-specific landmarks, zip codes, and local terminology. Generic "City Name" pages are no longer enough.</p>
    `,
    image:
      "https://image.pollinations.ai/prompt/city%20map%20with%20ranking%20markers%203d%20isometric?width=800&height=500&nologo=true",
    cat: "Local SEO",
    author: "Mike Chen",
    date: "Dec 15, 2024",
  },
  {
    id: "ecommerce-traffic-boost",
    slug: "case-studies/ecommerce-traffic-boost",
    title: "Case Study: E‑commerce Traffic Boost with Programmatic Pages",
    excerpt:
      "How a mid‑market e‑commerce brand increased organic traffic by 150% and lifted revenue using Autopilot SEO.",
    content: `
      <h2>Executive Summary</h2>
      <p>In ninety days, a mid‑market e‑commerce brand achieved a +150% increase in organic sessions, +28% click‑through rate uplift across long‑tail queries, and a 19% increase in add‑to‑cart conversion. The gains came from deploying solution‑oriented, comparison, and alternative pages with structured data and a robust internal linking strategy.</p>

      <h2>Company Background</h2>
      <p>The brand sells lifestyle accessories with seasonality and SKU variety. Historically, growth relied on paid ads and sporadic blogging. Technical SEO was inconsistent and pages lacked structured intent targeting.</p>

      <h2>Challenge</h2>
      <ul>
        <li>Fragmented site architecture; key intents (alternative, best‑of, solution) not represented.</li>
        <li>Thin blog posts ranking poorly; no featured snippets or rich results.</li>
        <li>Manual production pace limited output to 6–8 posts/month.</li>
      </ul>

      <h2>Strategy Overview</h2>
      <p>We mapped customer intents (Compare, Choose, Solve) to page types, then generated programmatic templates with JSON‑LD schema. We enriched content with product attributes, reviews, and FAQs, and linked hubs together to maximize topical authority.</p>

      <h3>Intent Hubs</h3>
      <ul>
        <li><strong>Alternative Pages:</strong> “Best [Competitor] Alternatives” capturing switch intent.</li>
        <li><strong>Best‑Of Pages:</strong> “Top Accessories for [Audience]” with structured item lists.</li>
        <li><strong>Solution Pages:</strong> “How to Fix [Problem]” guiding users to the right SKU.</li>
      </ul>

      <h2>Technical Implementation</h2>
      <p>Each page used semantic HTML, accessible components, and Tailwind utilities. JSON‑LD for <em>ItemList</em>, <em>FAQPage</em>, and <em>Product</em> was injected. Canonical tags and clean URLs ensured indexability.</p>

      <h2>Data Enrichment</h2>
      <p>We infused pages with verified attributes: materials, dimensions, top reviews, usage scenarios, and images optimized with lazy loading and explicit sizes to minimize CLS.</p>

      <h2>Internal Linking</h2>
      <p>We connected hubs using descriptive anchors to pass context and authority. Navigation components highlighted relevant SKUs and related guides to shorten the path to purchase.</p>

      <h2>Results</h2>
      <div class="my-6">
        <img src="https://image.pollinations.ai/prompt/line%20chart%20organic%20traffic%20growth%20green%20upwards%20trend%20dashboard%20analytics?width=1000&height=560&nologo=true" alt="Organic traffic growth chart showing 150% increase" />
      </div>
      <ul>
        <li>Organic sessions: +150%</li>
        <li>Top‑10 long‑tail rankings: +220 queries</li>
        <li>Featured snippets captured: +17</li>
        <li>Add‑to‑cart conversion: +19%</li>
      </ul>

      <h2>Lessons Learned</h2>
      <p>Structure beats scale. Programmatic content must be embedded in a well‑designed architecture. Focus on real user problems and competitive comparisons; enrich with product data and reviews.</p>

      <h2>Implementation Checklist</h2>
      <ol>
        <li>Define entity model: Products, audiences, problems.</li>
        <li>Choose templates: Alternative, Best‑Of, Solution, Comparison.</li>
        <li>Inject JSON‑LD: ItemList, FAQPage, Product.</li>
        <li>Optimize images: lazy, async decoding, sizes.</li>
        <li>Link hubs with descriptive anchors.</li>
        <li>Measure weekly: CTR, rankings, conversions.</li>
      </ol>

      <h2>Frequently Asked Questions</h2>
      <ul>
        <li><strong>Will programmatic content be unique?</strong> Yes. Templates render unique combinations of attributes and problems per query.</li>
        <li><strong>How do we avoid thin content?</strong> Enrich each page with product specs, reviews, and FAQs mapped to search intent.</li>
        <li><strong>What about Core Web Vitals?</strong> Use fast layouts, pre‑optimized images, and minimal script overhead.</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Programmatic SEO delivered compounding results for this e‑commerce team. With robust templates, structured data, and internal linking, the site now attracts qualified traffic that converts.</p>
    `,
    image:
      "https://image.pollinations.ai/prompt/ecommerce%20team%20reviewing%20analytics%20dashboard%20growth%20charts%20modern%20office?width=800&height=500&nologo=true",
    cat: "Case Study",
    author: "Autopilot SEO Editorial",
    date: "Feb 02, 2025",
  },
  {
    id: "saas-lead-generation",
    slug: "case-studies/saas-lead-generation",
    title: "Case Study: SaaS Lead Generation at Scale",
    excerpt:
      "How a B2B SaaS company generated 500+ qualified leads monthly by aligning intent pages to product capabilities.",
    content: `
      <h2>Overview</h2>
      <p>A B2B SaaS platform struggled to build inbound demand outside brand searches. We implemented programmatic comparison, alternative, and solution pages mapped to customer pains and features.</p>
      <h2>Challenges</h2>
      <ul>
        <li>Generic blogs with low conversions.</li>
        <li>No coverage for comparison queries.</li>
        <li>Missing structured data and weak interlinking.</li>
      </ul>
      <h2>Solutions</h2>
      <ul>
        <li>Built comparison hubs: “Platform A vs Platform B vs Us”.</li>
        <li>Launched solution pages per pain: “Automate onboarding”, “Reduce churn”.</li>
        <li>Added FAQ schema and internal linking across hubs.</li>
      </ul>
      <h2>Results</h2>
      <ul>
        <li>Leads: +500/month from organic.</li>
        <li>Demo requests: +34% conversion lift.</li>
        <li>Featured snippets: +12 captured.</li>
      </ul>
      <h2>Testimonials</h2>
      <blockquote>“Prospects arrive knowing our differentiators. Sales cycles shortened.” — VP Growth</blockquote>
    `,
    image:
      "https://image.pollinations.ai/prompt/saas%20lead%20generation%20dashboard%20growth%20metrics%20clean%20ui?width=800&height=500&nologo=true",
    cat: "Case Study",
    author: "Autopilot SEO Editorial",
    date: "Feb 05, 2025",
  },
  {
    id: "publisher-scale-up",
    slug: "case-studies/publisher-scale-up",
    title: "Case Study: Publisher Content Scale‑Up",
    excerpt:
      "A digital publisher scaled topic coverage 10x with structured programmatic templates and internal link architecture.",
    content: `
      <h2>Project Overview</h2>
      <p>The publisher aimed to expand niche coverage rapidly while maintaining quality and avoiding thin content penalties.</p>
      <h2>Challenges</h2>
      <ul>
        <li>Manual writing bottlenecks.</li>
        <li>Inconsistent headings and schema.</li>
        <li>Low authority flow to deep pages.</li>
      </ul>
      <h2>Solutions Implemented</h2>
      <ul>
        <li>Created listicle templates with ItemList schema.</li>
        <li>Built guides with FAQPage blocks and related links.</li>
        <li>Established hub‑and‑spoke internal linking.</li>
      </ul>
      <h2>Results Achieved</h2>
      <ul>
        <li>Topic coverage: 10x expansion.</li>
        <li>Top‑10 rankings: +180 queries.</li>
        <li>Time to publish: 90% faster.</li>
      </ul>
      <h2>Testimonials</h2>
      <blockquote>“Authority grew across clusters without sacrificing quality.” — Editorial Lead</blockquote>
    `,
    image:
      "https://image.pollinations.ai/prompt/publisher%20content%20team%20planning%20topics%20whiteboard%20studio?width=800&height=500&nologo=true",
    cat: "Case Study",
    author: "Autopilot SEO Editorial",
    date: "Feb 08, 2025",
  },
];

const MEGA_FOOTER_LINKS = {
  product: [
    {
      label: "Alternative Pages Generator",
      slug: "services/alternative-pages",
    },
    { label: "Best-Of Listicle Builder", slug: "services/best-of-pages" },
    { label: "FAQ Page Generator", slug: "services/faq-pages" },
    { label: "Solution Page Creator", slug: "services/solution-pages" },
    { label: "Testimonial Aggregator", slug: "services/testimonials-pages" },
  ],
  company: [
    { label: "About Us", slug: "about-us" },
    { label: "Contact Support", slug: "contact" },
    { label: "Careers", slug: "about-us" },
    { label: "Privacy Policy", slug: "privacy" },
    { label: "Terms of Service", slug: "terms" },
  ],
  resources: [
    {
      label: "Programmatic SEO vs Manual",
      slug: "blogs/programmatic-seo-vs-manual-seo",
    },
    {
      label: "How to Scale Content",
      slug: "blogs/how-to-scale-content-marketing-with-ai",
    },
    {
      label: "Local SEO Guide 2025",
      slug: "blogs/local-seo-ranking-factors-guide",
    },
  ],
};

// --- COMPONENT ---

const LandingPage: React.FC<Props> = ({
  onGetStarted,
  onSignIn,
  currentView,
  onNavigate,
  isAuthenticated,
}) => {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedBlog, setSelectedBlog] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [pricingCycle, setPricingCycle] = useState<"monthly" | "annual">(
    "monthly",
  );
  const [faqSearch, setFaqSearch] = useState("");
  const [testimonialCarouselIndex, setTestimonialCarouselIndex] = useState(0);
  const [seoProps, setSeoProps] = useState({
    title: "Autopilot SEO",
    description: "AI-powered programmatic SEO platform.",
    image: undefined,
    schema: undefined,
  });

  // --- HELPER RENDER FUNCTIONS ---
  const renderComparisonSection = () => (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
            The Old Way vs. Autopilot
          </h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">
            Stop Writing Content Manually
          </h3>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Traditional SEO is slow, expensive, and unscalable. Programmatic SEO
            is fast, cheap, and infinitely scalable.
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-3 bg-slate-900 text-white p-6 font-bold uppercase text-xs tracking-wider">
              <div>Feature</div>
              <div className="text-center text-slate-400">
                Traditional Agency
              </div>
              <div className="text-center text-green-400 flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Autopilot SEO
              </div>
            </div>
            {[
              {
                feature: "Time to Launch",
                manual: "3-6 Months",
                auto: "2 Minutes",
              },
              {
                feature: "Cost Per Page",
                manual: "$150 - $300",
                auto: "$0.05",
              },
              {
                feature: "Scalability",
                manual: "Linear (1 by 1)",
                auto: "Exponential (1000+)",
              },
              {
                feature: "Market Research",
                manual: "Manual Google Search",
                auto: "Live SERP Analysis",
              },
              {
                feature: "Content Quality",
                manual: "Inconsistent",
                auto: "Structured & Optimized",
              },
              {
                feature: "Technical SEO",
                manual: "Often Overlooked",
                auto: "Perfect Schema & Tags",
              },
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-3 p-6 border-b border-slate-100 hover:bg-slate-50 transition items-center"
              >
                <div className="font-bold text-slate-800">{row.feature}</div>
                <div className="text-center text-slate-500">{row.manual}</div>
                <div className="text-center font-bold text-green-600 bg-green-50 rounded-full py-1 px-4 mx-auto w-fit shadow-sm border border-green-100">
                  {row.auto}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const renderEngineSection = () => (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-brand-gradient rounded-full opacity-20 filter blur-3xl animate-pulse"></div>
            <img
              src="https://image.pollinations.ai/prompt/3d%20isometric%20illustration%20of%20search%20engine%20optimization%20ai%20engine%20processing%20data?width=800&height=800&nologo=true"
              alt="AI Engine"
              className="relative z-10 rounded-2xl shadow-2xl border-4 border-white transform hover:scale-105 transition duration-500 w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
              Under The Hood
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              The "Traffic Engine"
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our proprietary engine doesn't just "write text". It acts as a
              full-stack SEO team. It performs real-time market research,
              identifies gaps in your competitors' strategies, and
              architecturally structures your site to capture that missing
              traffic.
            </p>
            <ul className="space-y-6">
              {[
                {
                  title: "Live SERP Scanning",
                  desc: "We analyze the top 10 results for your keywords to see what Google is actually rewarding right now.",
                },
                {
                  title: "Review Mining",
                  desc: "We scrape reviews from G2, Capterra, and Yelp to find user pain points and turn them into landing pages.",
                },
                {
                  title: "Semantic Clustering",
                  desc: "We automatically group related pages to build topical authority and internal linking structures.",
                },
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-purple-600 font-bold shadow-sm mr-4 mt-1">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  const renderWorkflowSection = () => (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12 text-center mb-16">
        <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
          Workflow
        </h2>
        <h3 className="text-4xl font-bold text-slate-900">
          From Zero to Traffic in 3 Steps
        </h3>
      </div>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-linear-to-r from-purple-200 via-blue-200 to-purple-200 border-t-2 border-dashed border-slate-300 z-0"></div>

        {[
          {
            title: "Analyze",
            desc: "Enter your business URL and location. Our AI scans the market.",
            icon: "🔍",
          },
          {
            title: "Generate",
            desc: "Review the suggested strategy and click 'Build'. Watch as 100+ pages are created.",
            icon: "⚡",
          },
          {
            title: "Publish",
            desc: "Download the HTML or sync directly to your CMS. Start ranking.",
            icon: "🚀",
          },
        ].map((step, i) => (
          <div
            key={i}
            className="relative z-10 bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300 text-center group"
          >
            <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center text-4xl mb-6 border border-slate-100 group-hover:scale-110 transition-transform shadow-inner">
              {step.icon}
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">
              {step.title}
            </h4>
            <p className="text-slate-500 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderDesignSection = () => (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-purple-400 font-bold uppercase tracking-wide text-sm mb-3">
              Premium Design
            </h2>
            <h3 className="text-4xl font-bold mb-6">
              Not Just SEO Text. Beautiful, Converting Pages.
            </h3>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Most AI tools generate walls of text. We generate fully designed,
              responsive layouts with hero sections, feature grids, and pricing
              tables.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                "Mobile Responsive",
                "Dark Mode Support",
                "Fast Loading (99/100)",
                "Accessible (WCAG)",
                "SEO Optimized HTML",
                "Tailwind CSS",
              ].map((feat, i) => (
                <div
                  key={i}
                  className="flex items-center text-sm font-medium text-slate-200"
                >
                  <svg
                    className="w-5 h-5 text-green-400 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {feat}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-blue-600 rounded-2xl transform rotate-3 opacity-50 blur-lg"></div>
            <img
              src="https://image.pollinations.ai/prompt/high%20quality%20modern%20website%20landing%20page%20ui%20design%20on%20laptop%20screen%20mockup?width=800&height=600&nologo=true"
              alt="Premium Design Showcase"
              className="relative z-10 rounded-2xl shadow-2xl border border-white/10 hover:scale-[1.02] transition duration-500 w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );

  const renderGrowthSection = () => (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-12 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">
          Projected Growth Trajectory
        </h2>
        <div className="relative max-w-4xl mx-auto aspect-video bg-slate-50 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-center overflow-hidden">
          <img
            src="https://image.pollinations.ai/prompt/line%20chart%20showing%20exponential%20growth%20green%20line%20upwards%20trend%20ui%20dashboard?width=1000&height=560&nologo=true"
            alt="Growth Chart"
            className="w-full h-full object-cover opacity-90 mix-blend-multiply"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-slate-200 max-w-sm text-left">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold">
                    Traffic Growth
                  </div>
                  <div className="text-2xl font-black text-slate-900">
                    +450%
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                "After deploying 50 programmatic pages, we saw a massive spike
                in long-tail keyword rankings within 3 weeks."
              </p>
              <div className="mt-4 flex items-center">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  className="w-8 h-8 rounded-full mr-2"
                  alt="User"
                />
                <span className="text-xs font-bold text-slate-900">
                  Mike R., SaaS Founder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderFreeTools = () => (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Free SEO Tools</h2>
          <p className="text-slate-500 mt-2">
            No sign-up required. Instant utility.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "SERP Snippet Optimizer",
              desc: "Preview how your page looks in Google Search results.",
            },
            {
              name: "Schema Generator",
              desc: "Create FAQ & HowTo JSON-LD markup instantly.",
            },
            {
              name: "Internal Link Finder",
              desc: "Find orphan pages that need links.",
            },
            {
              name: "Outline Generator",
              desc: "Get a content outline for any keyword.",
            },
          ].map((tool, i) => (
            <div key={i} className="group relative">
              <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-md transition cursor-pointer h-full flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">{tool.name}</h4>
                  <p className="text-sm text-slate-500">{tool.desc}</p>
                </div>
                <div className="mt-4 text-xs font-bold text-purple-600">
                  Launch Tool &rarr;
                </div>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-20 pointer-events-none">
                Coming Soon 🚀
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const injectJsonLd = (data: any, id?: string) => {
    const existing = document.getElementById(id || "page-schema");
    if (existing) existing.remove();
    const s = document.createElement("script");
    s.type = "application/ld+json";
    if (id) s.id = id;
    document.head.appendChild(s);
    s.textContent = JSON.stringify(data);
  };

  useEffect(() => {
    let title = "Autopilot SEO";
    let description = "AI-powered programmatic SEO platform.";
    let image: string | undefined;
    const base = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${base}/${currentView || "home"}`;

    if (currentView.startsWith("guides/")) {
      const slug = currentView.split("/")[1];
      const blog = BLOG_DATA.find((b) => b.slug === `blogs/${slug}`);
      if (blog) {
        title = `${blog.title} | Autopilot SEO`;
        description = blog.excerpt || description;
        image = blog.image;
        setSelectedBlog(blog);
      }
    } else if (currentView.startsWith("services/")) {
      const slug = currentView.split("/")[1];
      const service = SERVICES_DATA.find((s) => s.id === slug);
      if (service) {
        title = `${service.title} | Autopilot SEO`;
        description = service.shortDesc || description;
        setSelectedService(service);
      }
    } else if (selectedService) {
      title = `${selectedService.title} | Autopilot SEO`;
      description = selectedService.shortDesc || description;
    } else if (selectedBlog) {
      title = `${selectedBlog.title} | Autopilot SEO`;
      description = selectedBlog.excerpt || description;
      image = selectedBlog.image;
    } else {
      const t =
        currentView.charAt(0).toUpperCase() +
        currentView.slice(1).replace("-", " ");
      title = `${t} | Autopilot SEO`;
    }

    const schemas: any[] = [];
    let pageSchema: any = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url,
    };
    if (selectedBlog) {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: selectedBlog.title,
        description: selectedBlog.excerpt || description,
        image: [selectedBlog.image],
        datePublished: selectedBlog.date,
        author: { "@type": "Organization", name: "Autopilot SEO" },
        mainEntityOfPage: url,
      };
    }
    if (currentView === "about-us") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Autopilot SEO",
        url,
      };
    }
    if (currentView === "contact") {
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Autopilot SEO",
        url,
      };
    }
    if (currentView === "faqs") {
      const faqItems = [
        {
          q: "Why are FAQ pages important for SEO?",
          a: "They increase visibility for featured snippets and voice search.",
        },
        {
          q: "Can I customize the answers?",
          a: "Yes, you can edit any answer before publishing.",
        },
        {
          q: "Do I need an API key?",
          a: "You can use your own key or connect one later.",
        },
        {
          q: "How fast can I launch?",
          a: "Most users publish within the first day.",
        },
        {
          q: "Is this compliant with Google guidelines?",
          a: "Pages are structured, fast, and follow technical best practices.",
        },
        {
          q: "Can I export HTML?",
          a: "Yes, you can download or sync to your CMS.",
        },
      ];
      pageSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      };
    }
    schemas.push(pageSchema);
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Autopilot SEO",
      url: base,
      logo: `${base}/Autopilot-SEO-Logo.png`,
    };
    schemas.push(orgSchema);
    const crumbs: any[] = [];
    crumbs.push({
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${base}/`,
    });
    if (currentView.startsWith("services/")) {
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${base}/features`,
      });
      if (selectedService)
        crumbs.push({
          "@type": "ListItem",
          position: 3,
          name: selectedService.title,
          item: url,
        });
    } else if (currentView.startsWith("blogs/")) {
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${base}/blogs`,
      });
      if (selectedBlog)
        crumbs.push({
          "@type": "ListItem",
          position: 3,
          name: selectedBlog.title,
          item: url,
        });
    } else if (currentView !== "home") {
      const name = currentView
        .replace("-", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      crumbs.push({ "@type": "ListItem", position: 2, name, item: url });
    }
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs,
    };
    schemas.push(breadcrumbSchema);

    setSeoProps({ title, description, image, schema: schemas });
    try {
      const st = history.state as any;
      if (st?.scrollToTop) {
        window.scrollTo(0, 0);
      } else if (typeof st?.scrollY === "number") {
        window.scrollTo(0, st.scrollY);
      }
    } catch {}
  }, [currentView, selectedService, selectedBlog]);

  useEffect(() => {
    history.scrollRestoration = "manual";
    const onPop = (e: PopStateEvent) => {
      const path = (location.pathname || "/").replace(/^\//, "") || "home";
      onNavigate(path as View);
      const st = e.state as any;
      if (typeof st?.scrollY === "number") {
        window.scrollTo(0, st.scrollY);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigateTo = (view: View) => {
    onNavigate(view);
    setSelectedService(null);
    setSelectedBlog(null);
    setIsMobileMenuOpen(false);
  };

  const openServiceDetail = (service: any) => {
    onNavigate(`services/${service.id}`);
    setIsMobileMenuOpen(false);
  };

  const openBlogDetail = (blog: any) => {
    setSelectedBlog(blog);
    onNavigate(blog.slug);
    setIsMobileMenuOpen(false);
  };

  const nextReview = () => {
    setCurrentReviewIndex(
      (prev) =>
        (prev + 1) %
        Math.ceil(REVIEWS_DATA.length / (window.innerWidth >= 768 ? 3 : 1)),
    );
  };
  const prevReview = () => {
    setCurrentReviewIndex((prev) =>
      prev - 1 < 0
        ? Math.ceil(REVIEWS_DATA.length / (window.innerWidth >= 768 ? 3 : 1)) -
          1
        : prev - 1,
    );
  };

  const PageHeader = ({
    title,
    subtitle,
    parent,
  }: {
    title: string;
    subtitle: string;
    parent?: string;
  }) => (
    <section className="relative pt-32 pb-20 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-brand-gradient opacity-90"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-16 bg-linear-to-t from-white to-transparent z-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-12 text-center">
        <nav className="flex justify-center items-center text-sm text-purple-200 mb-6 font-medium tracking-wide uppercase">
          <button
            onClick={() => navigateTo("home")}
            className="hover:text-white transition-colors"
          >
            Home
          </button>
          <span className="mx-3 text-purple-400">/</span>
          {parent && (
            <>
              <button
                onClick={() =>
                  navigateTo(parent.toLowerCase().replace(" ", "-") as View)
                }
                className="hover:text-white transition-colors"
              >
                {parent}
              </button>
              <span className="mx-3 text-purple-400">/</span>
            </>
          )}
          <span className="text-white border-b border-purple-400/50 pb-0.5">
            {title}
          </span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight drop-shadow-sm leading-tight max-w-4xl mx-auto">
          {title}
        </h1>
        <p className="text-xl text-purple-100 max-w-3xl mx-auto leading-relaxed font-light">
          {subtitle}
        </p>
      </div>
    </section>
  );

  const renderReviewsSlider = () => {
    const itemsPerPage =
      window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const visibleReviews = [];
    for (let i = 0; i < itemsPerPage; i++) {
      visibleReviews.push(
        REVIEWS_DATA[
          (currentReviewIndex * itemsPerPage + i) % REVIEWS_DATA.length
        ],
      );
    }

    return (
      <div className="relative w-full px-4 lg:px-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Success Stories</h2>
          <div className="flex space-x-2">
            <button
              onClick={prevReview}
              className="p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 shadow-sm transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextReview}
              className="p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 shadow-sm transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleReviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full animate-fade-in"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, r) => (
                  <span key={r}>★</span>
                ))}
              </div>
              <p className="text-slate-600 italic mb-6 grow leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center mt-4 border-t border-slate-100 pt-4">
                <div className="w-10 h-10 bg-brand-gradient rounded-full text-white flex items-center justify-center font-bold mr-3 shadow-md">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    {review.name}
                  </div>
                  <div className="text-xs text-slate-500">{review.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPricingPreview = () => (
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-full border border-slate-200 overflow-hidden">
          <button
            onClick={() => setPricingCycle("monthly")}
            className={`px-4 py-2 text-sm font-bold ${pricingCycle === "monthly" ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setPricingCycle("annual")}
            className={`px-4 py-2 text-sm font-bold ${pricingCycle === "annual" ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}
          >
            Annual -20%
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: "Free",
            projects: 3,
            pages: 3,
            features: ["Bring your own API Key", "Basic Analysis"],
            color: "border-slate-200",
          },
          {
            name: "Starter",
            projects: "3–10",
            pages: "Unlimited",
            features: ["Advanced Analysis", "Priority Support"],
            color: "border-purple-500 ring-2 ring-purple-100",
            popular: true,
          },
          {
            name: "Pro",
            projects: "10–30",
            pages: "Unlimited",
            features: ["White-label Reports", "Faster Generation Speed"],
            color: "border-blue-500",
          },
        ].map((plan, i) => (
          <div
            key={i}
            className={`bg-white rounded-2xl p-8 shadow-lg border relative flex flex-col ${plan.color}`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">
                POPULAR
              </div>
            )}
            <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
            <div className="text-4xl font-black text-slate-900 mt-4 mb-2">
              {plan.name === "Free"
                ? "$0"
                : `$${pricingCycle === "monthly" ? (plan.name === "Starter" ? PLAN_LIMITS.starter.price : PLAN_LIMITS.pro.price) : plan.name === "Starter" ? Math.round(PLAN_LIMITS.starter.price * 0.8) : Math.round(PLAN_LIMITS.pro.price * 0.8)}`}
              <span className="text-sm font-normal text-slate-500">/mo</span>
            </div>
            {plan.name !== "Free" && pricingCycle === "annual" && (
              <div className="text-xs text-green-600 mb-2">Billed annually</div>
            )}

            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-center text-sm text-slate-600">
                <svg
                  className="w-4 h-4 text-green-500 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {plan.projects} Projects
              </li>
              <li className="flex items-center text-slate-600 text-sm">
                <svg
                  className="w-4 h-4 text-green-500 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {plan.pages} Pages per Domain
              </li>
              {plan.features.map((f, idx) => (
                <li
                  key={idx}
                  className="flex items-center text-sm text-slate-600"
                >
                  <svg
                    className="w-4 h-4 text-green-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                if (plan.name === "Free") {
                  onGetStarted();
                } else {
                  navigateTo("pricing");
                }
              }}
              className="w-full py-3 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 text-slate-700 transition"
            >
              {plan.name === "Free"
                ? "Get Started Free"
                : "Proceed to Checkout"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGuide = (slug: string) => {
    const item = BLOG_DATA.find(
      (b) =>
        b.id === slug ||
        (/\/(.+)$/.test(b.slug) && b.slug.endsWith(`/${slug}`)),
    );
    if (item) {
      return (
        <div className="animate-fade-in">
          <PageHeader
            title={item.title}
            subtitle={`${item.cat} • ${item.date}`}
            parent="Guides"
          />
          <div className="py-24 bg-white">
            <article className="max-w-4xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                <div className="lg:col-span-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-2xl shadow-lg mb-12 border border-slate-100"
                  />
                  <div className="prose prose-lg prose-purple max-w-none text-slate-600 leading-loose">
                    <p className="text-xl font-light text-slate-500 mb-8 border-l-4 border-purple-500 pl-4 italic">
                      {item.excerpt}
                    </p>
                    <div dangerouslySetInnerHTML={{ __html: item.content }} />

                    <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="font-bold text-slate-900 mb-3">Share</div>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&text=${encodeURIComponent(item.title)}`}
                          target="_blank"
                          rel="noopener"
                          className="px-3 py-2 rounded-full text-white bg-black"
                        >
                          X
                        </a>
                        <a
                          href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&title=${encodeURIComponent(item.title)}`}
                          target="_blank"
                          rel="noopener"
                          className="px-3 py-2 rounded-full text-white bg-blue-700"
                        >
                          LinkedIn
                        </a>
                        <a
                          href={`https://www.reddit.com/submit?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&title=${encodeURIComponent(item.title)}`}
                          target="_blank"
                          rel="noopener"
                          className="px-3 py-2 rounded-full text-white bg-orange-600"
                        >
                          Reddit
                        </a>
                        <button
                          onClick={() => {
                            try {
                              navigator.clipboard.writeText(
                                window.location.href,
                              );
                            } catch {}
                          }}
                          className="px-3 py-2 rounded-full border border-slate-300"
                        >
                          Copy Link
                        </button>
                      </div>
                    </div>

                    <div className="mt-12">
                      <div className="font-bold text-slate-900 mb-4">
                        Related Posts
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {BLOG_DATA.filter(
                          (b) => b.cat === item.cat && b.slug !== item.slug,
                        )
                          .slice(0, 3)
                          .map((rel, i) => (
                            <div
                              key={i}
                              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition"
                            >
                              <img
                                loading="lazy"
                                decoding="async"
                                src={rel.image}
                                alt={rel.title}
                                className="w-full h-28 object-cover"
                              />
                              <div className="p-4">
                                <div className="font-bold text-sm text-slate-900 mb-1">
                                  {rel.title}
                                </div>
                                <button
                                  onClick={() => navigateTo(rel.slug)}
                                  className="text-purple-600 text-xs font-semibold"
                                >
                                  Read →
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div className="mt-12 p-8 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">
                        Don't do this manually.
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Autopilot SEO can execute this entire strategy for you
                        in minutes.
                      </p>
                      <button
                        onClick={onGetStarted}
                        className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-blue-700 transition"
                      >
                        Start Automating Now
                      </button>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="sticky top-32">
                    <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">
                      Table of Contents
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-500 border-l border-slate-200 pl-4">
                      <li className="hover:text-purple-600 cursor-pointer">
                        Introduction
                      </li>
                      <li className="hover:text-purple-600 cursor-pointer">
                        Key Concepts
                      </li>
                      <li className="hover:text-purple-600 cursor-pointer">
                        Action Plan
                      </li>
                      <li className="hover:text-purple-600 cursor-pointer">
                        Summary
                      </li>
                    </ul>

                    <div className="mt-12">
                      <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">
                        Author
                      </h4>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold mr-3">
                          {(item.author || "A")[0]}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {item.author || "Editorial Team"}
                          </div>
                          <div className="text-xs text-slate-500">
                            SEO Strategist
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      );
    }

    return renderBlogList(); // Fallback
  };

  const renderServiceDetail = (service: any) => {
    // If no service is passed, check if one is selected in state or fallback to list
    const currentService = service || selectedService;
    if (!currentService) return renderFeaturesList();

    return (
      <div className="animate-fade-in">
        <PageHeader
          title={currentService.title}
          subtitle={currentService.shortDesc}
          parent="Services"
        />
        <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 lg:px-12">
            {/* 1. Overview & Hero Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  The Problem
                </h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {currentService.problem || currentService.fullDesc}
                </p>
                {currentService.problemPoints && (
                  <ul className="space-y-3 mb-10">
                    {currentService.problemPoints.map(
                      (p: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-center text-slate-700"
                        >
                          <svg
                            className="w-5 h-5 text-red-500 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728"
                            />
                          </svg>
                          {p}
                        </li>
                      ),
                    )}
                  </ul>
                )}

                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Overview
                </h3>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {currentService.overview || ""}
                </p>

                <h4 className="font-bold text-slate-900 mb-4 text-xl">
                  Key Benefits
                </h4>
                <ul className="space-y-4 mb-8">
                  {currentService.benefits?.map(
                    (benefit: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-center text-slate-700 font-medium"
                      >
                        <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 text-xs">
                          ✓
                        </div>
                        {benefit}
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 sticky top-32 shadow-2xl">
                  <div className="bg-slate-900 rounded-lg overflow-hidden mb-8 border border-slate-800 shadow-inner">
                    <img
                      src={currentService.screenshot}
                      alt={currentService.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/Autopilot-SEO-Logo.png";
                      }}
                      className="w-full opacity-90 hover:opacity-100 transition duration-700"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {currentService.stats?.map((stat: any, i: number) => (
                      <div
                        key={i}
                        className="text-center p-3 bg-white rounded-lg shadow-sm border border-slate-100"
                      >
                        <div className="text-xl font-bold text-brand-gradient bg-clip-text text-transparent">
                          {stat.value}
                        </div>
                        <div className="text-[10px] text-slate-500 uppercase font-bold mt-1 tracking-wider">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={onGetStarted}
                    className="w-full py-4 bg-brand-gradient text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
                  >
                    Start Generating {currentService.title}
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-3">
                    No credit card required for analysis
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Manual vs Auto Comparison */}
            {currentService.comparison && (
              <div className="mb-24">
                <h2 className="text-center text-3xl font-bold text-slate-900 mb-12">
                  The Old Way vs. Autopilot
                </h2>
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                  <div className="grid grid-cols-3 bg-slate-900 text-white p-4 font-bold uppercase text-xs tracking-wider">
                    <div className="pl-4">Feature</div>
                    <div className="text-center text-slate-400">
                      Manual / Agency
                    </div>
                    <div className="text-center text-green-400">
                      Autopilot SEO
                    </div>
                  </div>
                  {currentService.comparison.map((row: any, i: number) => (
                    <div
                      key={i}
                      className="grid grid-cols-3 p-4 border-b border-slate-100 hover:bg-slate-50 transition items-center"
                    >
                      <div className="pl-4 font-medium text-slate-700">
                        {row.feature}
                      </div>
                      <div className="text-center text-slate-500 text-sm">
                        {row.manual}
                      </div>
                      <div className="text-center font-bold text-green-600 bg-green-50 rounded-full py-1 px-3 mx-auto w-fit text-sm">
                        {row.auto}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Deep Dive Features */}
            {currentService.subFeatures && (
              <div className="mb-24">
                <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3 text-center">
                  Capabilities
                </h2>
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Everything Included
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {currentService.subFeatures.map((feat: any, i: number) => (
                    <div
                      key={i}
                      className="bg-white p-6 rounded-xl border border-slate-200 hover:border-purple-300 transition hover:shadow-lg group"
                    >
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {feat.icon}
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">
                        {feat.title}
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. How It Works Steps */}
            {currentService.howItWorks && (
              <div className="mb-24 bg-slate-50 rounded-3xl p-8 lg:p-16 border border-slate-100">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  How It Works
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                  {/* Connecting Line */}
                  <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-slate-200 z-0 transform translate-y-1"></div>

                  {currentService.howItWorks.map((step: any, i: number) => (
                    <div
                      key={i}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <div className="w-14 h-14 rounded-full bg-white border-4 border-purple-100 text-purple-600 flex items-center justify-center font-bold text-xl mb-6 shadow-sm">
                        {i + 1}
                      </div>
                      <h5 className="font-bold text-xl text-slate-900 mb-3">
                        {step.title}
                      </h5>
                      <p className="text-slate-500 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentService.useCases && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Use Cases
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.useCases.map((u: any, i: number) => (
                    <div
                      key={i}
                      className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition"
                    >
                      <h4 className="font-bold text-slate-900 mb-2">
                        {u.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed">{u.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentService.outcomes && (
              <div className="mb-24 bg-slate-50 rounded-3xl p-8 lg:p-16 border border-slate-100">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Expected Outcomes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.outcomes.map((o: any, i: number) => (
                    <div
                      key={i}
                      className="p-6 bg-white rounded-xl border border-slate-200 text-center"
                    >
                      <div className="font-bold text-slate-900 mb-2">
                        {o.title}
                      </div>
                      <p className="text-slate-600 text-sm">{o.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4.1. Alternative Pages Specific Sections */}
            {currentService.productAlternativesMatrix && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  {currentService.productAlternativesMatrix.title}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr>
                        {currentService.productAlternativesMatrix.headers.map(
                          (h: string, i: number) => (
                            <th
                              key={i}
                              className={`p-4 border-b-2 border-slate-200 font-bold ${i === 0 ? "text-slate-900" : "text-center text-slate-600"} ${i === 1 ? "bg-purple-50 text-purple-700 border-purple-200" : ""}`}
                            >
                              {h}
                            </th>
                          ),
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {currentService.productAlternativesMatrix.rows.map(
                        (row: any, i: number) => (
                          <tr
                            key={i}
                            className="hover:bg-slate-50 transition-colors"
                          >
                            <td className="p-4 border-b border-slate-100 font-bold text-slate-800">
                              {row.feature}
                            </td>
                            {row.values.map((val: string, j: number) => (
                              <td
                                key={j}
                                className={`p-4 border-b border-slate-100 text-center text-sm ${j === 0 ? "bg-purple-50/50 font-bold text-purple-700" : "text-slate-600"}`}
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentService.prosCons && (
              <div className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
                  <h3 className="text-xl font-bold text-green-800 mb-6 flex items-center">
                    <svg
                      className="w-6 h-6 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Pros
                  </h3>
                  <ul className="space-y-4">
                    {currentService.prosCons.pros.map(
                      (pro: string, i: number) => (
                        <li key={i} className="flex items-start text-green-700">
                          <span className="mr-2">•</span> {pro}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
                  <h3 className="text-xl font-bold text-red-800 mb-6 flex items-center">
                    <svg
                      className="w-6 h-6 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    Cons
                  </h3>
                  <ul className="space-y-4">
                    {currentService.prosCons.cons.map(
                      (con: string, i: number) => (
                        <li key={i} className="flex items-start text-red-700">
                          <span className="mr-2">•</span> {con}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            )}

            {currentService.whyChooseUs && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Why Choose Us?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.whyChooseUs.map((item: any, i: number) => (
                    <div key={i} className="text-center p-6">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600 font-bold text-xl">
                        {i + 1}
                      </div>
                      <h4 className="font-bold text-lg text-slate-900 mb-2">
                        {item.title}
                      </h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentService.competitiveAdvantage && (
              <div className="mb-24 bg-slate-900 rounded-3xl p-8 lg:p-12 text-white text-center">
                <h3 className="text-2xl font-bold mb-8">
                  Our Competitive Advantage
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {currentService.competitiveAdvantage.map(
                    (adv: string, i: number) => (
                      <span
                        key={i}
                        className="px-6 py-3 bg-white/10 rounded-full border border-white/20 font-medium hover:bg-white/20 transition cursor-default"
                      >
                        {adv}
                      </span>
                    ),
                  )}
                </div>
              </div>
            )}

            {/* 4.2. Best-Of Pages Specific Sections */}
            {currentService.topFeaturesHighlight && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Top Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.topFeaturesHighlight.map(
                    (feat: any, i: number) => (
                      <div
                        key={i}
                        className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition group"
                      >
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          {feat.icon}
                        </div>
                        <h4 className="font-bold text-lg text-slate-900 mb-3">
                          {feat.title}
                        </h4>
                        <p className="text-slate-600 leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.awards && (
              <div className="mb-24 text-center">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
                  Awards & Recognition
                </h3>
                <div className="flex flex-wrap justify-center gap-8 items-center">
                  {currentService.awards.map((award: any, i: number) => (
                    <img
                      key={i}
                      src={award.image}
                      alt={award.name}
                      className="h-12 object-contain grayscale hover:grayscale-0 transition-all"
                    />
                  ))}
                </div>
              </div>
            )}

            {currentService.expertRecommendations && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Expert Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {currentService.expertRecommendations.map(
                    (rec: any, i: number) => (
                      <div
                        key={i}
                        className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
                      >
                        <svg
                          className="w-8 h-8 text-purple-300 mb-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                        </svg>
                        <p className="text-slate-700 italic mb-6">
                          "{rec.quote}"
                        </p>
                        <div className="flex items-center">
                          <img
                            src={rec.image}
                            alt={rec.author}
                            className="w-12 h-12 rounded-full mr-4"
                          />
                          <div>
                            <div className="font-bold text-slate-900">
                              {rec.author}
                            </div>
                            <div className="text-sm text-slate-500">
                              {rec.role}
                            </div>
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.socialProof && (
              <div className="mb-24 text-center">
                <p className="font-bold text-slate-500 mb-4">
                  {currentService.socialProof.title}
                </p>
                <div className="flex flex-wrap justify-center gap-6 text-slate-400 font-bold text-xl">
                  {currentService.socialProof.logos.map(
                    (logo: string, i: number) => (
                      <span key={i}>{logo}</span>
                    ),
                  )}
                </div>
              </div>
            )}

            {/* 4.5. Solutions Specific Sections */}
            {currentService.industries && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Industry Solutions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {currentService.industries.map((ind: any, i: number) => (
                    <div
                      key={i}
                      className="p-6 bg-white rounded-xl border border-slate-200 hover:border-purple-400 transition group text-center"
                    >
                      <div className="w-12 h-12 mx-auto bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        {ind.icon}
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">
                        {ind.name}
                      </h4>
                      <p className="text-sm text-slate-500">
                        e.g. {ind.example}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentService.problemSolutions && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Common Problems Solved
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.problemSolutions.map((ps: any, i: number) => (
                    <div
                      key={i}
                      className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
                      <h4 className="font-bold text-red-500 mb-2 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        Problem
                      </h4>
                      <p className="text-slate-900 font-medium mb-6">
                        {ps.problem}
                      </p>

                      <div className="absolute top-0 right-0 w-1 h-full bg-green-400"></div>
                      <h4 className="font-bold text-green-500 mb-2 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        Solution
                      </h4>
                      <p className="text-slate-600 text-sm">{ps.solution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentService.implementationGuides && (
              <div className="mb-24 bg-slate-900 rounded-3xl p-8 lg:p-16 text-white">
                <h3 className="text-3xl font-bold mb-12 text-center">
                  Implementation Guide
                </h3>
                <div className="space-y-8 max-w-3xl mx-auto">
                  {currentService.implementationGuides.map(
                    (guide: any, i: number) => (
                      <div key={i} className="flex gap-6">
                        <div className="shrink-0 w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center font-bold text-xl">
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-2">
                            {guide.title}
                          </h4>
                          <p className="text-slate-300 leading-relaxed">
                            {guide.desc}
                          </p>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.relatedResources && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Related Resources
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {currentService.relatedResources.map(
                    (res: any, i: number) => (
                      <a
                        key={i}
                        href={res.link}
                        className="block p-6 bg-slate-50 rounded-xl border border-slate-200 hover:bg-white hover:border-purple-300 transition group"
                      >
                        <span className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-2 block">
                          {res.type}
                        </span>
                        <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                          {res.title}
                        </h4>
                        <div className="mt-4 flex items-center text-sm text-slate-500 font-medium">
                          Read More{" "}
                          <svg
                            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </div>
                      </a>
                    ),
                  )}
                </div>
              </div>
            )}

            {/* 4.6. Testimonials Specific Sections */}
            {currentService.featuredTestimonials && (
              <div className="mb-24 relative">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Featured Success Stories
                </h3>
                <div className="relative bg-slate-900 rounded-3xl p-8 lg:p-20 overflow-hidden text-white shadow-2xl">
                  <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

                  <div
                    className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in"
                    key={testimonialCarouselIndex}
                  >
                    <div className="mb-8">
                      <svg
                        className="w-12 h-12 text-purple-400 mx-auto opacity-50"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                      </svg>
                    </div>
                    <p className="text-2xl md:text-3xl font-light italic leading-relaxed mb-10">
                      "
                      {
                        currentService.featuredTestimonials[
                          testimonialCarouselIndex
                        ].quote
                      }
                      "
                    </p>
                    <div className="flex flex-col items-center">
                      <img
                        src={
                          currentService.featuredTestimonials[
                            testimonialCarouselIndex
                          ].image
                        }
                        alt={
                          currentService.featuredTestimonials[
                            testimonialCarouselIndex
                          ].name
                        }
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 rounded-full border-4 border-white/10 mb-4 object-cover"
                      />
                      <div className="font-bold text-xl">
                        {
                          currentService.featuredTestimonials[
                            testimonialCarouselIndex
                          ].name
                        }
                      </div>
                      <div className="text-purple-300">
                        {
                          currentService.featuredTestimonials[
                            testimonialCarouselIndex
                          ].role
                        }
                        ,{" "}
                        {
                          currentService.featuredTestimonials[
                            testimonialCarouselIndex
                          ].company
                        }
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setTestimonialCarouselIndex((prev) =>
                        prev === 0
                          ? currentService.featuredTestimonials.length - 1
                          : prev - 1,
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition backdrop-blur-sm hidden md:block"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() =>
                      setTestimonialCarouselIndex((prev) =>
                        prev === currentService.featuredTestimonials.length - 1
                          ? 0
                          : prev + 1,
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition backdrop-blur-sm hidden md:block"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>

                  <div className="absolute bottom-8 left-0 w-full flex justify-center space-x-2">
                    {currentService.featuredTestimonials.map(
                      (_: any, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => setTestimonialCarouselIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${idx === testimonialCarouselIndex ? "bg-white w-6" : "bg-white/30 hover:bg-white/50"}`}
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentService.videoTestimonials && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Hear from our Users
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {currentService.videoTestimonials.map(
                    (video: any, i: number) => (
                      <div
                        key={i}
                        className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                      >
                        <img
                          src={video.thumbnail}
                          alt={video.name}
                          className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition flex items-center justify-center">
                          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition">
                            <svg
                              className="w-8 h-8 text-white fill-current"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/80 to-transparent text-white">
                          <div className="font-bold text-xl mb-1">
                            Testimonial from {video.name}
                          </div>
                          <div className="text-sm opacity-90">{video.role}</div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.testimonialCards && (
              <div className="mb-24 bg-white rounded-3xl p-8 lg:p-16 border border-slate-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">
                    What Our Users Say
                  </h3>
                  <p className="text-slate-500">
                    Real results from real customers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentService.testimonialCards.map(
                    (card: any, i: number) => (
                      <div
                        key={i}
                        className="bg-slate-50 p-8 rounded-2xl relative group hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-purple-100"
                      >
                        <div className="absolute -top-4 -right-4 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform">
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                          </svg>
                        </div>
                        <p className="text-slate-700 mb-6 italic leading-relaxed">
                          "{card.text}"
                        </p>
                        <div className="flex items-center">
                          <img
                            src={card.image}
                            alt={card.name}
                            loading="lazy"
                            decoding="async"
                            className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white shadow-sm"
                          />
                          <div>
                            <div className="font-bold text-slate-900 text-sm">
                              {card.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {card.role}, {card.company}
                            </div>
                          </div>
                          <div className="ml-auto text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded uppercase tracking-wider">
                            {card.source}
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.companyLogos && (
              <div className="mb-24">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center mb-8">
                  Trusted By Leading Companies
                </h3>
                <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                  {currentService.companyLogos.map(
                    (logo: string, i: number) => (
                      <img
                        key={i}
                        src={logo}
                        alt="Company Logo"
                        loading="lazy"
                        decoding="async"
                        className="h-8 md:h-10 object-contain hover:scale-110 transition-transform"
                      />
                    ),
                  )}
                </div>
              </div>
            )}

            {currentService.socialIntegrations && (
              <div className="mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                  Supported Platforms
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {currentService.socialIntegrations.map(
                    (social: any, i: number) => (
                      <div
                        key={i}
                        className={`${social.color} bg-opacity-10 p-6 rounded-xl border border-transparent hover:border-current transition group flex flex-col items-center justify-center text-center cursor-default`}
                      >
                        <div
                          className={`w-12 h-12 rounded-full ${social.color} text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}
                        >
                          <span className="font-bold text-lg">
                            {social.name[0]}
                          </span>
                        </div>
                        <div className="font-bold text-slate-900">
                          {social.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          One-click Import
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {/* 5. Service Specific FAQ & Categories */}
            {(currentService.serviceFaq || currentService.faqCategories) && (
              <div className="max-w-3xl mx-auto mb-24">
                <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">
                  Frequently Asked Questions
                </h3>

                {/* Search Bar for FAQ Categories */}
                {currentService.faqCategories && (
                  <div className="mb-8 relative">
                    <input
                      type="text"
                      placeholder="Search questions..."
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                      value={faqSearch}
                      onChange={(e) => setFaqSearch(e.target.value)}
                    />
                    <svg
                      className="w-6 h-6 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                )}

                <div className="space-y-8">
                  {/* Legacy Flat FAQ */}
                  {currentService.serviceFaq &&
                    !currentService.faqCategories &&
                    currentService.serviceFaq.map((item: any, i: number) => (
                      <details
                        key={i}
                        className="group border border-slate-200 rounded-xl bg-white p-4 open:ring-2 open:ring-purple-100 open:bg-slate-50 transition-all"
                      >
                        <summary className="font-bold cursor-pointer flex justify-between items-center list-none">
                          {item.q}
                          <span className="group-open:rotate-180 transition-transform duration-200">
                            <svg
                              className="w-5 h-5 text-slate-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </span>
                        </summary>
                        <p className="mt-4 text-slate-600 leading-relaxed pl-2 border-l-2 border-purple-200">
                          {item.a}
                        </p>
                      </details>
                    ))}

                  {/* Categorized FAQ with Filter */}
                  {currentService.faqCategories &&
                    currentService.faqCategories.map((cat: any, i: number) => {
                      const filteredQuestions = cat.questions.filter(
                        (q: any) =>
                          q.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
                          q.a.toLowerCase().includes(faqSearch.toLowerCase()),
                      );
                      if (filteredQuestions.length === 0) return null;

                      return (
                        <div key={i}>
                          <h4 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                            <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
                            {cat.name}
                          </h4>
                          <div className="space-y-4">
                            {filteredQuestions.map((item: any, j: number) => (
                              <details
                                key={j}
                                className="group border border-slate-200 rounded-xl bg-white p-4 open:ring-2 open:ring-purple-100 open:bg-slate-50 transition-all"
                              >
                                <summary className="font-bold cursor-pointer flex justify-between items-center list-none">
                                  {item.q}
                                  <span className="group-open:rotate-180 transition-transform duration-200">
                                    <svg
                                      className="w-5 h-5 text-slate-400"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  </span>
                                </summary>
                                <p className="mt-4 text-slate-600 leading-relaxed pl-2 border-l-2 border-purple-200">
                                  {item.a}
                                </p>
                              </details>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Contact Form for FAQ Pages */}
            {currentService.contactForm && (
              <div className="max-w-2xl mx-auto mb-24 bg-purple-900 rounded-3xl p-10 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-4">
                    Still have questions?
                  </h3>
                  <p className="text-purple-200 mb-8">
                    Can't find the answer you're looking for? Our team is here
                    to help.
                  </p>
                  <form
                    className="space-y-4 text-left"
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert("Message sent!");
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Name"
                        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                        required
                      />
                    </div>
                    <textarea
                      placeholder="How can we help?"
                      rows={4}
                      className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                      required
                    ></textarea>
                    <button
                      type="submit"
                      className="w-full py-4 bg-white text-purple-900 font-bold rounded-xl hover:bg-purple-50 transition shadow-lg"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={onGetStarted}
                className="bg-brand-gradient text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition"
              >
                Start Free Analysis
              </button>
              <p className="text-slate-500 text-sm mt-3">
                Get a prioritized backlog and build-ready briefs in minutes.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <section className="bg-slate-900 py-20 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to dominate this category?
            </h2>
            <p className="text-purple-200 mb-10 text-lg">
              Generate your {currentService.title} strategy in 2 minutes.
            </p>
            <button
              onClick={onGetStarted}
              className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-purple-50 transition shadow-lg text-lg transform hover:-translate-y-1"
            >
              Build "{currentService.title}" Now
            </button>
          </div>
        </section>
      </div>
    );
  };

  // MAIN RENDER SWITCHER
  const renderContent = () => {
    const slugFrom = (v: string) => v.split("/")[1];
    if (PAGES[currentView]) {
      const Mod = PAGES[currentView];
      return Mod.render({ currentView, navigateTo, onGetStarted, onSignIn });
    }
    const renderCategoryList = (key: string) => {
      const data = (ROUTES.categories as any)[key];
      if (!data) return renderNotFound();
      return (
        <CategoryList
          title={data.title}
          items={data.items}
          onNavigate={navigateTo}
        />
      );
    };
    const renderCategoryDetail = (key: string, slug: string) => {
      const data = (ROUTES.categories as any)[key];
      if (!data) return renderNotFound();
      const item = data.items.find(
        (it: any) => it.slug === `${key}/${slug}` || it.id === slug,
      );
      if (!item) return renderCategoryList(key);
      return (
        <CategoryDetail
          title={item.title}
          categoryTitle={data.title}
          onGetStarted={onGetStarted}
        />
      );
    };

    // Handle case-studies dynamic route
    if (currentView.startsWith("case-studies/")) {
      const slug = currentView.split("/")[1];
      const blog = BLOG_DATA.find(
        (b) => b.id === slug || b.slug === currentView,
      );
      if (blog) return renderBlogDetail(blog);
      return renderNotFound();
    }

    // Handle dynamic guides/services routes first
    if (currentView.startsWith("blogs/")) {
      const slug = currentView.split("/")[1];
      const blog = BLOG_DATA.find(
        (b) => b.id === slug || b.slug === `blogs/${slug}`,
      );
      if (blog) return renderBlogDetail(blog);
      return renderNotFound();
    }

    // Dynamic Category Handling (Handles ALL categories in ROUTES)
    const categoryKey = Object.keys(ROUTES.categories).find(
      (key) => currentView.startsWith(`${key}/`) || currentView === key,
    );
    if (categoryKey) {
      if (currentView === categoryKey) return renderCategoryList(categoryKey);
      return renderCategoryDetail(categoryKey, slugFrom(currentView));
    }

    if (currentView.startsWith("guides/")) {
      const slug = currentView.split("/")[1];
      const blog = BLOG_DATA.find(
        (b) => b.id === slug || b.slug === `blogs/${slug}`,
      );
      if (blog) return renderBlogDetail(blog);
      return renderBlogList();
    }
    if (currentView.startsWith("services/")) {
      const slug = currentView.split("/")[1];
      const service = SERVICES_DATA.find((s) => s.id === slug);
      return renderServiceDetail(service);
    }
    if (currentView.startsWith("features/")) {
      return renderFeatureDetail();
    }

    if (currentView === "guides") return renderBlogList();
    if (currentView === "blogs") return renderBlogList();
    if (currentView === "resources") return renderBlogList();

    if (currentView === "home") return renderHome();
    if (currentView === "about-us") return renderAbout();
    if (currentView === "features")
      return selectedService
        ? renderServiceDetail(selectedService)
        : renderFeaturesList();
    if (currentView === "features-detail") return renderFeatureDetail();
    if (currentView === "services") return renderServicesList();
    if (currentView === "reviews") return renderReviewsPage();
    // legacy alias fallback
    if (currentView === "blog") return renderBlogList();
    if (currentView === "help-center") return renderHelpCenter();
    if (currentView === "faqs") return renderFAQs();
    if (currentView === "changelog") return renderChangelog();
    if (currentView === "status") return renderStatus();
    if (currentView === "sitemap") return renderSitemap();
    if (currentView === "api-docs") return renderApiDocs();
    if (currentView === "careers") return renderCareers();
    if (currentView === "press") return renderPress();
    if (currentView === "contact") return renderContact();
    if (currentView === "privacy") return renderPrivacy();
    if (currentView === "terms") return renderTerms();
    if (currentView === "cookies") return renderCookies();
    if (currentView === "partners")
      return renderCategoryDetail("company", "partners");
    if (currentView === "press-release")
      return renderCategoryDetail("company", "press-release");
    if (currentView === "pricing")
      return (
        <div className="animate-fade-in">
          <PageHeader
            title="Pricing Plans"
            subtitle="Flexible options for businesses of all sizes."
          />
          <div className="pt-20 pb-20">{renderPricingPreview()}</div>
        </div>
      );

    return renderNotFound();
  };

  const renderHome = () => (
    <div className="animate-fade-in">
      {/* 1. Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50/50">
        <div className="w-full px-4 lg:px-12 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-bold tracking-wide border border-purple-100 animate-fade-in-up">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            AI-Powered Programmatic SEO v2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Capture Your Competitors' <br className="hidden md:block" />
            <span className="text-brand-gradient bg-clip-text text-transparent">
              Traffic With AI
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-slate-500 mb-10 leading-relaxed">
            Don't just write blogs. Generate hundreds of "Alternative To", "Best
            Of", and "How To" landing pages that capture high-intent traffic
            instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold rounded-full text-white bg-brand-gradient hover:opacity-90 shadow-xl shadow-purple-600/20 transition-all transform hover:-translate-y-1"
            >
              Analyze My Competitors
            </button>
            <button
              onClick={onSignIn}
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold rounded-full text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              Resume Project
            </button>
          </div>
        </div>

        {/* Background Blobs */}
        <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-purple-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute top-[20%] right-[20%] w-96 h-96 bg-orange-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>
      </div>

      {/* 2. Trusted By Section (Updated) */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">
            Trusted by 2,000+ Growth Teams
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500 items-center">
            {/* TechFlow */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <svg
                className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5 9.5 9.75 12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
              </svg>
              <span className="font-bold text-xl text-slate-700">TechFlow</span>
            </div>
            {/* Orbit */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <svg
                className="w-8 h-8 text-purple-600 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M12 2a10 10 0 0 1 10 10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-bold text-xl text-slate-700">Orbit</span>
            </div>
            {/* Layer */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <svg
                className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5 9.5 9.75 12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
              </svg>
              <span className="font-bold text-xl text-slate-700">Layer</span>
            </div>
            {/* Sisyphus */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <svg
                className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="font-bold text-xl text-slate-700">Sisyphus</span>
            </div>
            {/* Catalog */}
            <div className="flex items-center gap-2 group cursor-pointer">
              <svg
                className="w-8 h-8 text-slate-800 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span className="font-bold text-xl text-slate-700">Catalog</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comparison Table */}
      {renderComparisonSection()}

      {/* 4. The Engine Visualization */}
      {renderEngineSection()}

      {/* 5. The 6-Pillar Strategy (Existing) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
              Programmatic SEO Strategy
            </h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-4">
              The 6 Pillars of Traffic
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Most sites only focus on generic blog posts. To beat competitors,
              you need to capture traffic at every stage of the funnel using
              these 6 specific page types.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Alternative Pages",
                desc: "Target users searching for your competitor's alternatives (e.g. 'Mailchimp Alternatives').",
                icon: "🆚",
                id: "alternative-pages",
              },
              {
                title: "Best Of Pages",
                desc: "Rank for category searches like 'Best CRM for Small Business'.",
                icon: "🏆",
                id: "best-of-pages",
              },
              {
                title: "Solution Pages",
                desc: "Landing pages for specific problems like 'How to Automate Payroll'.",
                icon: "💡",
                id: "solution-pages",
              },
              {
                title: "FAQ Pages",
                desc: "Capture voice search traffic and 'People Also Ask' snippets.",
                icon: "❓",
                id: "faq-pages",
              },
              {
                title: "Testimonial Pages",
                desc: "Dedicated 'Wall of Love' pages to convert consideration into action.",
                icon: "⭐",
                id: "testimonials-pages",
              },
              {
                title: "Product Pages",
                desc: "Deep-dive feature pages linked to user intent.",
                icon: "📦",
                id: "product-pages",
              },
            ].map((pillar, i) => {
              const service = SERVICES_DATA.find((s) => s.id === pillar.id);
              return (
                <div
                  key={i}
                  onClick={() => service && openServiceDetail(service)}
                  className={`bg-slate-50 border border-slate-100 rounded-2xl p-8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${service ? "cursor-pointer" : ""}`}
                >
                  <div className="text-4xl mb-4">{pillar.icon}</div>
                  <h4 className="font-bold text-xl text-slate-900 mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                  {service && (
                    <span className="text-xs font-bold text-purple-600 mt-4 block">
                      View Details &rarr;
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Competitor Analysis Teaser */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-purple-900/40 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-block px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold uppercase tracking-wide mb-4">
              The Challenge
            </div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Why do 90% of sites fail?
            </h2>
            <div className="space-y-6 text-lg text-purple-100 leading-relaxed font-light">
              <p>
                They build "pretty" websites based on intuition, not data. They
                ignore the "Comparison" phase of the buyer's journey where 60%
                of decisions are made.
              </p>
              <p>
                Your competitors are ranking for "Best [Service]" and
                "[Competitor] vs [You]". If you don't have those pages, you are
                invisible.
              </p>
              <p className="font-bold text-white">
                Autopilot SEO automatically identifies these gaps and generates
                the exact pages you need to fill them.
              </p>
            </div>
            <button
              onClick={() => navigateTo("about-us")}
              className="mt-8 text-white border-b border-purple-400 pb-1 font-bold hover:text-purple-300 flex items-center w-fit"
            >
              Read Our Mission{" "}
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-tr from-purple-500 to-orange-500 rounded-3xl transform rotate-3 scale-105 blur-lg opacity-50"></div>
            <img
              src="https://image.pollinations.ai/prompt/data%20analytics%20dashboard%20mockup%20glowing%20dark%20mode?width=800&height=800&nologo=true"
              alt="Data Analysis"
              className="relative rounded-3xl shadow-2xl z-10 border border-white/20 w-full object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 border border-slate-100 max-w-xs text-slate-900">
              <div className="flex items-center mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Traffic Gap
                </span>
              </div>
              <div className="text-2xl font-bold">
                You are missing 450+ visits/mo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Workflow */}
      {renderWorkflowSection()}

      {/* 8. Services Preview */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 lg:px-12 text-center mb-16">
          <h2 className="text-purple-600 font-bold tracking-wide uppercase text-sm mb-3">
            Our Intelligence Suite
          </h2>
          <h3 className="text-4xl font-bold text-slate-900">
            Explore Powerful AI Modules
          </h3>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Explore the powerful AI modules that power the Autopilot SEO
            platform.
          </p>
        </div>
        <div className="w-full px-4 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {[
            {
              id: "ai-market-analysis",
              title: "AI Market Analysis",
              desc: "Deep-dive competitive intelligence scanning local rivals.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 3.055A9 9 0 1021 12h-2a7 7 0 11-7-7V3.055z"
                  />
                </svg>
              ),
            },
            {
              id: "intelligent-web-builder",
              title: "Intelligent Web Builder",
              desc: "Generate fully coded, responsive HTML/Tailwind websites.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7h18M3 12h18M3 17h18"
                  />
                </svg>
              ),
            },
            {
              id: "content-strategist",
              title: "Content Strategist",
              desc: "High-converting sales copy tailored to your industry.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 19.5V8l8-5 8 5v11.5M12 3v18"
                  />
                </svg>
              ),
            },
            {
              id: "seo-architect",
              title: "SEO Architect",
              desc: "Sitemap structure based on actual search volume.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 9h12M6 15h12M6 4h12M6 20h12"
                  />
                </svg>
              ),
            },
            {
              id: "auto-blog-generator",
              title: "Auto-Blog Generator",
              desc: "Keep your site fresh with AI-written articles.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-7 7-4-4"
                  />
                </svg>
              ),
            },
            {
              id: "local-citation-helper",
              title: "Local Citation Helper",
              desc: "Ensure NAP consistency across the web.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 0c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z"
                  />
                </svg>
              ),
            },
          ].map((m) => (
            <div
              key={m.id}
              onClick={() => navigateTo(`services/${m.id}`)}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-purple-200 transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                {m.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                {m.title}
              </h4>
              <p className="text-slate-600 mb-6 grow leading-relaxed">
                {m.desc}
              </p>
              <span className="text-purple-600 font-bold text-sm">
                View Details &rarr;
              </span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button
            onClick={() => navigateTo("features")}
            className="px-8 py-3 bg-white border border-slate-300 rounded-full text-slate-700 font-bold hover:bg-slate-50 transition shadow-sm"
          >
            View All Features
          </button>
        </div>
      </section>

      {/* 9. Design Gallery */}
      {renderDesignSection()}

      {/* 10. Growth Visualization */}
      {renderGrowthSection()}

      {/* 11. Free Tools */}
      {renderFreeTools()}

      {/* 12. Reviews */}
      <section className="py-24 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
            Testimonials
          </h2>
          <h3 className="text-4xl font-bold text-slate-900">
            What Our Users Say
          </h3>
        </div>
        {renderReviewsSlider()}
      </section>

      {/* 13. Pricing */}
      <section className="py-24 bg-slate-50">
        <div className="w-full px-4 lg:px-12 text-center mb-16">
          <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
            Plans
          </h2>
          <h3 className="text-4xl font-bold text-slate-900">
            Transparent Pricing
          </h3>
          <p className="text-slate-500 mt-4">
            Start for free. No credit card required.
          </p>
        </div>
        {renderPricingPreview()}
      </section>

      {/* 14. Blog Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3">
                Latest Insights
              </h2>
              <h3 className="text-3xl font-bold text-slate-900">
                Insights & Updates from Autopilot SEO
              </h3>
            </div>
            <button
              onClick={() => navigateTo("blogs")}
              className="hidden md:block text-purple-600 font-bold hover:underline"
            >
              View All Articles &rarr;
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_DATA.slice(0, 3).map((post) => (
              <div
                key={post.id}
                onClick={() => openBlogDetail(post)}
                className="cursor-pointer bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold text-purple-600 mb-2 uppercase">
                    {post.cat}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2 group-hover:text-purple-700 transition">
                    {post.title}
                  </h4>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <button
              onClick={() => navigateTo("blogs")}
              className="text-purple-600 font-bold hover:underline"
            >
              View All Articles &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 15. FAQ Teaser */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Do I need to know how to code?",
                a: "No. The AI handles all the coding. You just need to be able to upload files to a host, or hand them off to a developer.",
              },
              {
                q: "Is the content unique?",
                a: "Yes. Our AI writes unique content for every page based on your specific business and location data.",
              },
              {
                q: "Can I edit the site afterwards?",
                a: "Absolutely. You get full access to the HTML code, and we offer a 'Magic Edit' tool to refine the design before you download.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group border border-slate-200 rounded-xl bg-slate-50 open:bg-white open:ring-2 open:ring-purple-100 transition-all"
              >
                <summary className="flex justify-between items-center font-bold cursor-pointer list-none p-6 text-slate-900">
                  <span>{item.q}</span>
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6"></path>
                    </svg>
                  </span>
                </summary>
                <div className="text-slate-600 px-6 pb-6 pt-0">{item.a}</div>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button
              onClick={() => navigateTo("faqs")}
              className="text-slate-500 font-medium hover:text-purple-600 text-sm"
            >
              View full FAQ page
            </button>
          </div>
        </div>
      </section>

      {/* 16. CTA */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-purple-900/40 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to dominate your local market?
          </h2>
          <p className="text-xl text-purple-200 mb-10">
            Join thousands of business owners who have automated their SEO
            strategy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-purple-50 transition shadow-lg text-lg"
            >
              Analyze My Competitors
            </button>
            <button
              onClick={() => navigateTo("contact")}
              className="bg-transparent border-2 border-slate-700 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition text-lg"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderHelpCenter = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Help Center"
        subtitle="Guides, tutorials, and support for Autopilot SEO."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {/* Search bar */}
          <div className="relative max-w-xl mx-auto mb-16">
            <input
              type="text"
              placeholder="Search for help..."
              className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-200 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none"
            />
            <svg
              className="absolute left-4 top-4 w-6 h-6 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          {/* Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Getting Started",
              "Account & Billing",
              "Website Editor",
              "SEO Tools",
              "Domain & Hosting",
              "Troubleshooting",
            ].map((cat, i) => (
              <div
                key={i}
                className="p-6 border border-slate-200 rounded-xl hover:border-purple-400 cursor-pointer transition text-center group bg-white shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-800 mb-2 group-hover:text-purple-600">
                  {cat}
                </h3>
                <p className="text-sm text-slate-500">View 5 articles</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="About Us"
        subtitle="We believe market intelligence shouldn't be reserved for Fortune 500 companies."
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-purple-600 font-bold uppercase tracking-wide mb-4 text-sm">
                Our Mission
              </h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-6">
                Leveling the Playing Field
              </h3>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
                <p>
                  Autopilot SEO was born from a simple observation: local
                  businesses often have better services but worse digital
                  strategies than their corporate competitors.
                </p>
                <p>
                  Most small business owners are experts in their
                  craft—plumbing, dentistry, law—not in SEO or code. They rely
                  on predatory agencies that charge high monthly fees for
                  template websites.
                </p>
                <p>
                  We built Autopilot SEO to break this cycle. By automating the
                  expensive parts of the process (market research, coding,
                  copywriting), we give you a $10,000 website strategy for a
                  fraction of the cost.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://image.pollinations.ai/prompt/modern%20tech%20startup%20office%20people%20working%20together?width=800&height=600&nologo=true"
                className="rounded-2xl shadow-lg mb-8 transform translate-y-8"
                alt="Strategy"
              />
              <img
                src="https://image.pollinations.ai/prompt/whiteboard%20brainstorming%20session%20creative?width=800&height=600&nologo=true"
                className="rounded-2xl shadow-lg mt-8 transform -translate-y-8"
                alt="Brainstorming"
              />
            </div>
          </div>
        </div>
      </section>
      {/* ... timeline ... */}
    </div>
  );

  const renderContact = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Contact Us"
        subtitle="Have questions about the platform? Need enterprise features? We are here to help."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Get in touch</h3>
          <p className="text-slate-600">Email: support@autopilotseo.com</p>
        </div>
      </div>
    </div>
  );

  const renderBlogDetail = (blog: any) => {
    const parentLabel =
      blog.slug?.startsWith("case-studies/") || blog.cat === "Case Study"
        ? "Case Studies"
        : "Blogs";
    return (
      <div className="animate-fade-in">
        <PageHeader
          title={blog.title}
          subtitle={`${blog.cat} • ${blog.date}`}
          parent={parentLabel}
        />
        <div className="py-24 bg-white">
          <article className="max-w-4xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-3">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full rounded-2xl shadow-lg mb-12 border border-slate-100"
                />
                <div className="prose prose-lg prose-purple max-w-none text-slate-600 leading-loose">
                  <p className="text-xl font-light text-slate-500 mb-8 border-l-4 border-purple-500 pl-4 italic">
                    {blog.excerpt}
                  </p>
                  <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                </div>
                <div className="mt-12 p-8 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Want pages like this, fast?
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Generate production-ready code and publish in minutes.
                  </p>
                  <button
                    onClick={onGetStarted}
                    className="bg-brand-gradient text-white px-8 py-3 rounded-full font-bold"
                  >
                    Start Building
                  </button>
                </div>

                {/* Comments Section */}
                <div className="mt-12 pt-12 border-t border-slate-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">
                    Comments (0)
                  </h3>
                  <div className="bg-slate-50 rounded-xl p-8 text-center border border-slate-200">
                    <p className="text-slate-600 mb-4">Join the discussion.</p>
                    <button
                      onClick={onSignIn}
                      className="px-6 py-2 bg-white border border-slate-200 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Sign in to comment
                    </button>
                  </div>
                </div>
              </div>
              <aside className="lg:col-span-1">
                <div className="sticky top-28 space-y-4">
                  {BLOG_DATA.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => openBlogDetail(p)}
                      className="block text-left p-3 border border-slate-200 rounded-xl hover:bg-purple-50"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </article>
        </div>
      </div>
    );
  };

  const renderNotFound = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Page Not Found"
        subtitle="We couldn't find that route."
      />
      <div className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-slate-600 mb-8">
            Check the URL or use the navigation. All pages are available from
            the sitemap.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigateTo("home")}
              className="px-6 py-3 rounded-full border border-slate-200 font-bold"
            >
              Go Home
            </button>
            <button
              onClick={() => navigateTo("sitemap")}
              className="px-6 py-3 rounded-full border border-slate-200 font-bold"
            >
              Open Sitemap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  const renderPrivacy = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Privacy Policy"
        subtitle="Our commitment to protecting your data and privacy."
      />
      <div className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
            <p>We value your privacy...</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTerms = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Terms of Service"
        subtitle="Rules and regulations for using Autopilot SEO."
      />
      <div className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
            <p>By using our service, you agree to...</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCookies = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Cookie Policy"
        subtitle="How we use cookies to improve your experience."
      />
      <div className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
            <p>This site uses cookies...</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReviewsPage = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Success Stories"
        subtitle="Join 10,000+ business owners who modernized their strategy."
      />
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS_DATA.map((review, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-lg transition"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, r) => (
                    <span key={r}>★</span>
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6 grow leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center mt-4 border-t border-slate-100 pt-4">
                  <div className="w-10 h-10 bg-brand-gradient rounded-full text-white flex items-center justify-center font-bold mr-3">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      {review.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {review.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderFAQs = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Common questions about our AI platform and technology."
      />
      <div className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          {/* FAQ content */}
          <div className="space-y-4">
            {[
              {
                q: "Do I need to know code?",
                a: "No. The AI handles all the coding.",
              },
              {
                q: "Can I customize pages?",
                a: "Yes. You can edit copy and structure.",
              },
              {
                q: "How fast can I launch?",
                a: "Minutes for generation, hours to publish.",
              },
              {
                q: "Is it SEO compliant?",
                a: "Pages include proper meta, schema, and fast HTML.",
              },
              {
                q: "Can I export HTML?",
                a: "You can download or sync to your CMS.",
              },
              {
                q: "What about analytics?",
                a: "You can enable GA via environment configuration.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group border border-slate-200 rounded-xl bg-white p-4"
              >
                <summary className="font-bold cursor-pointer">{item.q}</summary>
                <p className="mt-2 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => navigateTo("features")}
              className="border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold hover:border-purple-300 hover:bg-purple-50"
            >
              Explore Features
            </button>
            <button
              onClick={() => navigateTo("pricing")}
              className="border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold hover:border-purple-300 hover:bg-purple-50"
            >
              View Pricing
            </button>
            <button
              onClick={() => navigateTo("help-center")}
              className="border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold hover:border-purple-300 hover:bg-purple-50"
            >
              Help Center
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderChangelog = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Changelog"
        subtitle="Product update history and version details."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            {[
              {
                version: "v1.8.0",
                date: "2025-11-15",
                items: [
                  "Annual billing",
                  "Header/footer update",
                  "SEO meta automation",
                ],
              },
            ].map((rel, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-6">
                <div className="flex justify-between items-center mb-3">
                  <div className="text-xl font-bold text-slate-900">
                    {rel.version}
                  </div>
                  <div className="text-sm text-slate-500">{rel.date}</div>
                </div>
                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                  {rel.items.map((it, idx) => (
                    <li key={idx}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStatus = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="System Status"
        subtitle="Live availability of Autopilot SEO services."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-700 font-medium">
            All systems operational
          </div>
        </div>
      </div>
    </div>
  );

  const renderSitemap = () => (
    <div className="animate-fade-in">
      <PageHeader title="Sitemap" subtitle="Browse all sections of the site." />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "home",
              "about-us",
              "features",
              "services",
              "blogs",
              "pricing",
              "reviews",
              "help-center",
              "faqs",
              "contact",
              "privacy",
              "terms",
              "cookies",
              "changelog",
              "status",
              "sitemap",
              "api-docs",
              "careers",
              "press",
            ].map((v) => (
              <button
                key={v}
                onClick={() => navigateTo(v as View)}
                className="text-left p-4 border border-slate-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition"
              >
                /{v}
              </button>
            ))}
          </div>
          <div className="mt-10">
            <h4 className="text-slate-900 font-bold mb-4">Services</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICES_DATA.map((s) => (
                <button
                  key={s.id}
                  onClick={() => navigateTo(`services/${s.id}` as View)}
                  className="text-left p-4 border border-slate-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition"
                >
                  /services/{s.id}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderApiDocs = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="API Documentation"
        subtitle="Integrate Autopilot SEO with your stack."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-slate max-w-none">Coming soon.</div>
        </div>
      </div>
    </div>
  );

  const renderCareers = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Careers"
        subtitle="Join the team building the future of SEO."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-slate max-w-none">
            No open roles at this time.
          </div>
        </div>
      </div>
    </div>
  );

  const renderPress = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Press"
        subtitle="Brand assets and contact for media."
      />
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-slate max-w-none">
            For press inquiries, email press@autopilotseo.com.
          </div>
        </div>
      </div>
    </div>
  );

  const GuidesHome: React.FC<{ navigateTo: (v: View) => void }> = ({
    navigateTo,
  }) => {
    const [query, setQuery] = React.useState("");
    const sections = [
      {
        id: "getting-started",
        title: "Getting Started",
        keywords: ["setup", "start", "install"],
        content: (
          <div>
            <p className="text-slate-600 mb-6">
              Follow these steps to get up and running quickly.
            </p>
            <ol className="list-decimal list-inside space-y-4 text-slate-700">
              <li>Sign in and create your first project.</li>
              <li>Run competitor analysis to identify page opportunities.</li>
              <li>Generate a landing page with Intelligent Web Builder.</li>
              <li>Publish and monitor results in the dashboard.</li>
            </ol>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <img
                src="https://placehold.co/800x500/png?text=Project+Setup"
                alt="Project setup screenshot"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/Autopilot-SEO-Logo.png";
                }}
                className="rounded-xl border border-slate-200"
              />
              <img
                src="https://placehold.co/800x500/png?text=Competitor+Analysis"
                alt="Competitor analysis screenshot"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/Autopilot-SEO-Logo.png";
                }}
                className="rounded-xl border border-slate-200"
              />
            </div>
            <div className="mt-6">
              <button
                onClick={() => printSection("getting-started")}
                className="px-6 py-3 rounded-full border border-slate-200 font-bold hover:bg-slate-50"
              >
                Print/Save PDF
              </button>
            </div>
          </div>
        ),
      },
      {
        id: "best-practices",
        title: "Best Practices",
        keywords: ["tips", "patterns", "performance"],
        content: (
          <div>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-start">
                <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 mr-3"></span>
                Use lightweight pages and avoid heavy scripts.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 mr-3"></span>
                Map every page to a clear intent and add internal links.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 mr-3"></span>
                Keep CTAs above the fold and repeat at the end.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 mr-3"></span>
                Write accessible alt text and use semantic headings.
              </li>
            </ul>
            <div className="mt-6">
              <button
                onClick={() => printSection("best-practices")}
                className="px-6 py-3 rounded-full border border-slate-200 font-bold hover:bg-slate-50"
              >
                Print/Save PDF
              </button>
            </div>
          </div>
        ),
      },
      {
        id: "faqs",
        title: "FAQs",
        keywords: ["faq", "questions"],
        content: (
          <div className="space-y-4">
            {[
              {
                q: "Do I need a developer to use Autopilot?",
                a: "No. Non-technical users can generate and publish pages. Developers can edit code when needed.",
              },
              {
                q: "Can I export my pages?",
                a: "Yes. You own the HTML and can host it anywhere.",
              },
              {
                q: "Will this work for local businesses?",
                a: "Yes. Modules include local intent and NAP-friendly structures.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group border border-slate-200 rounded-xl bg-white p-4 open:ring-2 open:ring-purple-100 open:bg-slate-50"
              >
                <summary className="font-bold cursor-pointer flex justify-between items-center list-none">
                  {item.q}
                  <span className="group-open:rotate-180 transition-transform duration-200">
                    <svg
                      className="w-5 h-5 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        ),
      },
      {
        id: "troubleshooting",
        title: "Troubleshooting",
        keywords: ["errors", "issues", "fix"],
        content: (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white border border-slate-200 rounded-xl">
                <div className="font-bold mb-2">Images not loading</div>
                <p className="text-slate-600">
                  Use the public assets folder and root paths. Add an onError
                  fallback to local assets.
                </p>
              </div>
              <div className="p-6 bg-white border border-slate-200 rounded-xl">
                <div className="font-bold mb-2">Server not on port 3000</div>
                <p className="text-slate-600">
                  Ensure preview config sets `port: 3000` with `strictPort:
                  true`.
                </p>
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={() => printSection("troubleshooting")}
                className="px-6 py-3 rounded-full border border-slate-200 font-bold hover:bg-slate-50"
              >
                Print/Save PDF
              </button>
            </div>
          </div>
        ),
      },
      {
        id: "resources",
        title: "Related Resources",
        keywords: ["links", "resources"],
        content: (
          <div>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => navigateTo("features")}
                  className="text-purple-600 font-bold"
                >
                  Features Overview →
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("services")}
                  className="text-purple-600 font-bold"
                >
                  Services Catalog →
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("blogs")}
                  className="text-purple-600 font-bold"
                >
                  Blog & Guides →
                </button>
              </li>
              <li>
                <a
                  href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
                  target="_blank"
                  rel="noopener"
                  className="text-purple-600 font-bold"
                >
                  Google SEO Starter Guide →
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <button
                onClick={() => printSection("resources")}
                className="px-6 py-3 rounded-full border border-slate-200 font-bold hover:bg-slate-50"
              >
                Print/Save PDF
              </button>
            </div>
          </div>
        ),
      },
    ];

    const filtered = sections.filter(
      (s) =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.keywords.some((k) => k.includes(query.toLowerCase())),
    );

    const scrollTo = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const printSection = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const w = window.open("", "_blank");
      if (!w) return;
      w.document.write(
        `<html><head><title>${document.title}</title></head><body>` +
          el.innerHTML +
          "</body></html>",
      );
      w.document.close();
      w.focus();
      w.print();
      w.close();
    };

    const submitFeedback = (e: React.FormEvent) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      const data = new FormData(form);
      const msg = String(data.get("message") || "");
      const email = String(data.get("email") || "");
      try {
        localStorage.setItem(
          "guide_feedback",
          JSON.stringify({ msg, email, at: Date.now() }),
        );
      } catch {}
      const body = encodeURIComponent(
        msg + (email ? `\n\nFrom: ${email}` : ""),
      );
      window.location.href = `mailto:feedback@autopilotseo.com?subject=Guide%20Feedback&body=${body}`;
    };

    return (
      <div className="animate-fade-in">
        <PageHeader
          title="Guides"
          subtitle="Detailed instructions, best practices, and resources."
        />
        <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <aside className="lg:col-span-1">
                <div className="sticky top-28">
                  <input
                    aria-label="Search guides"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search topics"
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 mb-6"
                  />
                  <div className="border border-slate-200 rounded-xl p-4">
                    <h4 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wider">
                      Table of Contents
                    </h4>
                    <ul className="space-y-2 text-sm">
                      {sections.map((s) => (
                        <li key={s.id}>
                          <button
                            onClick={() => scrollTo(s.id)}
                            className="text-left w-full hover:text-purple-600"
                          >
                            {s.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
              <div className="lg:col-span-3">
                {filtered.map((s) => (
                  <section key={s.id} id={s.id} className="mb-16">
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                      {s.title}
                    </h2>
                    {s.content}
                  </section>
                ))}
                <section className="mb-16" id="feedback">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">
                    Feedback
                  </h2>
                  <p className="text-slate-600 mb-4">
                    Suggest improvements or request topics. Your input helps us
                    make this guide better.
                  </p>
                  <form onSubmit={submitFeedback} className="space-y-3">
                    <input
                      name="email"
                      type="email"
                      placeholder="Email (optional)"
                      className="w-full border border-slate-300 rounded-xl px-4 py-3"
                    />
                    <textarea
                      name="message"
                      required
                      placeholder="Your feedback"
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 h-32"
                    ></textarea>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="bg-brand-gradient text-white px-6 py-3 rounded-full font-bold"
                      >
                        Send Feedback
                      </button>
                      <button
                        type="button"
                        onClick={() => printSection("getting-started")}
                        className="px-6 py-3 rounded-full border border-slate-200 font-bold"
                      >
                        Print Page
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBlogList = () => {
    const visibleBlogs = BLOG_DATA.filter((post) => {
      const cat = (post.cat || "").toLowerCase();
      const title = (post.title || "").toLowerCase();
      const isCaseStudyCat = cat === "case study";
      const isCaseStudyTitle = title.startsWith("case study");
      return !(isCaseStudyCat || isCaseStudyTitle);
    });

    return (
      <div className="animate-fade-in">
        <PageHeader
          title="Resources"
          subtitle="Expert advice on Local SEO, web design trends, and small business growth."
        />
        <div className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {visibleBlogs.map((post) => (
                <div
                  key={post.id}
                  onClick={() => openBlogDetail(post)}
                  className="cursor-pointer bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-purple-600 uppercase">
                        {post.cat}
                      </span>
                      <span className="text-xs text-slate-400">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-sm line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <span className="text-sm font-bold text-purple-600 group-hover:underline">
                      Read Guide &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderFeaturesList = () => (
    <div className="animate-fade-in">
      <PageHeader
        title={currentView === "services" ? "Services" : "Platform Features"}
        subtitle="Explore the powerful AI modules that power the Autopilot SEO platform."
      />
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-3 text-center">
            Modules
          </h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Our Intelligence Suite
          </h3>
          <div className="relative">
            {/* Horizontal Carousel Container */}
            <div className="overflow-x-auto scrollbar-hide">
              <div
                className="flex gap-6 pb-4"
                style={{ scrollSnapType: "x mandatory" }}
              >
                {SERVICES_DATA.filter((s) => s.category === "module").map(
                  (service, index) => (
                    <div
                      key={service.id}
                      onClick={() => openServiceDetail(service)}
                      className="relative shrink-0 w-80 h-96 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-105"
                      style={{ scrollSnapAlign: "start" }}
                    >
                      {/* Background Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                          backgroundImage: `url('https://image.pollinations.ai/prompt/${encodeURIComponent(service.title)}%20service%20dashboard%20ui%20modern%20dark%20mode?width=400&height=600&nologo=true')`,
                        }}
                      />

                      {/* Dark Overlay */}
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-300" />

                      {/* First Card Highlight Indicator */}
                      {index === 0 && (
                        <div className="absolute top-4 left-4">
                          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                        </div>
                      )}

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                        {/* Title at Bottom Left */}
                        <h3 className="text-white text-2xl font-bold max-w-[70%]">
                          {service.title}
                        </h3>

                        {/* Circular Arrow Icon at Bottom Right */}
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-colors duration-300">
                          <svg
                            className="w-6 h-6 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Scroll Indicators */}
            <div className="flex justify-center mt-4 gap-2">
              {SERVICES_DATA.filter((s) => s.category === "module").map(
                (_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      index === 0 ? "bg-purple-500" : "bg-slate-300"
                    }`}
                  />
                ),
              )}
            </div>
          </div>
          <h3 className="mt-20 text-3xl font-bold text-slate-900 mb-6 text-center">
            Why It Matters
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-purple-50 rounded-2xl border border-purple-100">
              <h4 className="font-bold text-slate-900 mb-2">
                Win Comparison Traffic
              </h4>
              <p className="text-slate-600">
                Capture buyers searching for alternatives and category leaders
                with editorial, high-intent pages.
              </p>
            </div>
            <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-slate-900 mb-2">
                Build Fast, Own the Code
              </h4>
              <p className="text-slate-600">
                Generate responsive HTML with Tailwind classes and deploy
                anywhere — no lock-in.
              </p>
            </div>
            <div className="p-8 bg-green-50 rounded-2xl border border-green-100">
              <h4 className="font-bold text-slate-900 mb-2">
                Architect For Demand
              </h4>
              <p className="text-slate-600">
                Design sitemaps and silos based on real search volume, not
                guesswork.
              </p>
            </div>
          </div>
          <div className="mt-20">
            <div className="max-w-3xl mx-auto text-center bg-slate-50 rounded-3xl p-10 border border-slate-100">
              <h4 className="text-2xl font-bold text-slate-900 mb-3">
                Start Free Analysis
              </h4>
              <p className="text-slate-600 mb-6">
                Analyze competitors and get a prioritized backlog of build-ready
                pages in minutes.
              </p>
              <button
                onClick={onGetStarted}
                className="bg-brand-gradient text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFeatureDetail = () => {
    return (
      <div className="animate-fade-in">
        <FeatureDetailPage
          currentView={currentView}
          navigateTo={onNavigate}
          onGetStarted={onGetStarted}
          onSignIn={onSignIn}
        />
      </div>
    );
  };

  const renderServicesList = () => (
    <div className="animate-fade-in">
      <PageHeader
        title="Services"
        subtitle="Explore the conversion-focused service pages Autopilot can generate."
      />
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <h2 className="text-blue-600 font-bold uppercase tracking-wide text-sm mb-3 text-center">
            Page Types
          </h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Service Pages We Generate
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES_DATA.filter((s) => s.category === "service").map(
              (service) => (
                <div
                  key={service.id}
                  onClick={() => openServiceDetail(service)}
                  className="flex flex-col bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-2xl hover:border-purple-200 transition-all cursor-pointer"
                >
                  <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6 grow leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <span className="text-purple-600 font-bold text-sm">
                    View Details &rarr;
                  </span>
                </div>
              ),
            )}
          </div>
          <div className="mt-20">
            <div className="max-w-3xl mx-auto text-center bg-slate-50 rounded-3xl p-10 border border-slate-100">
              <h4 className="text-2xl font-bold text-slate-900 mb-3">
                Need Pages That Convert?
              </h4>
              <p className="text-slate-600 mb-6">
                Generate the right page types mapped to intent and start
                shipping in hours.
              </p>
              <button
                onClick={onGetStarted}
                className="bg-brand-gradient text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition"
              >
                Start Building
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <SEO {...seoProps} />
      <div className="bg-white font-sans text-slate-900 overflow-x-hidden flex flex-col min-h-screen">
        <SiteHeader
          currentView={currentView}
          onNavigate={(v) => navigateTo(v as View)}
          onSignIn={onSignIn}
          onGetStarted={onGetStarted}
          isAuthenticated={!!isAuthenticated}
        />

        <main className="grow pt-20 lg:pt-20">
          {renderContent()}
          {currentView === "home" && false && (
            <>
              <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 lg:px-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
                    Feature Hubs
                  </h2>
                  <p className="text-slate-600 mb-12 text-center">
                    Browse all hubs and their top items. Jump directly into any
                    page.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(ROUTES.categories).map(
                      ([key, cat]: any, i: number) => (
                        <div
                          key={i}
                          className="p-6 bg-white rounded-2xl border border-slate-200"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                              <svg
                                className="w-6 h-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </div>
                            <div className="font-bold text-slate-900">
                              {cat.title}
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {cat.items.slice(0, 6).map((it: any) => (
                              <li
                                key={it.id}
                                className="flex items-center justify-between"
                              >
                                <span className="text-slate-600 text-sm">
                                  {it.title}
                                </span>
                                <button
                                  onClick={() => navigateTo(it.slug)}
                                  className="text-purple-600 text-xs font-semibold"
                                >
                                  Open →
                                </button>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4">
                            <button
                              onClick={() => navigateTo(key)}
                              className="text-slate-700 text-xs hover:text-purple-600 font-semibold"
                            >
                              View All →
                            </button>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </>
  );
};

export default LandingPage;
