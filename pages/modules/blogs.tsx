import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '../../services/supabaseClient';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';
import './blogs.css';

const BlogsPage: React.FC<PageProps> = ({ navigateTo }) => {
  const blogsSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Autopilot SEO Blog',
    description: 'Up-to-date articles on programmatic SEO, AI content, and growth strategy from the Autopilot SEO team.',
  };

  return (
    <PageShell
      title="Insights & Updates from Autopilot SEO"
      subtitle="Latest insights from our team."
      seoTitle="Autopilot SEO Blog | Latest AI & SEO Trends, Tips, and Guides"
      seoDescription="Explore the Autopilot SEO blog for up-to-date SEO trends, AI-powered strategies, and step-by-step guides. Learn how SEO works, how Autopilot SEO automates it, and how to grow your website traffic."
      schema={blogsSchema}
    >
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <BlogGrid navigateTo={navigateTo} />
        </div>
      </div>
    </PageShell>
  );
};

const BlogGrid: React.FC<{ navigateTo: (to: string) => void }> = ({ navigateTo }) => {
  const [posts, setPosts] = useState<Array<{ title?: string; t?: string; slug?: string; to?: string; excerpt?: string; image?: string; img?: string }>>([
    {
      t: 'Programmatic SEO vs Manual SEO',
      to: 'blogs/programmatic-seo-vs-manual-seo',
      img: 'https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      t: 'Scale Content Marketing With AI',
      to: 'blogs/how-to-scale-content-marketing-with-ai',
      img: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      t: 'Local SEO Ranking Factors',
      to: 'blogs/local-seo-ranking-factors-guide',
      img: 'https://images.pexels.com/photos/6476580/pexels-photo-6476580.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
  ]);
  const [visible, setVisible] = useState(6);
  const sentinel = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadFromSupabase = async () => {
      try {
        if (!supabase) return;
        const { data, error } = await supabase.from('blogs').select('title, slug, excerpt, image').limit(50);
        if (error) return;
        if (data && data.length) {
          setPosts(prev => [...prev, ...data.map((d: any) => ({ title: d.title, slug: d.slug, excerpt: d.excerpt, image: d.image }))]);
        }
      } catch {}
    };
    loadFromSupabase();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) setVisible(v => v + 6);
    }, { rootMargin: '200px' });
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, []);

  const blogPosts = posts.filter(b => {
    const title = (b.title || b.t || '').toLowerCase();
    const slug = (b.slug || b.to || '').toLowerCase();
    const isCaseStudyTitle = title.includes('case study');
    const isCaseStudySlug = slug.includes('case-study') || slug.includes('case-studies');
    return !(isCaseStudyTitle || isCaseStudySlug);
  });

  return (
    <>
      <div className="space-y-8 flex flex-wrap gap-10 items-center justify-center">
        {blogPosts.slice(0, visible).map((b, i) => (
          <article
            key={i}
            className="group w-[450px] bg-white rounded-[2rem] border border-slate-200 shadow-[0_18px_40px_rgba(15,23,42,0.12)] overflow-hidden px-5 py-6 md:px-8 md:py-8"
          >
            <div className="grid gap-2 md:gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-500 text-white text-xs font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  Latest article
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                    {(b.title || b.t) as string}
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-slate-600 max-w-xl">
                    {b.excerpt || 'Actionable lessons on strategy, intent, automation, and measurement.'}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo((b.slug || b.to) as string)}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 shadow-sm hover:bg-slate-800"
                  >
                    Read article
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="relative flex justify-center md:justify-end">
                <div className=" relative
    w-52 h-52
    overflow-hidden
    bg-slate-200
    shadow-[0_16px_40px_rgba(15,23,42,0.25)]
    rounded-[55%_45%_60%_40%/55%_60%_40%_45%]
    animate-[blob_8s_ease-in-out_infinite]">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={(b.image || b.img) as string}
                    alt={(b.title || b.t) as string}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div ref={sentinel} className="w-full h-8"></div>
    </>
  );
}
;

const module: PageModule = {
  id: 'blogs',
  route: 'blogs',
  title: 'Blogs',
  render: (props) => <BlogsPage {...props} />,
};

export default module;
