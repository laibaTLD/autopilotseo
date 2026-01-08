
import React, { useState, useEffect } from 'react';
import { MarketAnalysisResult, PagePlan, ContentCluster } from '../types';

interface Props {
  analysis: MarketAnalysisResult;
  onGenerate: (selectedPages: PagePlan[]) => void;
}

const CLUSTER_LABELS: Record<string, string> = {
  alternative: 'Comparison & Alternatives',
  bestof: 'Rankings & "Best Of" Guides',
  solution: 'Solutions & Use Cases',
  faq: 'Knowledge Base & FAQs',
  testimonials: 'Social Proof & Reviews',
  legal: 'Legal & Company'
};

const CLUSTER_COLORS: Record<string, string> = {
  alternative: 'text-orange-600 bg-orange-50 border-orange-200',
  bestof: 'text-purple-600 bg-purple-50 border-purple-200',
  solution: 'text-blue-600 bg-blue-50 border-blue-200',
  faq: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  testimonials: 'text-pink-600 bg-pink-50 border-pink-200',
  legal: 'text-slate-600 bg-slate-50 border-slate-200'
};

const AnalysisView: React.FC<Props> = ({ analysis, onGenerate }) => {
  const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(new Set());
  const [topKeywords, setTopKeywords] = useState<string[]>([]);

  // Initialize selection with all pages by default
  useEffect(() => {
    if (analysis?.recommendedSitemap) {
      const allSlugs = new Set(analysis.recommendedSitemap.map(p => p.slug));
      setSelectedSlugs(allSlugs);
      
      // Extract unique keywords for recommendations
      const kwSet = new Set<string>();
      analysis.recommendedSitemap.forEach(p => {
        p.seoKeywords.slice(0, 3).forEach(k => kwSet.add(k));
      });
      setTopKeywords(Array.from(kwSet).slice(0, 12));
    }
  }, [analysis]);

  const togglePage = (slug: string) => {
    const newSet = new Set(selectedSlugs);
    if (newSet.has(slug)) {
      newSet.delete(slug);
    } else {
      newSet.add(slug);
    }
    setSelectedSlugs(newSet);
  };
  
  const toggleCluster = (cluster: string) => {
    const clusterPages = analysis.recommendedSitemap.filter(p => p.cluster === cluster);
    const allSelected = clusterPages.every(p => selectedSlugs.has(p.slug));
    
    const newSet = new Set(selectedSlugs);
    clusterPages.forEach(p => {
      if (allSelected) {
        newSet.delete(p.slug);
      } else {
        newSet.add(p.slug);
      }
    });
    setSelectedSlugs(newSet);
  };

  const handleGenerateClick = () => {
    const selectedPages = analysis.recommendedSitemap.filter(p => selectedSlugs.has(p.slug));
    onGenerate(selectedPages);
  };

  // Group pages by cluster
  const pagesByCluster = analysis.recommendedSitemap.reduce((acc, page) => {
    const cluster = page.cluster || 'solution'; // Default if missing
    if (!acc[cluster]) acc[cluster] = [];
    acc[cluster].push(page);
    return acc;
  }, {} as Record<ContentCluster, PagePlan[]>);

  // Ensure specific order
  const clusterOrder: ContentCluster[] = ['solution', 'alternative', 'bestof', 'faq', 'testimonials'];

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Header Summary */}
      <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Market Intelligence Summary</h3>
        <p className="text-slate-600 leading-relaxed">{analysis.marketSummary}</p>
      </div>

      {/* Strategic Recommendations Section */}
      <div className="bg-linear-to-r from-slate-900 to-slate-800 p-6 rounded-2xl shadow-lg text-white">
         <div className="flex items-center mb-4">
            <div className="bg-green-500 p-2 rounded-lg mr-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </div>
            <h3 className="text-xl font-bold">SEO Strategic Recommendations</h3>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
               <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Target Keyword Opportunities</h4>
               <div className="flex flex-wrap gap-2">
                  {topKeywords.map((kw, idx) => (
                     <span key={idx} className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-colors border border-white/5">
                        {kw}
                     </span>
                  ))}
               </div>
            </div>
            <div>
               <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Content Strategy Focus</h4>
               <p className="text-slate-300 text-sm leading-relaxed">
                  Based on competitor gaps, your site should focus heavily on <strong className="text-white">{pagesByCluster['solution']?.length || 0} Solution pages</strong> to address specific customer pain points, and <strong className="text-white">{pagesByCluster['faq']?.length || 0} FAQ pages</strong> to capture long-tail voice search traffic.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Competitors Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
               <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
               Competitor Landscape
            </h3>
            <div className="space-y-3">
              {analysis.competitors.map((comp, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 transition">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-slate-800">{comp.name}</h4>
                    {comp.type && (
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        comp.type === 'leader' ? 'bg-purple-100 text-purple-700' : 
                        comp.type === 'challenger' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {comp.type}
                      </span>
                    )}
                  </div>
                  {comp.weaknesses && comp.weaknesses.length > 0 && (
                    <div className="text-xs text-slate-500 mt-2">
                      <span className="text-red-500 font-medium">Gap:</span> {comp.weaknesses[0]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Strategic Direction</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{analysis.strategy}</p>
          </div>
        </div>

        {/* Sitemap Strategy Column */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-md h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center">
                <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                Sitemap Blueprint
              </h3>
              <div className="text-sm text-slate-500">
                {selectedSlugs.size} pages selected
              </div>
            </div>

            <div className="space-y-6">
              {clusterOrder.map(clusterKey => {
                const pages = pagesByCluster[clusterKey];
                if (!pages || pages.length === 0) return null;

                // Sort: Hub first, then sub pages
                const sortedPages = [...pages].sort((a, b) => (a.type === 'hub' ? -1 : 1));
                const isClusterSelected = sortedPages.every(p => selectedSlugs.has(p.slug));
                const style = CLUSTER_COLORS[clusterKey] || CLUSTER_COLORS.solution;

                return (
                  <div key={clusterKey} className={`rounded-xl border border-slate-200 overflow-hidden`}>
                    <div className={`px-4 py-3 flex justify-between items-center bg-slate-50 border-b border-slate-100`}>
                      <div className="flex items-center gap-2">
                        <h4 className={`font-bold uppercase text-xs tracking-wider ${style.split(' ')[0]}`}>
                          {CLUSTER_LABELS[clusterKey] || clusterKey}
                        </h4>
                        <span className="bg-white px-2 py-0.5 rounded-full text-[10px] font-medium text-slate-500 border border-slate-100">
                          {sortedPages.length} pages
                        </span>
                      </div>
                      <button 
                        onClick={() => toggleCluster(clusterKey)}
                        className="text-xs text-blue-600 hover:underline font-medium"
                      >
                        {isClusterSelected ? 'Unselect All' : 'Select All'}
                      </button>
                    </div>
                    
                    <div className="divide-y divide-slate-100">
                      {sortedPages.map((page) => {
                        const isSelected = selectedSlugs.has(page.slug);
                        return (
                          <div 
                            key={page.slug}
                            onClick={() => togglePage(page.slug)}
                            className={`
                              group flex items-center p-4 cursor-pointer transition-colors
                              ${isSelected ? 'bg-white' : 'bg-slate-50/50 opacity-60'}
                              ${page.type === 'hub' ? 'bg-blue-50/30' : ''}
                            `}
                          >
                            <div className={`
                              w-5 h-5 rounded border flex items-center justify-center mr-4 transition-all shrink-0
                              ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300 group-hover:border-blue-400'}
                            `}>
                              {isSelected && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                {page.type === 'hub' && (
                                  <span className="bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">HUB</span>
                                )}
                                <span className={`font-medium truncate ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>
                                  {page.title}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 truncate flex items-center gap-2">
                                <span className="font-mono text-slate-400">/{page.slug}</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                <span className="truncate">{page.purpose}</span>
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 left-0 right-0 flex justify-center z-20 pointer-events-none">
        <button
          onClick={handleGenerateClick}
          disabled={selectedSlugs.size === 0}
          className="pointer-events-auto group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-full shadow-xl hover:bg-blue-700 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
        >
           Build {selectedSlugs.size} Pages
           <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </button>
      </div>
    </div>
  );
};

export default AnalysisView;
