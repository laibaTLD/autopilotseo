
import React, { useState, useEffect } from 'react';
import PropertySelector from './PropertySelector';
import logoUrl from '../assets/Autopilot-SEO-Logo.png';
import { BusinessInfo } from '../types';

interface Props {
  onSubmit: (info: BusinessInfo, lat: number | null, lng: number | null) => void;
  isLoading: boolean;
  savedProjectName?: string;
  onResume?: () => void;
}

// Simple Tooltip Component
const Tooltip: React.FC<{ text: string }> = ({ text }) => (
  <div className="group relative inline-block ml-2">
    <svg className="w-4 h-4 text-slate-400 cursor-help hover:text-blue-500 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-lg z-50 text-center pointer-events-none">
      {text}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
    </div>
  </div>
);

const InputForm: React.FC<Props> = ({ onSubmit, isLoading, savedProjectName, onResume }) => {
  const [info, setInfo] = useState<BusinessInfo>({
    projectName: '',
    name: '',
    serviceType: '',
    location: '',
    websiteUrl: ''
  });
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);
  const [selectedProps, setSelectedProps] = useState<{ gscId?: string; ga4Id?: string } | null>(null);
  const [logoSvg, setLogoSvg] = useState<string>('');
  const [logoAlt, setLogoAlt] = useState<string>('Autopilot SEO');
  const [brandStart, setBrandStart] = useState<string>('#4A0D66');
  const [brandEnd, setBrandEnd] = useState<string>('#F97316');

  useEffect(() => {
    // Attempt to get location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (err) => console.log("Geolocation denied or error", err)
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!info.name || !info.serviceType || !info.location) return;
    
    // Default project name if empty
    const finalInfo = {
      ...info,
      projectName: info.projectName || `${info.name} Strategy`
    };
    if (selectedProps?.gscId || selectedProps?.ga4Id) {
      (finalInfo as any).gscId = selectedProps?.gscId;
      (finalInfo as any).ga4Id = selectedProps?.ga4Id;
    }
    if (logoSvg) {
      finalInfo.customLogoSvg = logoSvg;
      finalInfo.customLogoAlt = logoAlt || 'Brand logo';
    }
    if (brandStart) finalInfo.brandColorStart = brandStart;
    if (brandEnd) finalInfo.brandColorEnd = brandEnd;
    
    onSubmit(finalInfo, coords?.lat || null, coords?.lng || null);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      
      {/* Resume Banner */}
      {savedProjectName && onResume && (
        <div className="mb-8 bg-linear-to-r from-purple-900 to-indigo-900 border border-purple-700 rounded-2xl p-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-500 rounded-full opacity-20"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h3 className="text-lg font-bold text-white">Welcome back!</h3>
                <p className="text-purple-200 text-sm mt-1">
                  We found an active project for <span className="font-semibold text-white">{savedProjectName}</span>.
                </p>
             </div>
             <button 
                onClick={onResume}
                className="whitespace-nowrap px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 hover:shadow-md transition-all transform hover:-translate-y-0.5 border border-purple-400"
             >
                Resume Project
             </button>
          </div>
        </div>
      )}

      <div className="bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Background Gradient Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -ml-10 -mb-10"></div>

        <div className="mb-8 text-center relative z-10">
          <img src={logoUrl} alt="Autopilot SEO" className="h-16 w-auto mx-auto mb-4 object-contain brightness-0 invert" />
          <h2 className="text-3xl font-bold text-white">Start New Project</h2>
          <p className="text-slate-400 mt-2">AI-powered market analysis and website generation.</p>
        </div>

        <PropertySelector onConfirm={(p) => setSelectedProps(p)} websiteUrl={info.websiteUrl} />
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Upload Logo (SVG preferred)</label>
            <input type="file" accept=".svg,image/*" className="w-full text-white" onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (file.type.includes('svg')) {
                const text = await file.text();
                setLogoSvg(text);
              } else {
                const reader = new FileReader();
                reader.onload = () => {
                  const data = String(reader.result || '');
                  setLogoSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" role="img" aria-label="${logoAlt||'Logo'}"><image href="${data}" x="0" y="0" height="60" width="200" preserveAspectRatio="xMidYMid meet"/></svg>`);
                };
                reader.readAsDataURL(file);
              }
            }} />
            <input type="text" className="mt-2 w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-white" placeholder="Logo alt text" value={logoAlt} onChange={(e)=>setLogoAlt(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Brand Colors</label>
            <div className="flex items-center gap-3">
              <input type="color" value={brandStart} onChange={(e)=>setBrandStart(e.target.value)} className="w-10 h-10" />
              <input type="color" value={brandEnd} onChange={(e)=>setBrandEnd(e.target.value)} className="w-10 h-10" />
            </div>
            <p className="text-xs text-slate-500 mt-1">Used for gradients and accents.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          
          {/* Project Name Field */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-1 flex items-center">
              Project Name 
              <Tooltip text="Give this campaign a unique name to identify it in your dashboard history." />
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="e.g., Summer Campaign 2025"
              value={info.projectName}
              onChange={(e) => setInfo({ ...info, projectName: e.target.value, name: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 mb-1 flex items-center">
              Business Name <span className="text-red-400 ml-1">*</span>
              <Tooltip text="The official name of the business as it appears on Google Maps." />
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="e.g., Elite Plumbing Pros"
              value={info.name}
              onChange={(e) => setInfo({ ...info, name: e.target.value, projectName: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1 flex items-center">
                Service / Industry <span className="text-red-400 ml-1">*</span>
                <Tooltip text="What is the main service you offer? e.g., 'Emergency Plumbing' or 'Vegan Bakery'." />
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="e.g., Emergency Plumbing"
                value={info.serviceType}
                onChange={(e) => setInfo({ ...info, serviceType: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1 flex items-center">
                Location <span className="text-red-400 ml-1">*</span>
                <Tooltip text="The city or service area you want to target for local SEO ranking." />
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                  placeholder="e.g., Austin, TX"
                  value={info.location}
                  onChange={(e) => setInfo({ ...info, location: e.target.value })}
                />
                {coords && (
                  <span className="absolute right-3 top-3 text-green-500" title="Location Detected">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 mb-1 flex items-center">
              Website <span className="text-red-400 ml-1">*</span>
              <Tooltip text="Required. We analyze this domain to replicate header/footer and run audits. " />
            </label>
            <input
              type="url"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="https://yourdomain.com"
              value={info.websiteUrl}
              onChange={(e) => setInfo({ ...info, websiteUrl: e.target.value })}
            />
            <p className="text-xs text-slate-500 mt-1">We require a valid website to tailor analysis.</p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-lg shadow-lg shadow-purple-900/20 text-lg font-bold text-white bg-brand-gradient hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1'}`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Market & Competitors...
              </>
            ) : (
              'Analyze & Build Strategy'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputForm;
