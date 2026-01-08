

import React, { useState, useEffect, useRef } from 'react';
import { GeneratedPage, PagePlan } from '../types';
import { generateImageSuggestions, enhanceSectionContent } from '../services/geminiService';

interface Props {
  pages: GeneratedPage[];
  sitemap: PagePlan[];
  activeSlug: string | null;
  onSetActiveSlug: (slug: string) => void;
  onGeneratePage: (slug: string) => void;
  onRefinePage: (slug: string, instruction: string) => void;
  onUpdatePageHtml: (slug: string, html: string) => void;
  onRestructurePage: (slug: string, layout: string) => void;
  onAutoLink: () => Promise<void>;
  onOptimizeSeo: (slug: string, auditFindings: string[]) => void;
  projectId?: string; // for building secure preview links
}

type Viewport = 'mobile' | 'tablet' | 'desktop';

interface SeoCheckItem {
  label: string;
  passed: boolean;
  feedback: string;
  critical: boolean;
}

interface SeoScore {
  score: number;
  checklist: SeoCheckItem[];
}

interface HistoryItem {
    id: string;
    content: string; // src for images, innerHTML for text
    label: string;
    timestamp: number;
}

interface EditorState {
  isOpen: boolean;
  type: 'image' | 'text' | null;
  elementId?: string; 
  originalContent: string; // To revert if cancelled
  currentContent: string; // Currently active in preview
  context?: string; 
  suggestions?: string[];
  history: HistoryItem[];
}

const WebsitePreview: React.FC<Props> = ({ 
  pages, 
  sitemap, 
  activeSlug, 
  onSetActiveSlug, 
  onGeneratePage,
  onRefinePage,
  onUpdatePageHtml,
  onRestructurePage,
  onAutoLink,
  onOptimizeSeo,
  projectId
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  
  const [editorState, setEditorState] = useState<EditorState>({ 
      isOpen: false, 
      type: null, 
      originalContent: '',
      currentContent: '',
      history: []
  });
  
  const [imagePrompt, setImagePrompt] = useState('');
  const [textPrompt, setTextPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [showLinkSuccess, setShowLinkSuccess] = useState(false);
  const [seoData, setSeoData] = useState<SeoScore | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isLinking, setIsLinking] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  const activePage = pages.find(p => p.slug === activeSlug);
  const BLOCKED_SLUGS = ['autopilotseo-io-vs-autopilot-seo-ai'];

  const visibleSitemap = sitemap.filter(p => !BLOCKED_SLUGS.includes(p.slug));
  const activePlan = visibleSitemap.find(p => p.slug === activeSlug);
  const activeIndex = visibleSitemap.findIndex(p => p.slug === activeSlug);

  // --- EDITOR LOGIC ---

  // Listen for messages from the iframe script
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      if (event.data.type === 'element_clicked' && isEditMode) {
        const { tag, content, context, uniqueId } = event.data;
        
        let suggestions: string[] = [];
        let initialPrompt = '';
        
        if (tag === 'IMG') {
          initialPrompt = decodeURIComponent(content.split('prompt/')[1] || '');
          // Optional: Fetch suggestions in background
          generateImageSuggestions(context || "website section", content).then(s => {
             setEditorState(prev => ({...prev, suggestions: s}));
          }).catch(e => console.error(e));
        }

        const initialHistoryItem: HistoryItem = {
            id: 'original',
            content: content,
            label: 'Original Version',
            timestamp: Date.now()
        };

        setEditorState({
          isOpen: true,
          type: tag === 'IMG' ? 'image' : 'text',
          originalContent: content,
          currentContent: content,
          context,
          elementId: uniqueId,
          suggestions,
          history: [initialHistoryItem]
        });
        
        setImagePrompt(initialPrompt);
        setTextPrompt('');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isEditMode]);

  // Inject script into iframe when HTML changes or Mode changes
  useEffect(() => {
    if (!iframeRef.current || !activePage?.htmlContent) return;
    
    const iframe = iframeRef.current;
    
    const injectScripts = () => {
        const doc = iframe.contentDocument;
        if (!doc) return;

        if (isEditMode) {
            // Inject selection script
            const script = doc.createElement('script');
            script.textContent = `
            document.body.style.cursor = 'default';
            let hoveredElement = null;

            // Highlight hover effect
            document.addEventListener('mouseover', (e) => {
                if (hoveredElement) hoveredElement.style.outline = '';
                // Only highlight substantial elements
                if(['P','H1','H2','H3','H4','H5','H6','IMG','BUTTON','A','LI','SPAN','DIV'].includes(e.target.tagName)) {
                   e.target.style.outline = '2px dashed #9333ea'; // Purple dashed
                   e.target.style.cursor = 'pointer';
                   hoveredElement = e.target;
                }
            });

            document.addEventListener('mouseout', (e) => {
                if (e.target) e.target.style.outline = '';
            });

            // Handle Click
            document.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if(['HTML','BODY'].includes(e.target.tagName)) return;

                // Generate a unique ID if not present
                if (!e.target.id) {
                    e.target.id = 'magic-edit-' + Math.random().toString(36).substr(2, 9);
                }

                // Get Context
                let context = e.target.innerText;
                if (e.target.tagName === 'IMG') {
                    context = e.target.parentElement ? e.target.parentElement.innerText : '';
                }

                window.parent.postMessage({
                    type: 'element_clicked',
                    tag: e.target.tagName,
                    content: e.target.tagName === 'IMG' ? e.target.src : e.target.innerHTML,
                    uniqueId: e.target.id,
                    context: context
                }, '*');
            });

            // Listen for Preview Updates from Parent
            window.addEventListener('message', (event) => {
                if (event.data.type === 'preview_update') {
                    const el = document.getElementById(event.data.uniqueId);
                    if (el) {
                        if (event.data.tag === 'IMG') {
                             el.src = event.data.content;
                        } else {
                             el.innerHTML = event.data.content;
                        }
                        // Flash effect to show update
                        el.style.outline = '4px solid #22c55e'; // Green flash
                        setTimeout(() => { el.style.outline = '2px dashed #9333ea'; }, 500);
                    }
                }
            });
            `;
            doc.head.appendChild(script);

            // Add some base styles for editing
            const style = doc.createElement('style');
            style.textContent = `
                *[id^="magic-edit-"] { transition: outline 0.2s; }
            `;
            doc.head.appendChild(style);

        } 
    };

    if(iframe.contentDocument && iframe.contentDocument.readyState === 'complete') {
        injectScripts();
    } else {
        iframe.onload = injectScripts;
    }

  }, [activePage?.htmlContent, isEditMode]);

  // --- PREVIEW & SAVE LOGIC ---

  const sendPreviewToIframe = (newContent: string) => {
      if(!iframeRef.current || !editorState.elementId) return;
      
      iframeRef.current.contentWindow?.postMessage({
          type: 'preview_update',
          uniqueId: editorState.elementId,
          content: newContent,
          tag: editorState.type === 'image' ? 'IMG' : 'TEXT'
      }, '*');
  };

  const handlePreviewChange = (newContent: string, label: string) => {
      // 1. Update History
      const newItem: HistoryItem = {
          id: Math.random().toString(36).substr(2, 9),
          content: newContent,
          label: label,
          timestamp: Date.now()
      };

      setEditorState(prev => ({
          ...prev,
          currentContent: newContent,
          history: [newItem, ...prev.history] // Newest first
      }));

      // 2. Send visual update to Iframe
      sendPreviewToIframe(newContent);
  };

  const restoreHistoryItem = (item: HistoryItem) => {
      setEditorState(prev => ({
          ...prev,
          currentContent: item.content
      }));
      sendPreviewToIframe(item.content);
  };

  const handleEnhanceText = async (instruction: string) => {
    if (!editorState.currentContent) return;
    setIsProcessing(true);
    try {
      // Use current content as base for enhancement
      const enhanced = await enhanceSectionContent(editorState.currentContent, instruction);
      handlePreviewChange(enhanced, `Enhanced: ${instruction}`);
    } catch(e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGenerateImage = (prompt: string) => {
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
      handlePreviewChange(url, `Image: ${prompt.substring(0, 20)}...`);
  };

  const commitChanges = () => {
      if (!activeSlug || !activePage?.htmlContent || !editorState.elementId) return;

      const parser = new DOMParser();
      const doc = parser.parseFromString(activePage.htmlContent, 'text/html');
      const el = doc.getElementById(editorState.elementId);

      if (el) {
          if (editorState.type === 'image') {
              el.setAttribute('src', editorState.currentContent);
          } else {
              el.innerHTML = editorState.currentContent;
          }
          
          onUpdatePageHtml(activeSlug, doc.documentElement.outerHTML);
          setEditorState(prev => ({ ...prev, isOpen: false }));
      }
  };

  const cancelChanges = () => {
      // Revert visual in iframe
      sendPreviewToIframe(editorState.originalContent);
      setEditorState(prev => ({ ...prev, isOpen: false }));
  };

  // --- EXISTING SEO LOGIC ---
  useEffect(() => {
    if (activePage?.htmlContent && activePlan) {
      const scoreData = calculateSeoScore(activePage.htmlContent, activePlan);
      setSeoData(scoreData);
    } else {
      setSeoData(null);
    }
  }, [activePage, activePlan]);

  const calculateSeoScore = (html: string, plan: PagePlan): SeoScore => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const checklist: SeoCheckItem[] = [];
    
    const primaryKeyword = plan.seoKeywords?.[0] || '';
    const bodyText = doc.body.textContent || '';
    const wordCount = bodyText.split(/\s+/).length;

    // 1. Title Tag Analysis
    const title = doc.querySelector('title')?.textContent || '';
    const titleLength = title.length;
    checklist.push({ 
        label: `Title length (40-60 chars): Current ${titleLength}`, 
        passed: titleLength >= 40 && titleLength <= 65,
        feedback: `Fix the <title> tag. It is ${titleLength} chars, needs to be between 40-60.`,
        critical: true
    });
    
    checklist.push({ label: 'Title Keyword', passed: title.toLowerCase().includes(primaryKeyword.toLowerCase()), feedback: 'Add keyword to title.', critical: true });
    checklist.push({ label: 'Content Length', passed: wordCount > 300, feedback: 'Add more content.', critical: true });

    const imgs = Array.from(doc.querySelectorAll('img')) as HTMLImageElement[];
    const allAlt = imgs.every(i => (i.getAttribute('alt') || '').trim().length > 0);
    checklist.push({ label: 'Images have alt text', passed: allAlt, feedback: 'Add descriptive alt to all images.', critical: true });

    const viewportMeta = doc.querySelector('meta[name="viewport"]');
    checklist.push({ label: 'Viewport meta present', passed: !!viewportMeta, feedback: 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.', critical: true });

    const hasLandmarks = !!doc.querySelector('nav') && !!doc.querySelector('main') && !!doc.querySelector('footer');
    checklist.push({ label: 'Landmark elements present', passed: hasLandmarks, feedback: 'Ensure nav, main, and footer exist.', critical: false });

    const breadcrumb = Array.from(doc.querySelectorAll('nav')).some(n => (n.getAttribute('aria-label') || '').toLowerCase().includes('breadcrumb'));
    checklist.push({ label: 'Breadcrumbs present', passed: breadcrumb, feedback: 'Add breadcrumbs navigation.', critical: false });

    const totalWeight = checklist.length;
    const passedWeight = checklist.filter(c => c.passed).length;
    const score = Math.round((passedWeight / totalWeight) * 100);
    
    return { score, checklist };
  };

  const handleAutoOptimize = async () => {
    if (!activeSlug || !seoData) return;
    const findings = seoData.checklist.filter(item => !item.passed).map(item => item.feedback);
    setIsOptimizing(true);
    await onOptimizeSeo(activeSlug, findings);
    setIsOptimizing(false);
  };

  const completedCount = pages.filter(p => p.status === 'completed' && !BLOCKED_SLUGS.includes(p.slug)).length;
  const totalCount = visibleSitemap.length;
  const progress = Math.round((completedCount / totalCount) * 100);
  const allCompleted = completedCount === totalCount && totalCount > 0;

  const getSecurePreviewUrl = (projectId: string, slug: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const ts = Date.now().toString();
    return `${origin}/share/${projectId}/${slug}?t=${ts}`;
  };

  const handleDownload = () => {
    if (!activePage || !activePage.htmlContent) return;
    const blob = new Blob([activePage.htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePage.slug}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAutoStructure = async () => {
    setIsLinking(true);
    await onAutoLink();
    setTimeout(() => {
      setIsLinking(false);
      setShowLinkSuccess(true);
      setTimeout(() => setShowLinkSuccess(false), 5000);
    }, 1500);
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (activeIndex === -1) return;
    let newIndex = activeIndex;
    if (direction === 'prev') newIndex = Math.max(0, activeIndex - 1);
    if (direction === 'next') newIndex = Math.min(visibleSitemap.length - 1, activeIndex + 1);
    onSetActiveSlug(visibleSitemap[newIndex].slug);
  };

  const getViewportWidth = () => {
    switch (viewport) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col lg:flex-row bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
      {/* Sidebar */}
      <div className="w-full lg:w-72 bg-slate-900 text-white flex flex-col shrink-0 border-r border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex justify-between items-end mb-2">
            <h3 className="font-bold text-lg">Pages</h3>
            <span className="text-xs text-slate-400">{completedCount}/{totalCount}</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {visibleSitemap.map((page) => {
            const generated = pages.find(p => p.slug === page.slug);
            const status = generated?.status || 'pending';
            const isActive = activeSlug === page.slug;

            return (
              <button
                key={page.slug}
                onClick={() => onSetActiveSlug(page.slug)}
                className={`w-full text-left px-3 py-3 rounded-md text-sm transition-colors flex items-center justify-between group
                  ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-800'}
                `}
              >
                <span className="truncate font-medium">{page.title}</span>
                <div className="flex items-center space-x-2">
                   {status === 'generating' && <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>}
                   {status === 'completed' && <div className="w-2 h-2 bg-green-400 rounded-full"></div>}
                   {status === 'failed' && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                   {status === 'pending' && <div className="w-2 h-2 bg-slate-600 rounded-full group-hover:bg-slate-500"></div>}
                </div>
              </button>
            );
          })}
        </div>
        
        {/* SEO PANEL */}
        <div className="p-4 border-t border-slate-700 bg-slate-800/50">
          {seoData && activePage?.status === 'completed' ? (
            <div className="animate-fade-in">
               <div className="flex items-center justify-between mb-3">
                 <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">SEO Score</span>
                 <span className={`text-lg font-black ${seoData.score > 80 ? 'text-green-400' : seoData.score > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                   {seoData.score}/100
                 </span>
               </div>
               <button
                  onClick={handleAutoOptimize}
                  disabled={isOptimizing || seoData.score === 100}
                  className="w-full flex items-center justify-center px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded transition disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
               >
                  {isOptimizing ? 'Fixing...' : 'Auto-Fix Issues'}
               </button>
            </div>
          ) : (
            <div className="text-center text-slate-500 text-xs py-4 italic">
                Generate page to view SEO Score
            </div>
          )}
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 bg-slate-100 relative flex flex-col min-w-0">
        
        {/* Top Toolbar */}
        <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center space-x-3">
             <div className="flex rounded-md shadow-sm">
                <button 
                  onClick={() => handleNavigate('prev')}
                  disabled={activeIndex <= 0}
                  className="px-2 py-1 rounded-l-md border border-slate-300 bg-white text-sm hover:bg-slate-50 disabled:opacity-50"
                >
                   ←
                </button>
                <button 
                  onClick={() => handleNavigate('next')}
                  disabled={activeIndex >= sitemap.length - 1}
                  className="px-2 py-1 rounded-r-md border border-slate-300 bg-white text-sm hover:bg-slate-50 disabled:opacity-50"
                >
                   →
                </button>
             </div>
             <div className="hidden md:block">
                <h2 className="text-sm font-bold text-slate-800 truncate max-w-[200px]">{activePlan?.title}</h2>
             </div>
          </div>
          
          <div className="flex items-center space-x-4">
             {/* Secure Preview Button */}
             {activePage?.status === 'completed' && activeSlug && projectId && (
               <button
                 onClick={() => window.open(getSecurePreviewUrl(projectId, activeSlug), '_blank', 'noopener,noreferrer')}
                 className="px-3 py-1 text-xs font-bold rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
               >
                 Open secure preview
               </button>
             )}

             {/* Edit Mode Toggle */}
             {activePage?.status === 'completed' && (
               <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-lg">
                 <button 
                    onClick={() => { setIsEditMode(false); setEditorState(prev => ({...prev, isOpen: false})); }}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition ${!isEditMode ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
                 >
                    View
                 </button>
                 <button 
                    onClick={() => setIsEditMode(true)}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition flex items-center ${isEditMode ? 'bg-purple-600 shadow text-white' : 'text-slate-500'}`}
                 >
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    Magic Edit
                 </button>
               </div>
             )}

             <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
               {(['mobile', 'tablet', 'desktop'] as const).map(v => (
                 <button 
                   key={v}
                   onClick={() => setViewport(v)} 
                   className={`p-1.5 rounded capitalize text-xs ${viewport === v ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
                 >
                   {v}
                 </button>
               ))}
             </div>

            {activePage?.status === 'completed' && (
              <button onClick={handleDownload} className="text-slate-500 hover:text-blue-600" title="Download HTML">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              </button>
            )}
            {activePage?.status === 'completed' && activeSlug && (
              <button onClick={() => onGeneratePage(activeSlug)} className="px-3 py-1 rounded-md bg-blue-600 text-white text-xs font-bold hover:bg-blue-700">Regenerate Page</button>
            )}
          </div>
        </div>

        {/* Action Banners */}
        {allCompleted && !showLinkSuccess && (
          <div className="bg-blue-50 border-b border-blue-100 p-2 text-center">
             <button onClick={handleAutoStructure} disabled={isLinking} className="text-xs font-bold text-blue-700 hover:underline">
               {isLinking ? "Linking..." : "✨ Project Complete! Auto-link all pages"}
             </button>
          </div>
        )}

        {/* Preview Canvas */}
        <div className="flex-1 relative bg-slate-200/50 overflow-hidden flex justify-center pt-8 pb-4">
          {activePage?.status === 'completed' ? (
             <div 
                className={`transition-all duration-300 shadow-2xl bg-white ${viewport === 'mobile' ? 'rounded-[30px] border-8 border-slate-800' : 'rounded-lg border border-slate-300'}`}
                style={{ width: getViewportWidth(), height: '100%' }}
             >
               <iframe 
                  ref={iframeRef}
                  title="preview"
                  srcDoc={activePage.htmlContent}
                  className="w-full h-full block rounded-[20px]"
                  sandbox="allow-scripts allow-same-origin"
               />
               {isEditMode && !editorState.isOpen && (
                 <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg pointer-events-none animate-bounce z-50">
                    Click any element to edit
                 </div>
               )}
             </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-center p-8">
               {activePage?.status === 'generating' ? (
                 <div className="bg-white p-8 rounded-2xl shadow-xl">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <h3 className="text-lg font-bold text-slate-900">Building {activePlan?.title}...</h3>
                    <p className="text-sm text-slate-500 mt-2">Generating layout, writing copy, and designing assets.</p>
                 </div>
               ) : (
                 <div>
                    <button 
                       onClick={() => activeSlug && onGeneratePage(activeSlug)}
                       className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition"
                    >
                      Generate Page
                    </button>
                 </div>
               )}
            </div>
          )}
        </div>
        
        {/* Magic Editor Panel */}
        {isEditMode && editorState.isOpen && (
           <div className="absolute right-4 top-20 bottom-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in-right z-50">
              {/* Header */}
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                 <h3 className="font-bold text-slate-800 flex items-center">
                    {editorState.type === 'image' ? (
                       <><svg className="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>Image Editor</>
                    ) : (
                       <><svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>Content Enhancer</>
                    )}
                 </h3>
                 <button onClick={cancelChanges} className="text-slate-400 hover:text-slate-600">×</button>
              </div>
              
              <div className="p-4 flex-1 overflow-y-auto">
                 {/* History Section - Always at Top */}
                 {editorState.history.length > 0 && (
                    <div className="mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center mb-2">
                           <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                           History
                        </label>
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                           {editorState.history.map((item, idx) => (
                              <button
                                 key={item.id}
                                 onClick={() => restoreHistoryItem(item)}
                                 className={`w-full text-left p-2 rounded-lg text-xs border transition flex justify-between items-center group
                                    ${editorState.currentContent === item.content 
                                        ? 'bg-white border-purple-500 shadow-sm text-purple-700' 
                                        : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200 text-slate-600'}
                                 `}
                              >
                                 <div className="flex-1 min-w-0">
                                    <span className="font-medium truncate block">{item.label}</span>
                                    <span className="text-[10px] text-slate-400">{new Date(item.timestamp).toLocaleTimeString()}</span>
                                 </div>
                                 {editorState.currentContent === item.content && (
                                     <span className="text-[10px] bg-purple-100 px-1.5 py-0.5 rounded font-bold ml-2">Active</span>
                                 )}
                              </button>
                           ))}
                        </div>
                    </div>
                 )}

                 {isProcessing ? (
                    <div className="flex flex-col items-center justify-center h-40 text-slate-500 text-sm animate-pulse bg-slate-50 rounded-xl">
                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mb-2"></div>
                       AI is creating...
                    </div>
                 ) : (
                   <>
                     {editorState.type === 'image' ? (
                        <div className="space-y-4">
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase">Custom Prompt</label>
                              <textarea 
                                className="w-full mt-1 p-2 border border-slate-300 rounded-lg text-sm h-20 focus:ring-2 focus:ring-purple-500 outline-none"
                                placeholder="Describe the image you want..."
                                value={imagePrompt}
                                onChange={(e) => setImagePrompt(e.target.value)}
                                onKeyDown={(e) => {
                                   if(e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      handleGenerateImage(imagePrompt);
                                   }
                                }}
                              />
                              <button
                                 onClick={() => handleGenerateImage(imagePrompt)}
                                 className="w-full mt-2 py-2 bg-purple-600 text-white text-xs font-bold rounded-lg hover:bg-purple-700 shadow-md transition"
                              >
                                Generate New Image
                              </button>
                           </div>
                           
                           {editorState.suggestions && editorState.suggestions.length > 0 && (
                              <div>
                                 <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">AI Suggestions</label>
                                 <div className="space-y-2">
                                    {editorState.suggestions.map((s, i) => (
                                       <button 
                                          key={i}
                                          onClick={() => { setImagePrompt(s); handleGenerateImage(s); }}
                                          className="w-full text-left p-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs rounded-lg border border-purple-100 transition"
                                       >
                                          ✨ {s}
                                       </button>
                                    ))}
                                 </div>
                              </div>
                           )}
                        </div>
                     ) : (
                        <div className="space-y-4">
                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase">Quick Enhancements</label>
                              <div className="grid grid-cols-2 gap-2 mt-2">
                                 {['Make it punchier', 'Fix grammar', 'Expand content', 'Professional tone'].map(action => (
                                    <button
                                       key={action}
                                       onClick={() => handleEnhanceText(action)}
                                       className="px-2 py-2 bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 hover:shadow-sm rounded-lg text-xs font-medium transition"
                                    >
                                       {action}
                                    </button>
                                 ))}
                              </div>
                           </div>

                           <div>
                              <label className="text-xs font-bold text-slate-500 uppercase">Custom Instruction</label>
                              <div className="mt-1 mb-2 text-[11px] px-2 py-1 rounded bg-yellow-100 text-yellow-800">Not recommended. May change layout.</div>
                              <textarea
                                 className="w-full mt-1 p-2 border border-slate-300 rounded-lg text-sm h-20 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
                                 placeholder="e.g. Rewrite this for a younger audience"
                                 value={textPrompt}
                                 onChange={(e) => setTextPrompt(e.target.value)}
                              />
                              <button
                                 onClick={() => handleEnhanceText(textPrompt)}
                                 disabled={!textPrompt.trim()}
                                 className="mt-2 w-full py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition shadow-md"
                              >
                                 Generate Version (non-recommended)
                              </button>
                           </div>
                           
                           <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 opacity-60">
                              <label className="text-xs font-bold text-slate-500 uppercase">Selected Content</label>
                              <div className="mt-1 text-xs text-slate-700 italic line-clamp-3">"{editorState.currentContent.replace(/<[^>]*>?/gm, '')}"</div>
                           </div>
                        </div>
                     )}
                   </>
                 )}
              </div>
              
              {/* Footer Actions */}
              <div className="p-4 bg-white border-t border-slate-200 grid grid-cols-2 gap-3">
                  <button 
                     onClick={cancelChanges}
                     className="px-4 py-2 border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 text-sm transition"
                  >
                     Discard
                  </button>
                  <button 
                     onClick={commitChanges}
                     className="px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 text-sm shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
                  >
                     Keep Changes
                  </button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default WebsitePreview;
