
import React, { useEffect, useState } from 'react';
import { supabase, APP_BASE_URL } from '../services/supabaseClient';

interface Props {
  onConnect: (gscId: string, ga4Id: string) => void;
  onSkip: () => void;
  userName?: string;
}

const Tooltip: React.FC<{ text: string }> = ({ text }) => (
  <div className="group relative inline-block ml-2">
    <svg className="w-4 h-4 text-slate-400 cursor-help hover:text-blue-500 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 p-2 bg-slate-800 text-white text-xs rounded shadow-lg z-50 text-center pointer-events-none">
      {text}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
    </div>
  </div>
);

const GoogleServicesConnect: React.FC<Props> = ({ onConnect, onSkip, userName }) => {
  const [gscId, setGscId] = useState('');
  const [ga4Id, setGa4Id] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [errors, setErrors] = useState<{ gsc?: string; ga4?: string }>({});
  const [gscOptions, setGscOptions] = useState<string[]>([]);
  const [ga4Options, setGa4Options] = useState<string[]>([]);
  const [lastFetchedAt, setLastFetchedAt] = useState<number | null>(null);
  const [tokenAvailable, setTokenAvailable] = useState<boolean>(false);

  useEffect(() => {
    const loadExisting = async () => {
      if (!supabase) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const user = session?.user;
        if (user) {
          const meta = user.user_metadata || {};
          if (meta.gsc_property_id) setGscId(meta.gsc_property_id);
          if (meta.ga4_property_id) setGa4Id(meta.ga4_property_id);
        }
      } catch {}
    };
    loadExisting();

    try {
      const tok = localStorage.getItem('google_provider_token');
      const hasTok = !!tok;
      setTokenAvailable(hasTok);
      if (hasTok) {
        // Pre-fetch on mount for real-time dropdowns
        handleAutoScan();
      }
    } catch {}

    const ensureProviderToken = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const pt = (session as any)?.provider_token;
        if (pt) {
          localStorage.setItem('google_provider_token', pt);
          setTokenAvailable(true);
          handleAutoScan();
        }
      } catch {}
    };
    ensureProviderToken();

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'google_provider_token') {
        const hasTok = !!e.newValue;
        setTokenAvailable(hasTok);
        if (hasTok) handleAutoScan();
      }
    };
    const onMessage = (e: MessageEvent) => {
      if (!e || !e.data) return;
      if (e.data.type === 'google_provider_token' && e.data.token) {
        try { localStorage.setItem('google_provider_token', e.data.token); } catch {}
        setTokenAvailable(true);
        handleAutoScan();
      }
      if (e.data.type === 'oauth_complete') {
        // In some cases provider token is not exposed; attempt scan anyway
        const tok = localStorage.getItem('google_provider_token');
        setTokenAvailable(!!tok);
        if (tok) handleAutoScan();
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('message', onMessage);
    };
  }, []);

  // Simulate scanning for properties associated with the Google Account
  const handleAutoScan = () => {
    setIsScanning(true);
    const getToken = () => {
      try { return localStorage.getItem('google_provider_token') || undefined; } catch { return undefined; }
    };
    const token = getToken();
    if (!token) {
      setIsScanning(false);
      setErrors(prev => ({ ...prev, gsc: 'Login with Google to scan properties' }));
      return;
    }
    const headers = { Authorization: `Bearer ${token}` } as any;

    const fetchGscSites = async (): Promise<string[]> => {
      try {
        const res = await fetch('https://www.googleapis.com/webmasters/v3/sites', { headers });
        const data = await res.json();
        const sites = (data?.siteEntry || [])
          .filter((s: any) => s?.permissionLevel && s.permissionLevel !== 'siteUnverifiedUser')
          .map((s: any) => s.siteUrl?.startsWith('sc-domain:') ? s.siteUrl : s.siteUrl?.replace(/^https?:\/\//, 'https://'));
        return sites || [];
      } catch { return []; }
    };

    const fetchGa4Streams = async (): Promise<string[]> => {
      try {
        // List accounts
        const accRes = await fetch('https://analyticsadmin.googleapis.com/v1beta/accounts', { headers });
        const accData = await accRes.json();
        const accounts = accData?.accounts || [];
        const measurementIds: string[] = [];
        for (const acc of accounts) {
          const propsRes = await fetch(`https://analyticsadmin.googleapis.com/v1beta/${acc.name}/properties`, { headers });
          const propsData = await propsRes.json();
          const properties = propsData?.properties || [];
          for (const prop of properties) {
            const streamsRes = await fetch(`https://analyticsadmin.googleapis.com/v1beta/${prop.name}/dataStreams`, { headers });
            const streamsData = await streamsRes.json();
            const streams = streamsData?.dataStreams || [];
            for (const st of streams) {
              const mid = st?.webStreamData?.measurementId;
              if (mid) measurementIds.push(mid);
            }
          }
        }
        return Array.from(new Set(measurementIds));
      } catch { return []; }
    };

    Promise.all([fetchGscSites(), fetchGa4Streams()]).then(([sites, mids]) => {
      setGscOptions(sites);
      setGa4Options(mids);
      if (sites.length === 1) setGscId(sites[0]);
      if (mids.length === 1) setGa4Id(mids[0]);
      setLastFetchedAt(Date.now());
    }).finally(() => setIsScanning(false));
  };

  const validate = () => {
    const next: { gsc?: string; ga4?: string } = {};
    const gsc = (gscId || '').trim();
    const ga4 = (ga4Id || '').trim();
    if (!gsc) next.gsc = 'Required';
    if (!ga4) next.ga4 = 'Required';
    // GA4 typically starts with G- followed by alphanumerics
    if (ga4 && !/^G-[A-Z0-9]+$/i.test(ga4)) next.ga4 = 'Format should be like G-123456789';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleConnectGoogle = async () => {
    if (!supabase) return;
    try {
      const redirectTo = (() => { try { const o = window.location.origin; return /localhost|127\.0\.0\.1/i.test(o) ? o : APP_BASE_URL; } catch { return APP_BASE_URL; } })();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          scopes: 'openid email profile https://www.googleapis.com/auth/webmasters.readonly https://www.googleapis.com/auth/analytics.readonly',
          redirectTo,
          queryParams: { access_type: 'offline', prompt: 'consent', include_granted_scopes: 'true' },
          skipBrowserRedirect: true
        }
      });
      if (error) throw error;
      if (data?.url) {
        try { localStorage.setItem('auth_popup_open', '1'); } catch {}
        const width = 500; const height = 600;
        const left = window.screen.width / 2 - width / 2;
        const top = window.screen.height / 2 - height / 2;
        let openUrl = data.url;
        try {
          const u = new URL(openUrl);
          if (u.searchParams.has('redirect_to')) {
            u.searchParams.set('redirect_to', redirectTo);
            openUrl = u.toString();
          }
        } catch {}
        openUrl = openUrl.replace(/https?:\/\/localhost(?::\d+)?/gi, redirectTo);
        window.open(openUrl, 'google-auth', `width=${width},height=${height},top=${top},left=${left}`);
      }
    } catch (e) {
      setErrors(prev => ({ ...prev, gsc: 'Unable to start Google auth. Please try again.' }));
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    // Persist to user metadata if available
    try {
      if (supabase) {
        await supabase.auth.updateUser({ data: { gsc_property_id: gscId.trim(), ga4_property_id: ga4Id.trim() } });
      }
    } catch {}
    onConnect(gscId.trim(), ga4Id.trim());
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in pt-10">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-brand-gradient p-8 text-white text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
               <path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold">Connect Google Services</h2>
          <p className="text-white/80 mt-2">Unlock deeper insights by connecting your analytics.</p>
          <div className="mt-2 text-xs text-white/80">
            {tokenAvailable ? (
              <span>{lastFetchedAt ? `Last fetched ${new Date(lastFetchedAt).toLocaleTimeString()}` : 'Ready to fetch properties'}</span>
            ) : (
              <span>Sign in with Google to auto-detect properties</span>
            )}
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 flex items-start space-x-4">
             <div className="text-2xl">🚀</div>
             <div>
               <h4 className="font-bold text-purple-800">Why connect?</h4>
               <p className="text-sm text-purple-700 mt-1">
                 When you connect Search Console (GSC) and Analytics (GA4), our AI can analyze your real traffic data to find "Easy Win" keywords and fix underperforming pages.
               </p>
             </div>
          </div>

          <div className="space-y-6">
             {/* GSC Section */}
             <div>
               <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                 <svg className="w-5 h-5 mr-2 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M6 12h12M9 17h6"/></svg>
                 Google Search Console Property ID
                 <Tooltip text="Enter the Property ID from GSC (e.g., sc-domain:yourwebsite.com). This allows us to fetch search query performance data." />
               </label>
                <div className="flex gap-2">
                  {gscOptions.length > 0 ? (
                    <select 
                      value={gscId}
                      onChange={(e) => setGscId(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white focus:ring-2 focus:ring-purple-500 outline-none transition"
                    >
                      <option value="">Select a property...</option>
                      {gscOptions.map((opt, idx) => (<option key={idx} value={opt}>{opt}</option>))}
                    </select>
                  ) : (
                    <input 
                      type="text" 
                      value={gscId}
                      onChange={(e) => setGscId(e.target.value)}
                      placeholder="sc-domain:yourwebsite.com"
                      className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 outline-none transition"
                    />
                  )}
                </div>
               {errors.gsc && <p className="text-xs text-red-600 mt-1">{errors.gsc}</p>}
               <p className="text-xs text-slate-400 mt-1">Usually starts with "sc-domain:" or "https://"</p>
             </div>

             {/* GA4 Section */}
             <div>
               <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                 <svg className="w-5 h-5 mr-2 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 7h9M5 17h6"/></svg>
                 Google Analytics 4 Measurement ID
                 <Tooltip text="Enter your GA4 Measurement ID (e.g., G-XXXXXXXXXX). This helps us track conversion events and user engagement metrics." />
               </label>
                <div className="flex gap-2">
                  {ga4Options.length > 0 ? (
                    <select 
                      value={ga4Id}
                      onChange={(e) => setGa4Id(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white focus:ring-2 focus:ring-orange-500 outline-none transition"
                    >
                      <option value="">Select a Measurement ID...</option>
                      {ga4Options.map((opt, idx) => (<option key={idx} value={opt}>{opt}</option>))}
                    </select>
                  ) : (
                    <input 
                      type="text" 
                      value={ga4Id}
                      onChange={(e) => setGa4Id(e.target.value)}
                      placeholder="G-123456789"
                      className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-orange-500 outline-none transition"
                    />
                  )}
                </div>
               {errors.ga4 && <p className="text-xs text-red-600 mt-1">{errors.ga4}</p>}
               <p className="text-xs text-slate-400 mt-1">Found in GA4 Admin {'>'} Property Settings {'>'} Data Streams.</p>
             </div>
          </div>

          <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleAutoScan}
                disabled={isScanning}
                className="text-purple-600 font-medium text-sm hover:underline flex items-center"
              >
                {isScanning ? (
                  <>
                    <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                    Scanning account...
                  </>
                ) : (
                  "Auto-detect properties"
                )}
              </button>
              {!tokenAvailable && (
                <button onClick={handleConnectGoogle} className="text-slate-100 bg-purple-600 px-3 py-1 rounded-lg text-xs font-bold hover:bg-purple-700">Connect Google</button>
              )}
              <span className="text-xs text-slate-500">{`Found ${gscOptions.length} GSC properties, ${ga4Options.length} GA4 IDs`}</span>
              <button onClick={handleAutoScan} disabled={isScanning} className="text-slate-500 text-xs hover:text-slate-700 underline">Refresh list</button>
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={onSkip}
                className="px-4 py-2 text-slate-500 font-medium hover:text-slate-700 transition"
              >
                Skip for now
              </button>
              <button 
                onClick={handleSubmit}
                className={`px-6 py-2 bg-brand-gradient text-white font-bold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all ${Object.keys(errors).length ? 'opacity-90' : ''}`}
              >
                Save & Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleServicesConnect;
