import React from 'react';
import PageShell from '../../pages/common/PageShell';

type Props = {
  title: string;
  categoryTitle: string;
  onGetStarted: () => void;
};

const CategoryDetail: React.FC<Props> = ({ title, categoryTitle, onGetStarted }) => {
  const brand = 'Autopilot SEO';
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(title + ' minimal modern abstract business tech illustration')}?width=1200&height=630&nologo=true`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    about: categoryTitle,
    image: imageUrl,
    author: { '@type': 'Organization', name: brand },
    publisher: { '@type': 'Organization', name: brand },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': typeof window !== 'undefined' ? window.location.href : ''
    }
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: typeof window !== 'undefined' ? window.location.origin : '' },
      { '@type': 'ListItem', position: 2, name: categoryTitle },
      { '@type': 'ListItem', position: 3, name: title }
    ]
  };

  // Generate pseudo-content based on title for better SEO/User experience
  const generateContent = () => {
    return (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
          <p className="text-slate-600 leading-relaxed">
            In the rapidly evolving landscape of {categoryTitle}, understanding <strong>{title}</strong> is crucial for staying ahead. 
            Whether you are a startup or an enterprise, mastering this concept can significantly impact your organic growth and visibility.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Takeaways</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            <li>Comprehensive analysis of {title}.</li>
            <li>Best practices for implementing {categoryTitle} strategies.</li>
            <li>Common pitfalls to avoid when optimizing for search.</li>
            <li>Future trends impacting {title} in 2025 and beyond.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Deep Dive: {title}</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            This topic represents a fundamental pillar of modern SEO. By focusing on {title}, businesses can unlock new avenues for traffic acquisition. 
            It's not just about keywords; it's about user intent, technical excellence, and delivering value.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Data shows that sites prioritizing {title} see a marked improvement in their SERP rankings. 
            Integrating this with a broader {categoryTitle} strategy ensures sustainability and long-term success.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Why It Matters</h2>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
             <p className="italic text-slate-700">"Success in SEO isn't about tricking Google. It’s about partnering with Google to provide the best search results for Google’s users."</p>
          </div>
        </section>
      </div>
    );
  };

  return (
    <PageShell title={title} subtitle={categoryTitle}>
      <div className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <section className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                </div>
                <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">
                  {categoryTitle} • Updated {new Date().toLocaleDateString()}
                </div>
              </div>
              
              <article className="prose prose-lg prose-slate max-w-none">
                {generateContent()}
              </article>
            </div>
            
            <div className="lg:col-span-1 space-y-8">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                <img 
                  src={imageUrl} 
                  alt={title} 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                  loading="lazy"
                />
              </div>
              
              <div className="p-6 border border-slate-200 rounded-2xl bg-slate-50">
                <h4 className="font-bold text-slate-900 mb-4">Table of Contents</h4>
                <ul className="space-y-3 text-sm text-slate-600">
                   <li className="flex items-center gap-2 cursor-pointer hover:text-purple-600"><span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Introduction</li>
                   <li className="flex items-center gap-2 cursor-pointer hover:text-purple-600"><span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Key Takeaways</li>
                   <li className="flex items-center gap-2 cursor-pointer hover:text-purple-600"><span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Deep Dive</li>
                   <li className="flex items-center gap-2 cursor-pointer hover:text-purple-600"><span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Why It Matters</li>
                </ul>
              </div>
            </div>
          </section>

          <div className="mt-16 p-12 bg-linear-to-br from-slate-900 to-slate-800 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <h3 className="text-3xl font-bold text-white mb-4 relative z-10">Ready to dominate {categoryTitle}?</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto relative z-10 text-lg">
              Autopilot SEO can generate pages like this for your business in seconds. 
              Capture high-intent traffic and scale your organic presence.
            </p>
            <button onClick={onGetStarted} className="bg-brand-gradient text-white px-10 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all relative z-10">
              Start Free Analysis
            </button>
          </div>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
        </div>
      </div>
    </PageShell>
  );
};

export default CategoryDetail;
