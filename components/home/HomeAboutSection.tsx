import React from 'react';

type HomeAboutSectionProps = {
  navigateTo: (view: string) => void;
};

const HomeAboutSection: React.FC<HomeAboutSectionProps> = ({ navigateTo }) => (
  <section className="relative overflow-hidden bg-linear-to-r from-purple-900 via-pink-900 to-orange-900 py-24 text-white" aria-labelledby="about-us-heading">
    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.3),transparent_60%)]" />
    <div className="relative max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 id="about-us-heading" className="text-sm font-semibold tracking-[0.2em] uppercase mb-3 text-white/80">About Us</h2>
        <h3 className="text-3xl md:text-4xl font-bold mb-4">About Autopilot SEO</h3>
        <p className="text-base md:text-lg text-white/90 mb-6">
          We are a team of passionate SEO and AI experts dedicated to helping businesses scale their organic traffic effortlessly.
        </p>
        <p className="text-sm md:text-base text-white/90 mb-2">
          <span className="font-semibold">Our Mission:</span> To empower businesses with cutting-edge AI technology to generate high-quality, SEO-optimized content at an unprecedented scale, transforming how they capture and convert organic traffic.
        </p>
        <p className="text-sm md:text-base text-white/90">
          <span className="font-semibold">Our Vision:</span> To be the leading platform for programmatic SEO, recognized for innovation, effectiveness, and a commitment to helping our clients achieve sustainable growth.
        </p>
        <button
          onClick={() => navigateTo('about-us')}
          className="mt-8 inline-flex items-center px-8 py-3 text-sm md:text-base font-semibold rounded-full bg-white text-purple-700 hover:bg-slate-100 shadow-lg hover:shadow-xl transition-colors"
        >
          Learn More
        </button>
      </div>
      <div className="flex justify-center md:justify-end">
        <div className="relative h-64 w-64 md:h-72 md:w-72 rounded-full bg-white/5 border border-white/20 shadow-2xl flex items-center justify-center motion-safe:animate-[spin_40s_linear_infinite]">
          <div className="absolute inset-4 rounded-full bg-slate-950/80" />
          <div className="absolute inset-10 rounded-full bg-linear-to-tr from-purple-600 via-pink-500 to-orange-400 opacity-90" />

          <div className="relative h-28 w-28 rounded-full border-4 border-slate-950 overflow-hidden">
            <img
              src="https://image.pollinations.ai/prompt/professional%20young%20seo%20expert%20in%20modern%20office%2C%20vibrant%20lighting?width=800&height=800&nologo=true"
              alt="Autopilot SEO team member"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute -left-2 top-10 h-20 w-20 rounded-[36px] overflow-hidden border-4 border-purple-500/70 bg-slate-900/80">
            <img
              src="https://image.pollinations.ai/prompt/team%20collaboration%20seo%20analytics%20screens%20purple%20and%20orange%20lighting?width=800&height=800&nologo=true"
              alt="Team collaboration"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute -right-2 top-6 h-20 w-20 rounded-[36px] overflow-hidden border-4 border-pink-500/70 bg-slate-900/80">
            <img
              src="https://image.pollinations.ai/prompt/happy%20clients%20looking%20at%20seo%20analytics%20dashboard%20on%20laptop%2C%20purple%20and%20orange%20theme?width=800&height=800&nologo=true"
              alt="Happy clients"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute left-8 bottom-2 h-20 w-20 rounded-[36px] overflow-hidden border-4 border-orange-400/80 bg-slate-900/80">
            <img
              src="https://image.pollinations.ai/prompt/seo%20analytics%20dashboard%20on%20laptop%20with%20glowing%20charts%2C%20purple%20and%20orange%20gradients?width=800&height=800&nologo=true"
              alt="Analytics dashboard"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute right-8 bottom-0 h-16 w-16 rounded-[32px] bg-white/10 border border-white/20" />
          <div className="absolute -top-3 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-white/10 border border-purple-300/60" />
        </div>
      </div>
    </div>

    {/* Curved bottom edge under About Us */}
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 translate-y-1 bg-white rounded-t-[50%]" />
  </section>
);

export default HomeAboutSection;
