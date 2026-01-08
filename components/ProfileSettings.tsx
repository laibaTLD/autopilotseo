

import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { TokenUsage, PLAN_LIMITS, SubscriptionTier } from '../types';
import PaymentModal from './PaymentModal';

interface Props {
  user: any;
  apiKey: string;
  tokenUsage?: TokenUsage;
  onApiKeyChange: (key: string) => void;
}

const ProfileSettings: React.FC<Props> = ({ user, apiKey, tokenUsage, onApiKeyChange }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'subscription' | 'pages' | 'settings' | 'usage' | 'integrations'>('profile');
  
  // Profile State
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.user_metadata?.avatar_url || '');
  const [password, setPassword] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Subscription State
  const [currentTier, setCurrentTier] = useState<SubscriptionTier>(user?.user_metadata?.subscription_tier || 'free');
  const [showPayment, setShowPayment] = useState(false);
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier | null>(null);
  const [subMsg, setSubMsg] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Settings State
  const [localApiKey, setLocalApiKey] = useState(apiKey || '');
  const [settingsMsg, setSettingsMsg] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Integrations State (Google)
  const [gscId, setGscId] = useState<string>(user?.user_metadata?.gsc_property_id || '');
  const [ga4Id, setGa4Id] = useState<string>(user?.user_metadata?.ga4_property_id || '');
  const [gscOptions, setGscOptions] = useState<string[]>([]);
  const [ga4Options, setGa4Options] = useState<string[]>([]);
  const [integrationsMsg, setIntegrationsMsg] = useState<{type: 'success' | 'error' | 'info', text: string} | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // Pages State
  const [userProjects, setUserProjects] = useState<any[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [pagesCollapsed, setPagesCollapsed] = useState<boolean>(false);
  useEffect(() => { try { if (window.innerWidth < 640) setPagesCollapsed(true); } catch {} }, []);

  useEffect(() => {
    setLocalApiKey(apiKey);
  }, [apiKey]);

  useEffect(() => {
    if (activeTab === 'pages' && user) {
      loadUserProjects();
    }
  }, [activeTab, user]);

  useEffect(() => {
    if (activeTab === 'integrations') {
      refreshGoogleConnections();
    }
  }, [activeTab]);

  const getProviderToken = async (): Promise<string | undefined> => {
    try {
      const tok = localStorage.getItem('google_provider_token') || undefined;
      if (tok) return tok;
      const { data: { session } } = await supabase.auth.getSession();
      const pt = (session as any)?.provider_token;
      return pt || undefined;
    } catch { return undefined; }
  };

  const refreshGoogleConnections = async () => {
    setIsScanning(true);
    try {
      const token = await getProviderToken();
      if (!token) {
        setIntegrationsMsg({ type: 'info', text: 'Optional: Connect Google to view GSC/GA4 properties. You can use the app without this.' });
        setGscOptions([]);
        setGa4Options([]);
        return;
      }
      const fetchGscSites = async (): Promise<string[]> => {
        try {
          const res = await fetch('/api/google/gsc-sites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
          const data = await res.json();
          return data?.sites || [];
        } catch { return []; }
      };
      const fetchGa4Streams = async (): Promise<string[]> => {
        try {
          const res = await fetch('/api/google/ga4-streams', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
          const data = await res.json();
          return data?.measurementIds || [];
        } catch { return []; }
      };
      const [sites, mids] = await Promise.all([fetchGscSites(), fetchGa4Streams()]);
      setGscOptions(sites);
      setGa4Options(mids);
      setIntegrationsMsg({ type: 'success', text: `Fetched ${sites.length} GSC properties and ${mids.length} GA4 IDs.` });
    } finally {
      setIsScanning(false);
    }
  };

  const loadUserProjects = async () => {
    if (!supabase) return;
    setLoadingProjects(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('id, name, created_at, generated_pages')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Filter only projects that have generated pages
      const projectsWithPages = (data || []).filter((p: any) => 
        p.generated_pages && 
        p.generated_pages.some((gp: any) => gp.status === 'completed')
      );
      
      setUserProjects(projectsWithPages);
    } catch (e) {
      console.error("Failed to load projects", e);
    } finally {
      setLoadingProjects(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setProfileLoading(true);
    setProfileMsg(null);

    try {
      const updates: any = {
        data: { full_name: fullName, avatar_url: avatarUrl }
      };
      
      if (password) {
        updates.password = password;
      }

      const { error } = await supabase.auth.updateUser(updates);

      if (error) throw error;
      setProfileMsg({ type: 'success', text: 'Profile updated successfully!' });
      if (password) setPassword(''); // Clear password field for security
    } catch (error: any) {
      setProfileMsg({ type: 'error', text: error.message });
    } finally {
      setProfileLoading(false);
    }
  };

  const handleUpgradeClick = (tier: SubscriptionTier) => {
    if (tier === 'free' || tier === currentTier) {
        // Can directly switch if free or same (though UI disables same)
        handleUpgradeSuccess(tier);
    } else {
        setSelectedTier(tier);
        setShowPayment(true);
    }
  };

  const handleUpgradeSuccess = async (tier: SubscriptionTier) => {
      if (!supabase) return;
      
      try {
          const { error } = await supabase.auth.updateUser({
              data: { subscription_tier: tier }
          });
          
          if (error) throw error;
          
          setCurrentTier(tier);
          setSubMsg({ type: 'success', text: `Successfully upgraded to ${PLAN_LIMITS[tier].name} plan!` });
      } catch (e: any) {
          setSubMsg({ type: 'error', text: e.message });
      } finally {
          setShowPayment(false);
      }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onApiKeyChange(localApiKey);
    setSettingsMsg({ type: 'success', text: 'Settings saved successfully!' });
    setTimeout(() => setSettingsMsg(null), 3000);
  };

  const getPreviewLink = (projectId: string, slug: string) => {
    return `${window.location.origin}/share/${projectId}/${slug}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Link copied to clipboard!");
    });
  };

  const openPreview = (link: string) => {
    window.open(link, '_blank');
  };

  const BLOCKED_SLUGS = ['autopilotseo-io-vs-autopilot-seo-ai'];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-20 relative">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Account & Settings</h1>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex border-b border-slate-100 overflow-x-auto">
          {[
              { id: 'profile', label: 'Profile' },
              { id: 'subscription', label: 'Subscription' },
              { id: 'pages', label: 'Published Pages' },
              { id: 'settings', label: 'Settings' },
              { id: 'usage', label: 'Usage' },
              { id: 'integrations', label: 'Google Connections' },
          ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-4 px-4 text-sm font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                activeTab === tab.id ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
            >
                {tab.label}
            </button>
          ))}
        </div>

        <div className="p-8">
          {activeTab === 'profile' && (
            <form onSubmit={handleUpdateProfile} className="max-w-lg">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Personal Information</h2>
              
              <div className="mb-6 flex items-center space-x-6">
                 <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                    {avatarUrl ? (
                       <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                       <span className="text-3xl font-bold text-slate-400">{fullName ? fullName[0] : user?.email?.[0]?.toUpperCase()}</span>
                    )}
                 </div>
                 <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Avatar URL</label>
                    <input 
                      type="url" 
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      placeholder="https://example.com/my-photo.jpg"
                      className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    />
                    <p className="text-xs text-slate-400 mt-1">Paste a link to an image for your profile picture.</p>
                 </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={user?.email}
                    disabled
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Change Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="Leave blank to keep current password"
                  />
                </div>
              </div>

              {profileMsg && (
                <div className={`mt-6 p-3 rounded-lg text-sm ${profileMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {profileMsg.text}
                </div>
              )}

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={profileLoading}
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-sm disabled:opacity-50"
                >
                  {profileLoading ? 'Saving Changes...' : 'Save Profile'}
                </button>
              </div>
            </form>
          )}

          {activeTab === 'subscription' && (
              <div>
                  <div className="flex justify-between items-start mb-8">
                      <div>
                          <h2 className="text-xl font-bold text-slate-800">Current Subscription</h2>
                          <div className="flex items-center mt-2">
                              <span className="text-sm text-slate-500 mr-2">Plan:</span>
                              <span className="bg-purple-100 text-purple-700 font-bold px-3 py-1 rounded-full text-sm uppercase">
                                  {PLAN_LIMITS[currentTier].name}
                              </span>
                          </div>
                          <div className="mt-2 text-sm text-slate-600">
                              Restrictions:
                              <ul className="list-disc pl-5 mt-1">
                                 {currentTier === 'free' ? (
                                   <>
                                     <li>3 Projects allowed</li>
                                     <li>3 Pages per Domain</li>
                                     <li>Bring your own API Key required</li>
                                     <li>Basic Analysis features only</li>
                                   </>
                                 ) : (
                                   <>
                                     <li>Unlimited pages per domain</li>
                                     <li>Advanced features unlocked</li>
                                   </>
                                 )}
                              </ul>
                          </div>
                      </div>
                      <div className="text-right">
                         <div className="text-sm font-bold mb-1">Status</div>
                         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border">
                            <span className={`w-2 h-2 rounded-full ${user?.user_metadata?.subscription_tier === 'free' ? 'bg-slate-400' : 'bg-green-500'}`}></span>
                            <span>{user?.user_metadata?.subscription_tier === 'free' ? 'Free (no billing)' : 'Billing Active'}</span>
                         </div>
                         <div className="mt-3 text-xs text-slate-500">Upgrade to remove limits</div>
                      </div>
                  </div>

                  {subMsg && (
                    <div className={`mb-6 p-3 rounded-lg text-sm ${subMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {subMsg.text}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {(['free', 'starter', 'pro'] as SubscriptionTier[]).map(tier => (
                          <div key={tier} className={`border rounded-xl p-6 flex flex-col ${currentTier === tier ? 'border-purple-500 ring-1 ring-purple-100 bg-purple-50/20' : 'border-slate-200 bg-white'}`}>
                              <h3 className="font-bold text-lg text-slate-900 capitalize">{PLAN_LIMITS[tier].name}</h3>
                              <div className="text-2xl font-black text-slate-900 my-2">${PLAN_LIMITS[tier].price}<span className="text-sm font-normal text-slate-500">/mo</span></div>
                              <ul className="text-sm text-slate-600 space-y-2 mb-6 flex-1">
                                  <li>• {PLAN_LIMITS[tier].projects} Projects (Domains)</li>
                                  <li>• {PLAN_LIMITS[tier].pagesPerProject} Pages / Domain</li>
                                  {tier === 'free' && (
                                     <>
                                       <li>• Bring your own API key</li>
                                       <li>• Basic analysis features</li>
                                     </>
                                  )}
                              </ul>
                              <button
                                  onClick={() => handleUpgradeClick(tier)}
                                  disabled={currentTier === tier}
                                  className={`w-full py-2 rounded-lg font-bold text-sm transition ${
                                      currentTier === tier 
                                          ? 'bg-slate-200 text-slate-500 cursor-default' 
                                          : 'bg-slate-900 text-white hover:bg-slate-800'
                                  }`}
                              >
                                  {currentTier === tier ? 'Active Plan' : 'Switch Plan'}
                              </button>
                          </div>
                      ))}
                  </div>

                  <div className="mt-8 text-center text-sm text-slate-500">
                      Need Enterprise? <a href="mailto:sales@autopilotseo.com" className="text-blue-600 hover:underline">Contact Sales</a> for volume pricing.
                  </div>
              </div>
          )}

          {activeTab === 'pages' && (
             <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                   <div>
                      <h2 className="text-xl font-bold text-slate-800">Published Pages</h2>
                      <p className="text-slate-500 text-sm">Preview links for your generated content.</p>
                   </div>
                   <div className="flex items-center gap-3">
                     <button onClick={loadUserProjects} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Refresh</button>
                     <button onClick={() => setPagesCollapsed(!pagesCollapsed)} className="text-slate-600 hover:text-slate-900 text-sm font-medium flex items-center">
                       <svg className={`w-4 h-4 mr-1 transition-transform ${pagesCollapsed ? '' : 'rotate-180'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                       {pagesCollapsed ? 'Expand' : 'Collapse'}
                     </button>
                   </div>
                </div>

                {loadingProjects ? (
                   <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                   </div>
                ) : userProjects.length === 0 ? (
                   <div className="text-center py-12 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                      <p className="text-slate-500 font-medium">No published pages found.</p>
                      <p className="text-slate-400 text-xs mt-1">Start a project and generate pages to see them here.</p>
                   </div>
                ) : (
                   <div className={`space-y-8 transition-all duration-300 ease-in-out ${pagesCollapsed ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-[2000px] opacity-100'}`}>
                      {userProjects.map((project) => (
                         <div key={project.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                               <h3 className="font-bold text-slate-800">{project.name}</h3>
                               <span className="text-xs text-slate-500">{new Date(project.created_at).toLocaleDateString()}</span>
                            </div>
                            <div className="divide-y divide-slate-100">
                               {project.generated_pages
                                 .filter((page: any) => page.status === 'completed' && !BLOCKED_SLUGS.includes(page.slug))
                                 .map((page: any) => {
                                   const link = getPreviewLink(project.id, page.slug);
                                   return (
                                     <div key={page.slug} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition">
                                        <div className="flex items-center space-x-3">
                                           <div className="w-8 h-8 rounded bg-green-100 flex items-center justify-center text-green-600">
                                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                           </div>
                                           <div>
                                              <div className="font-medium text-slate-800">{page.slug}</div>
                                              <div className="text-xs text-slate-400 truncate max-w-xs">{link}</div>
                                           </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                           <button 
                                              onClick={() => openPreview(link)}
                                              className="px-3 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded shadow-sm transition"
                                           >
                                              Open Preview
                                           </button>
                                           <button 
                                              onClick={() => copyToClipboard(link)}
                                              className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded transition"
                                           >
                                              Copy Link
                                           </button>
                                        </div>
                                     </div>
                                   );
                               })}
                               {project.generated_pages.filter((p: any) => p.status === 'completed').length === 0 && (
                                  <div className="px-6 py-4 text-sm text-slate-400 italic">No completed pages in this project.</div>
                               )}
                            </div>
                         </div>
                      ))}
                   </div>
                )}
             </div>
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="max-w-lg">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Application Settings</h2>
              
              <div className="mb-6">
                 <label className="block text-sm font-medium text-slate-700 mb-1">Gemini API Key</label>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                       <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                    </div>
                    <input
                      type="password"
                      value={localApiKey}
                      onChange={(e) => setLocalApiKey(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition font-mono text-sm"
                      placeholder="AIzaSy..."
                    />
                 </div>
                 <p className="text-xs text-slate-500 mt-2">
                   This key is stored securely in your account metadata.
                   <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline ml-1">Get a key</a>.
                 </p>
              </div>

              {settingsMsg && (
                <div className={`mt-6 p-3 rounded-lg text-sm ${settingsMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {settingsMsg.text}
                </div>
              )}

              <div className="mt-8">
                <button
                  type="submit"
                  className="px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition shadow-sm"
                >
                  Save Settings
                </button>
              </div>
            </form>
          )}

          {activeTab === 'integrations' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Google Connections</h2>
                  <p className="text-slate-500 text-sm">View saved IDs and real-time account properties.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={refreshGoogleConnections} disabled={isScanning} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {isScanning ? 'Refreshing…' : 'Refresh'}
                  </button>
                </div>
              </div>

              {integrationsMsg && (
                <div className={`mb-4 p-3 rounded-lg text-sm ${integrationsMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                  {integrationsMsg.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border rounded-xl p-6 bg-white">
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center"><svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M6 12h12M9 17h6"/></svg>Google Search Console</h3>
                  <div className="text-sm text-slate-600">Saved Property ID</div>
                  <div className="font-mono text-slate-900 text-sm mt-1">{gscId || '—'}</div>
                  <div className="mt-3 text-xs text-slate-500">Account Properties ({gscOptions.length})</div>
                  <div className="mt-1 max-h-40 overflow-y-auto border border-slate-200 rounded-lg">
                    {gscOptions.length === 0 ? (
                      <div className="p-3 text-xs text-slate-400">No properties detected. Ensure access is granted.</div>
                    ) : (
                      gscOptions.map((p, i) => (
                        <div key={i} className={`px-3 py-2 text-xs ${p === gscId ? 'bg-green-50 text-green-700' : 'text-slate-600'}`}>{p}</div>
                      ))
                    )}
                  </div>
                  {gscId && !gscOptions.includes(gscId) && (
                    <div className="mt-3 text-xs text-amber-700 bg-amber-50 p-2 rounded">Saved ID not found in your account. Verify ownership or update ID.</div>
                  )}
                </div>

                <div className="border rounded-xl p-6 bg-white">
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center"><svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 7h9M5 17h6"/></svg>Google Analytics 4</h3>
                  <div className="text-sm text-slate-600">Saved Measurement ID</div>
                  <div className="font-mono text-slate-900 text-sm mt-1">{ga4Id || '—'}</div>
                  <div className="mt-3 text-xs text-slate-500">Account Measurement IDs ({ga4Options.length})</div>
                  <div className="mt-1 max-h-40 overflow-y-auto border border-slate-200 rounded-lg">
                    {ga4Options.length === 0 ? (
                      <div className="p-3 text-xs text-slate-400">No GA4 streams detected. Ensure you have access.</div>
                    ) : (
                      ga4Options.map((m, i) => (
                        <div key={i} className={`px-3 py-2 text-xs ${m === ga4Id ? 'bg-green-50 text-green-700' : 'text-slate-600'}`}>{m}</div>
                      ))
                    )}
                  </div>
                  {ga4Id && !ga4Options.includes(ga4Id) && (
                    <div className="mt-3 text-xs text-amber-700 bg-amber-50 p-2 rounded">Saved Measurement ID not found. Confirm the correct property and stream.</div>
                  )}
                </div>
              </div>

              <div className="mt-6 text-xs text-slate-500">
                Troubleshooting:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Add your email to OAuth Test Users or verify the consent screen for requested scopes.</li>
                  <li>Confirm GSC property permissions and GA4 admin access.</li>
                  <li>Click Refresh after granting access to update status in real time.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'usage' && (
            <div className="max-w-2xl">
               <h2 className="text-xl font-bold text-slate-800 mb-2">Token Context & Usage</h2>
               <p className="text-slate-500 mb-8 text-sm">Track your session's AI token consumption and model limits.</p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                     <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Session Token Usage</h3>
                     <div className="space-y-3">
                        <div className="flex justify-between items-center">
                           <span className="text-slate-600">Prompt (Input)</span>
                           <span className="font-mono font-bold text-blue-600">{tokenUsage?.promptTokens.toLocaleString() || 0}</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-slate-600">Response (Output)</span>
                           <span className="font-mono font-bold text-green-600">{tokenUsage?.responseTokens.toLocaleString() || 0}</span>
                        </div>
                        <div className="border-t border-slate-200 pt-2 flex justify-between items-center">
                           <span className="font-bold text-slate-800">Total Session Tokens</span>
                           <span className="font-mono font-bold text-purple-600 text-lg">{tokenUsage?.totalTokens.toLocaleString() || 0}</span>
                        </div>
                     </div>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                     <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Model Limits (Gemini 2.5 Flash)</h3>
                     <div className="space-y-3">
                        <div className="flex justify-between items-center">
                           <span className="text-slate-600">Context Window</span>
                           <span className="font-mono font-bold text-slate-800">1,000,000 Tokens</span>
                        </div>
                         <div className="flex justify-between items-center">
                           <span className="text-slate-600">Max Output</span>
                           <span className="font-mono font-bold text-slate-800">8,192 Tokens</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-slate-600">RPM (Free Tier)</span>
                           <span className="font-mono font-bold text-slate-800">15 Requests</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>

      {showPayment && selectedTier && (
        <PaymentModal 
            planId={selectedTier}
            onSuccess={() => handleUpgradeSuccess(selectedTier)}
            onCancel={() => setShowPayment(false)}
        />
      )}
    </div>
  );
};

export default ProfileSettings;
