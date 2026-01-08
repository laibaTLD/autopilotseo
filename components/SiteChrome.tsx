import React, { useState } from 'react';
import logoUrl from '../assets/Autopilot-SEO-Logo.png';
import { RouteItem } from '../pages/routes';

type FooterLink = { label: string; slug: string; };

const mapRouteItemsToFooterLinks = (items: RouteItem[]): FooterLink[] => {
  return items.map(item => ({ label: item.title, slug: item.slug }));
};
import { ROUTES } from '../pages/routes';

type View =
  | 'home'
  | 'about-us'
  | 'features'
  | 'services'
  | 'reviews'
  | 'case-studies'
  | 'blogs'
  | 'guides'
  | 'pricing'
  | 'contact'
  | 'tools'
  | 'partner'
  | 'tutorials'
  | 'account'
  | 'help-center'
  | 'faqs'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | string;

interface HeaderProps {
  currentView?: string;
  onNavigate?: (view: string) => void;
  onLogoClick?: () => void;
  onSignIn?: () => void;
  onGetStarted?: () => void;
  rightSlot?: React.ReactNode;
  isAuthenticated?: boolean;
}

const NAV_LINKS: { name: string; view: View }[] = [
  { name: 'About Us', view: 'about-us' },
  { name: 'Services', view: 'services' },
  { name: 'Reviews', view: 'reviews' },
  { name: 'Blogs', view: 'blogs' },
  { name: 'Tools', view: 'tools' },
  { name: 'Pricing', view: 'pricing' },
  { name: 'Contact', view: 'contact' }
];

export const SiteHeader: React.FC<HeaderProps> = ({ currentView, onNavigate, onLogoClick, onSignIn, onGetStarted, rightSlot, isAuthenticated }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleNavigate = (view: View) => {
    if (onNavigate) onNavigate(view);
    setMobileOpen(false);
  };

  const handleLogo = () => {
    if (onLogoClick) onLogoClick();
    else if (onNavigate) onNavigate('home');
  };

  return (
    <nav className="fixed w-full z-999999999 bg-[#ffff] backdrop-blur-md border-b border-[#ffff] transition-all duration-300" role="navigation" aria-label="Primary">
      <div className="w-full px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={handleLogo}>
            <img src={logoUrl} alt="Autopilot SEO" className="h-16 object-contain" />
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handleNavigate(link.view)}
                className={`text-sm font-medium transition-colors ${currentView === link.view ? 'text-[#19173D]' : 'text-[#38365e] hover:text-[#19173D]'}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            {rightSlot ? (
              <>{rightSlot}</>
            ) : (
              <>
                {isAuthenticated ? (
                  <button
                    onClick={() => onNavigate && onNavigate('dashboard')}
                    className="text-[#19173D] hover:text-[#19173D]font-medium px-4 py-2 transition"
                  >
                    Dashboard
                  </button>
                ) : (
                  onSignIn && (
                    <button
                      onClick={onSignIn}
                      className="text-[#19173D] hover:text-[#19173D] font-medium px-4 py-2 transition"
                    >
                      Sign In
                    </button>
                  )
                )}
                {onGetStarted && (
                  <button onClick={onGetStarted} className="bg-brand-gradient text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-purple-600/30 hover:shadow-xl">Get Started</button>
                )}
              </>
            )}
          </div>

          <div className="lg:hidden flex items-center">
            <button
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl border border-white/30 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-purple-400"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
              )}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-white/10 py-3 bg-[#19173D]">
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigate(link.view)}
                  className={`px-3 py-2 text-left rounded-xl ${currentView === link.view ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/10'}`}
                >
                  {link.name}
                </button>
              ))}
              <div className="flex items-center gap-3 pt-2">
                {onSignIn && (
                  <button
                    onClick={onSignIn}
                    className="flex-1 border border-white/40 rounded-xl px-3 py-2 text-white"
                  >
                    Sign In
                  </button>
                )}
                {onGetStarted && (
                  <button
                    onClick={onGetStarted}
                    className="flex-1 bg-brand-gradient text-white rounded-xl px-3 py-2 font-semibold"
                  >
                    Get Started
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

interface FooterProps {
  onNavigate?: (view: string) => void;
}

const MEGA_FOOTER_LINKS = {
  product: [
    { label: 'Features Overview', slug: 'features' },
    { label: 'Pricing Plans', slug: 'pricing' },
    { label: 'Success Stories', slug: 'reviews' },
    { label: 'Generate Alternative Pages', slug: 'services/alternative-pages' },
    { label: 'Generate Best Pages', slug: 'services/best-of-pages' },
    { label: 'Generate FAQ Pages', slug: 'faq/build-high-converting-faq-pages' },
    { label: 'Generate Solutions', slug: 'services/solution-pages' },
    { label: 'Generate Testimonials', slug: 'testimonials/build-high-converting-testimonials-page' },
  ],
  company: [
    { label: 'About Us', slug: 'about-us' },
    { label: 'Careers', slug: 'careers' },
    { label: 'Press', slug: 'press' },
    { label: 'Partners', slug: 'company/partners' },
  ],
  resources: [
    { label: 'Blogs', slug: 'blogs' },
    { label: 'Free AI SERP Snippet Optimizer', slug: 'tools/serp-snippet-optimizer' },
    { label: 'One‑Click FAQ & How‑To Schema Generator', slug: 'tools/faq-schema-generator' },
    { label: 'AI Internal Link Finder', slug: 'tools/internal-link-finder' },
    { label: "'Alternative To' Page Outline Generator", slug: 'tools/alternative-outline-generator' },
    { label: 'Free Readability & Tone Analyzer', slug: 'tools/readability-tone-analyzer' },
  ],
  services: [
    { label: 'How to Build High‑Converting Alternative Pages', slug: 'alternative/build-high-converting-alternative-pages' },
    { label: 'Top SEO.ai Alternatives 2026', slug: 'alternative/top-seoai-alternatives-2026' },
    { label: 'Top Surfer SEO Alternatives 2026', slug: 'alternative/top-surfer-seo-alternatives-2026' },
    { label: 'Top Clearscope Alternatives 2026', slug: 'alternative/top-clearscope-alternatives-2026' },
    { label: 'Top Frase Alternatives 2026', slug: 'alternative/top-frase-alternatives-2026' },
  ],
  support: [
    { label: 'Help Center', slug: 'help-center' },
    { label: 'FAQs', slug: 'faqs' },
    { label: 'Contact', slug: 'contact' },
    { label: 'Cookies', slug: 'Cookies' },
  ]
};

export const SiteFooter: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigate = (view: View) => {
    if (onNavigate) onNavigate(view);
  };
  const socials = [
    { label: 'X', href: 'https://twitter.com/', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.243 3H21l-7.41 8.476L21.5 21h-3.27l-5.77-6.86L6.758 21H3l7.79-8.92L3.5 3h3.27l5.46 6.5L18.243 3z"/></svg>
    )},
    { label: 'GitHub', href: 'https://github.com/', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.342-3.369-1.342-.455-1.156-1.112-1.465-1.112-1.465-.909-.62.069-.608.069-.608 1.004.071 1.533 1.031 1.533 1.031.893 1.53 2.345 1.088 2.915.833.091-.647.35-1.088.636-1.34-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.985 1.029-2.684-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.851.004 1.706.115 2.505.337 1.909-1.294 2.748-1.025 2.748-1.025.546 1.378.203 2.397.1 2.65.64.699 1.028 1.593 1.028 2.684 0 3.842-2.338 4.687-4.566 4.936.36.31.682.92.682 1.855 0 1.338-.012 2.418-.012 2.747 0 .268.18.58.688.481A10.004 10.004 0 0022 12c0-5.523-4.477-10-10-10z"/></svg>
    )},
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.983 3.5C4.983 4.881 3.88 6 2.5 6S0 4.881 0 3.5 1.103 1 2.5 1s2.483 1.119 2.483 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.067c.668-1.266 2.3-2.6 4.733-2.6 5.067 0 6 3.333 6 7.667V24h-5v-6.4c0-1.533-.033-3.5-2.133-3.5-2.133 0-2.467 1.667-2.467 3.4V24h-5V8z"/></svg>
    )},
    { label: 'Contact', href: null as any, icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12H8m8 4H8m12 0a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h14z"/></svg>
    )}
  ];
  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm"
    >
      <div className="w-full px-4 lg:px-12 pt-14 pb-10">
        {/* Top Section: Brand, Contact, Newsletter */}
        <div className="flex flex-col xl:flex-row gap-10 xl:gap-16 mb-14">
          <div className="xl:w-[40%] space-y-6">
            <div
              className="inline-flex items-center space-x-3 cursor-pointer"
              onClick={() => handleNavigate('home')}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 ring-1 ring-slate-800">
                <img src={logoUrl} alt="Autopilot SEO" className="h-7 w-auto object-contain" />
              </span>
              <div className="flex flex-col">
                <span className="text-base font-semibold text-slate-100 tracking-tight">Autopilot SEO</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-slate-500">Programmatic SEO Suite</span>
              </div>
            </div>

            <p className="text-slate-500 leading-relaxed max-w-md">
              Your AI-powered Programmatic SEO Suite. Launch thousands of high-intent pages, ship faster with AI,
              and keep full control over quality.
            </p>
          </div>

          <div className="xl:flex-1 max-w-lg">
            <h4 className="font-semibold text-slate-100 mb-2 text-sm uppercase tracking-[0.18em]">
              Stay ahead of every SEO shift
            </h4>
            <p className="text-slate-500 mb-4 text-sm">
              Get the latest SEO experiments, product updates, and playbooks a few times a month. No spam.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const input = form.querySelector('input[type=email]') as HTMLInputElement | null;
                const email = input?.value || '';
                const name = '';
                const res = await fetch('/api/newsletter/subscribe', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ email, name }),
                });
                await fetch('/api/metrics', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ type: 'newsletter_subscribe', ok: res.ok }),
                });
                if (res.ok) {
                  alert('Check your inbox to confirm subscription');
                } else {
                  alert('Subscription failed');
                }
              }}
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  aria-label="Email address"
                  placeholder="Enter your email"
                  className="w-full bg-slate-900 border border-slate-800/80 rounded-full px-4 py-3 text-slate-50 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="h-px w-full bg-slate-900/80 mb-10" />

        {/* Middle Section: Links Grid */}
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12"
        >
          <div className="flex flex-col">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2 text-white">
              <span>Product</span>
            </h4>
            <ul role="list" className="space-y-3">
              {MEGA_FOOTER_LINKS.product.map((link, i) => (
                <li key={i}><button onClick={() => handleNavigate(link.slug as View)} className="hover:text-purple-400 transition text-left text-sm text-slate-400">{link.label}</button></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2 text-white">
              <span>Company</span>
            </h4>
            <ul role="list" className="space-y-3">
              {MEGA_FOOTER_LINKS.company.map((link, i) => (
                <li key={i}><button onClick={() => handleNavigate(link.slug as View)} className="hover:text-purple-400 transition text-left text-sm text-slate-400">{link.label}</button></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2 text-white">
              <span>Resources</span>
            </h4>
            <ul role="list" className="space-y-3">
              {MEGA_FOOTER_LINKS.resources.map((link, i) => (
                <li key={i}><button onClick={() => handleNavigate(link.slug as View)} className="hover:text-purple-400 transition text-left text-sm text-slate-400">{link.label}</button></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2 text-white">
              <span>Alternative</span>
            </h4>
            <ul role="list" className="space-y-3">
              {MEGA_FOOTER_LINKS.services.map((link, i) => (
                <li key={i}><button onClick={() => handleNavigate(link.slug as View)} className="hover:text-purple-400 transition text-left text-sm text-slate-400">{link.label}</button></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2 text-white">
              <span>Support</span>
            </h4>
            <ul role="list" className="space-y-3">
              {MEGA_FOOTER_LINKS.support.map((link, i) => (
                <li key={i}><button onClick={() => handleNavigate(link.slug as View)} className="hover:text-purple-400 transition text-left text-sm text-slate-400">{link.label}</button></li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="h-px w-full bg-slate-900/80 mb-6" />

        {/* Bottom Section: Socials, Copyright, Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="text-slate-600 text-xs md:text-sm">
            © 2025 Autopilot SEO Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s, i) => (
              s.href ? (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors p-2 rounded-full bg-slate-900 hover:bg-purple-600"
                >
                  {s.icon}
                </a>
              ) : (
                <button
                  key={i}
                  onClick={() => handleNavigate('contact')}
                  className="text-slate-400 hover:text-white transition-colors p-2 rounded-full bg-slate-900 hover:bg-purple-600"
                >
                  {s.icon}
                </button>
              )
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-slate-500">
            <button
              onClick={() => handleNavigate('privacy')}
              className="hover:text-purple-400 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleNavigate('terms')}
              className="hover:text-purple-400 transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => handleNavigate('sitemap')}
              className="hover:text-purple-400 transition-colors"
            >
              sitemap
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteHeader;
