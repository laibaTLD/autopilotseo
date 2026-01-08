/**
 * Page: Reviews
 * Purpose: Display success stories
 * Props: PageProps
 * Dependencies: PageShell
 */
import React, { useMemo, useState } from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ReviewsPage: React.FC<PageProps> = () => {
  const initialReviews = [
    { name:'Alex P.', company:'TechFlow', rating:5, text:'We shipped 200 comparison pages in a week. Traffic doubled.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20startup%20founder%20professional%20headshot?width=300&height=300&nologo=true', category:'SaaS', date:'2025-10-20' },
    { name:'Sarah J.', company:'SaaScale', rating:5, text:'Finally, programmatic pages I am proud to publish. Quality is unmatched.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20marketing%20leader%20professional%20headshot?width=300&height=300&nologo=true', category:'SaaS', date:'2025-09-02' },
    { name:'Mike T.', company:'AgencyX', rating:4, text:'Saved us hundreds of engineering hours. Schema + links alone worth the price.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20agency%20director%20professional%20headshot?width=300&height=300&nologo=true', category:'Agency', date:'2025-08-15' },
    { name:'Priya K.', company:'LocalCare', rating:5, text:'Local SEO pages ranked fast and brought real calls.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20doctor%20clinic%20manager%20professional%20headshot?width=300&height=300&nologo=true', category:'Local', date:'2025-07-28' },
    { name:'Diego M.', company:'ShopRocket', rating:4, text:'Clear product comparison content increased add‑to‑cart by 22%.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20ecommerce%20manager%20professional%20headshot?width=300&height=300&nologo=true', category:'E‑commerce', date:'2025-06-11' },
    { name:'Hannah W.', company:'ContentLift', rating:3, text:'Good results after some tuning. Love the templates.', photo:'https://image.pollinations.ai/prompt/portrait%20photo%20content%20marketer%20professional%20headshot?width=300&height=300&nologo=true', category:'SaaS', date:'2025-05-03' }
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [sortBy, setSortBy] = useState<'date_desc'|'date_asc'|'rating_desc'|'rating_asc'>('date_desc');
  const [category, setCategory] = useState<string>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', company:'', category:'SaaS', rating:5, text:'', photo:'' });
  const [errors, setErrors] = useState<Record<string,string>>({});

  const categories = useMemo(() => ['All','SaaS','E‑commerce','Agency','Local'], []);

  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    return Math.round((reviews.reduce((s,r)=>s+r.rating,0)/reviews.length)*10)/10;
  }, [reviews]);

  const filtered = useMemo(() => {
    let list = reviews.filter(r => (category==='All' || r.category===category) && r.rating >= minRating);
    if (sortBy === 'date_desc') list = list.sort((a,b)=> new Date(b.date).getTime() - new Date(a.date).getTime());
    if (sortBy === 'date_asc') list = list.sort((a,b)=> new Date(a.date).getTime() - new Date(b.date).getTime());
    if (sortBy === 'rating_desc') list = list.sort((a,b)=> b.rating - a.rating);
    if (sortBy === 'rating_asc') list = list.sort((a,b)=> a.rating - b.rating);
    return list;
  }, [reviews, sortBy, category, minRating]);

  const reviewsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Success Stories',
    description: 'Customer testimonials and case studies for Autopilot SEO.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: reviews.slice(0, 3).map((r, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Review',
          author: { '@type': 'Person', name: r.name },
          reviewBody: r.text,
          reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
          itemReviewed: { '@type': 'Organization', name: r.company }
        }
      }))
    }
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string,string> = {};
    if (!form.name.trim()) nextErrors.name = 'Required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = 'Invalid email';
    if (!form.text.trim()) nextErrors.text = 'Required';
    if (form.rating < 1 || form.rating > 5) nextErrors.rating = 'Select 1‑5';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const item = { name:form.name, company:form.company || 'Independent', rating:form.rating, text:form.text, photo:form.photo || 'https://image.pollinations.ai/prompt/portrait%20photo%20customer%20professional%20headshot?width=300&height=300&nologo=true', category:form.category, date: new Date().toISOString().slice(0,10) };
    setReviews([item, ...reviews]);
    setForm({ name:'', email:'', company:'', category:'SaaS', rating:5, text:'', photo:'' });
    setFormOpen(false);
  };

  return (
    <PageShell title="Success Stories" subtitle="Join 10,000+ business owners who modernized their strategy." seoTitle="Autopilot SEO Reviews | What Our Satisfied Clients Say" seoDescription="Read real reviews from our beloved and satisfied Autopilot SEO clients. See how businesses use our AI-powered SEO automation to grow traffic, improve rankings, and scale their online presence." schema={reviewsSchema}>
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <div className="flex text-yellow-400 text-lg mr-2">{[1,2,3,4,5].map(i => <span key={i}>{i <= Math.round(avgRating) ? '★' : '☆'}</span>)}</div>
                <div className="font-bold text-slate-900">{avgRating} / 5</div>
                <div className="text-xs text-slate-500 ml-2">{reviews.length} reviews</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select value={sortBy} onChange={e=>setSortBy(e.target.value as any)} className="border border-slate-300 rounded-full px-4 py-2 text-sm">
                <option value="date_desc">Newest</option>
                <option value="date_asc">Oldest</option>
                <option value="rating_desc">Rating: High to Low</option>
                <option value="rating_asc">Rating: Low to High</option>
              </select>
              <select value={category} onChange={e=>setCategory(e.target.value)} className="border border-slate-300 rounded-full px-4 py-2 text-sm">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={minRating} onChange={e=>setMinRating(Number(e.target.value))} className="border border-slate-300 rounded-full px-4 py-2 text-sm">
                <option value={0}>All ratings</option>
                <option value={3}>3+ stars</option>
                <option value={4}>4+ stars</option>
                <option value={5}>5 stars</option>
              </select>
              <button onClick={()=>setFormOpen(true)} className="bg-brand-gradient text-white rounded-full px-5 py-2 text-sm font-bold">Write a Review</button>
            </div>
          </div>

          {formOpen && (
            <div className="mb-10 bg-white border border-slate-200 rounded-2xl p-6">
              <div className="font-bold text-slate-900 mb-4">Share your experience</div>
              <form onSubmit={submitForm} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" className="w-full border border-slate-300 rounded-xl px-4 py-3" />
                  {errors.name && <div className="text-red-600 text-xs mt-1">{errors.name}</div>}
                </div>
                <div>
                  <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full border border-slate-300 rounded-xl px-4 py-3" />
                  {errors.email && <div className="text-red-600 text-xs mt-1">{errors.email}</div>}
                </div>
                <div>
                  <input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Company" className="w-full border border-slate-300 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-3">
                    {categories.filter(c=>c!=='All').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <select value={form.rating} onChange={e=>setForm({...form,rating:Number(e.target.value)})} className="w-full border border-slate-300 rounded-xl px-4 py-3">
                    {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} star{r>1?'s':''}</option>)}
                  </select>
                  {errors.rating && <div className="text-red-600 text-xs mt-1">{errors.rating}</div>}
                </div>
                <div>
                  <input value={form.photo} onChange={e=>setForm({...form,photo:e.target.value})} placeholder="Photo URL (optional)" className="w-full border border-slate-300 rounded-xl px-4 py-3" />
                </div>
                <div className="md:col-span-2">
                  <textarea value={form.text} onChange={e=>setForm({...form,text:e.target.value})} placeholder="Your review" rows={4} className="w-full border border-slate-300 rounded-xl px-4 py-3" />
                  {errors.text && <div className="text-red-600 text-xs mt-1">{errors.text}</div>}
                </div>
                <div className="md:col-span-2 flex items-center gap-3">
                  <button type="submit" className="bg-brand-gradient text-white rounded-full px-6 py-3 font-bold">Submit Review</button>
                  <button type="button" onClick={()=>setFormOpen(false)} className="border border-slate-300 text-slate-700 rounded-full px-6 py-3 font-bold">Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* Metrics Visualization Section */}
          <div className="mb-20">
             <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Real Results, Real Growth</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { label: 'Average Traffic Increase', value: '+240%', desc: 'Within first 3 months' },
                 { label: 'Cost Reduction', value: '90%', desc: 'Compared to manual writing' },
                 { label: 'Time Saved', value: '40hrs', desc: 'Per week on average' }
               ].map((stat, i) => (
                 <div key={i} className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100">
                   <div className="text-4xl font-black text-purple-600 mb-2">{stat.value}</div>
                   <div className="text-lg font-bold text-slate-900 mb-1">{stat.label}</div>
                   <div className="text-slate-500 text-sm">{stat.desc}</div>
                 </div>
               ))}
             </div>
          </div>

          {/* Customer Logos */}
          <div className="mb-20 text-center">
             <p className="text-slate-500 font-semibold uppercase tracking-wider text-xs mb-8">Trusted by innovative teams at</p>
             <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale">
               {['TechFlow', 'SaaScale', 'AgencyX', 'LocalCare', 'ShopRocket'].map(logo => (
                 <div key={logo} className="text-xl font-bold text-slate-400 flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-300 rounded-full"></div>
                    {logo}
                 </div>
               ))}
             </div>
          </div>

          {/* Video Testimonials */}
          <div className="mb-20">
             <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Hear from our Users</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { name: "Alex P.", title: "Founder, TechFlow", img: "https://image.pollinations.ai/prompt/video%20thumbnail%20testimonial%20man%20office?width=800&height=450&nologo=true" },
                 { name: "Sarah J.", title: "Head of SEO, SaaScale", img: "https://image.pollinations.ai/prompt/video%20thumbnail%20testimonial%20woman%20startup?width=800&height=450&nologo=true" }
               ].map((video, i) => (
                 <div key={i} className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg">
                  <img src={video.img} alt={`Testimonial from ${video.name}`} loading="lazy" decoding="async" className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                     <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 group-hover:scale-110 transition-transform">
                       <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                     </div>
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 to-transparent">
                     <div className="font-bold text-white text-lg">{video.name}</div>
                     <div className="text-slate-300 text-sm">{video.title}</div>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {filtered.map((r,i)=> (
              <blockquote key={i} className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <div className="flex gap-1 text-yellow-400 mb-4">{[1,2,3,4,5].map(s=> <span key={s}>{s<=r.rating?'★':'☆'}</span>)}</div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">“{r.text}”</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img src={r.photo} alt={r.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.company} • {r.category}</div>
                    <div className="text-xs text-slate-400">{new Date(r.date).toLocaleDateString()}</div>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[{t:'E‑commerce Traffic Boost',d:'150% organic traffic lift using programmatic landing pages.',img:'https://image.pollinations.ai/prompt/photorealistic%20ecommerce%20analytics%20dashboard%20traffic%20growth?width=1200&height=800&nologo=true'},{t:'SaaS Lead Generation',d:'500+ qualified leads monthly from targeted content automation.',img:'https://image.pollinations.ai/prompt/photorealistic%20saas%20lead%20generation%20dashboard?width=1200&height=800&nologo=true'}].map((c,i)=> (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <img src={c.img} alt={c.t} loading="lazy" decoding="async" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="font-bold text-slate-900 mb-2">{c.t}</div>
                  <div className="text-slate-600 text-sm">{c.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: 'reviews',
  route: 'reviews',
  title: 'Success Stories',
  render: (props) => <ReviewsPage {...props} />,
};

export default module;
