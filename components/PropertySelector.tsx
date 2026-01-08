import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';

interface Props {
  onConfirm: (payload: { gscId?: string; ga4Id?: string }) => void;
  websiteUrl?: string;
}

const PropertySelector: React.FC<Props> = ({ onConfirm, websiteUrl }) => {
  const [gscOptions, setGscOptions] = useState<string[]>([]);
  const [ga4Options, setGa4Options] = useState<string[]>([]);
  const [gscId, setGscId] = useState<string>('');
  const [ga4Id, setGa4Id] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>('');

  const getProviderToken = async (): Promise<string | undefined> => {
    try {
      const tok = localStorage.getItem('google_provider_token') || undefined;
      if (tok) return tok;
      const { data: { session } } = await supabase.auth.getSession();
      const pt = (session as any)?.provider_token;
      return pt || undefined;
    } catch { return undefined; }
  };

  useEffect(() => {
    const fetchProps = async () => {
      setLoading(true);
      try {
        const token = await getProviderToken();
        if (!token) {
          setMsg('Optional: Connect Google to auto-detect GSC/GA4 properties. You can proceed without this.');
          setGscOptions([]); setGa4Options([]);
          return;
        }
        const gscRes = await fetch('/api/google/gsc-sites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
        const ga4Res = await fetch('/api/google/ga4-streams', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
        const gscJson = await gscRes.json();
        const ga4Json = await ga4Res.json();
        const sites = gscJson?.sites || [];
        const mids = ga4Json?.measurementIds || [];
        setGscOptions(sites);
        setGa4Options(mids);
        if (sites.length === 1) setGscId(sites[0]);
        if (mids.length === 1) setGa4Id(mids[0]);
        // Domain-based auto-select
        try {
          if (websiteUrl) {
            const host = new URL(websiteUrl).hostname.replace(/^www\./, '');
            const match = sites.find((s:string) => s.includes(host));
            if (match) setGscId(match);
          }
        } catch {}
      } finally {
        setLoading(false);
      }
    };
    fetchProps();
  }, []);

  const handleConfirm = async () => {
    setMsg('');
    try {
      if (supabase) {
        await supabase.auth.updateUser({ data: { gsc_property_id: gscId || undefined, ga4_property_id: ga4Id || undefined } });
      }
    } catch {}
    onConfirm({ gscId: gscId || undefined, ga4Id: ga4Id || undefined });
  };

  return (
    <div className="mb-6 bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">Select Properties</h3>
          <p className="text-sm text-slate-600">Use connected Google accounts to tailor analysis.</p>
        </div>
        {loading && <div className="text-xs text-slate-500">Loading…</div>}
      </div>

      {msg && <div className="mt-3 text-xs text-amber-700 bg-amber-50 p-2 rounded">{msg}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="text-sm font-bold text-slate-700 mb-2 block">Google Search Console</label>
          {gscOptions.length === 0 ? (
            <div className="text-xs text-slate-500">No properties found.</div>
          ) : (
            <select value={gscId} onChange={(e) => setGscId(e.target.value)} className="w-full p-2 border rounded">
              <option value="">Skip</option>
              {gscOptions.map((p, i) => <option key={i} value={p}>{p}</option>)}
            </select>
          )}
        </div>
        <div>
          <label className="text-sm font-bold text-slate-700 mb-2 block">Google Analytics 4 (Measurement ID)</label>
          {ga4Options.length === 0 ? (
            <div className="text-xs text-slate-500">No GA4 streams detected.</div>
          ) : (
            <select value={ga4Id} onChange={(e) => setGa4Id(e.target.value)} className="w-full p-2 border rounded">
              <option value="">Skip</option>
              {ga4Options.map((m, i) => <option key={i} value={m}>{m}</option>)}
            </select>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button onClick={handleConfirm} className="px-4 py-2 rounded bg-slate-900 text-white text-sm font-bold hover:bg-slate-800">Confirm Selection</button>
      </div>
    </div>
  );
};

export default PropertySelector;
