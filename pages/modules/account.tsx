import React, { useState } from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const AccountPage: React.FC<PageProps> = () => {
  const [email, setEmail] = useState('');
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/get-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setSubscription(data.subscription);
      if (!data.subscription) setMessage('No active subscription found for this email.');
    } catch (err) {
      setMessage('Error fetching subscription.');
    }
    setLoading(false);
  };

  const handleManage = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setMessage('Could not create portal session.');
      }
    } catch (err) {
      setMessage('Error connecting to server.');
    }
    setLoading(false);
  };

  return (
    <PageShell title="My Account" subtitle="Manage your subscription." seoTitle="Account - Autopilot SEO" seoDescription="Manage your subscription and billing.">
      <div className="py-24 bg-white">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">Subscription Status</h2>
            
            {!subscription ? (
              <form onSubmit={handleCheck} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Enter your email to find your subscription</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none"
                    placeholder="you@example.com"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-purple-600 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Checking...' : 'Check Status'}
                </button>
                {message && <p className="text-center text-slate-500 text-sm mt-4">{message}</p>}
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div>
                    <div className="text-sm text-slate-500">Current Plan</div>
                    <div className="font-bold text-lg text-slate-900 capitalize">
                       {subscription.items?.data[0]?.price?.product?.name || 'Subscription'}
                    </div>
                    <div className="text-xs text-slate-400">
                       ${(subscription.items?.data[0]?.price?.unit_amount / 100).toFixed(2)} / {subscription.items?.data[0]?.price?.recurring?.interval}
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${subscription.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {subscription.status}
                  </div>
                </div>
                
                <div className="text-center">
                  <p className="text-slate-500 text-sm mb-4">Need to change your plan or update payment method?</p>
                  <button 
                    onClick={handleManage}
                    disabled={loading}
                    className="px-6 py-3 bg-brand-gradient text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-purple-600/20"
                  >
                    Manage Subscription
                  </button>
                </div>
                
                <button onClick={() => { setSubscription(null); setMessage(''); }} className="w-full text-slate-400 text-sm hover:text-slate-600">
                  Check another email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: 'account',
  route: 'account',
  title: 'Account',
  render: (props) => <AccountPage {...props} />,
};

export default module;
