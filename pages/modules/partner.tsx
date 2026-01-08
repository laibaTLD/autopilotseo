import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const PartnerPage: React.FC<PageProps> = ({ onGetStarted }) => (
  <PageShell title="Partner Program" subtitle="Grow with Autopilot SEO.">
    <div className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{t:'Revenue Share',d:'Earn generous commissions with transparent tiers.'},{t:'Co‑Marketing',d:'Featured case studies and joint webinars.'},{t:'Priority Support',d:'Solution engineering and dedicated Slack.'}].map((c,i)=> (
            <div key={i} className="p-6 bg-white rounded-2xl border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-3">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div className="font-bold text-slate-900 mb-1">{c.t}</div>
              <div className="text-slate-600 text-sm">{c.d}</div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button onClick={onGetStarted} className="bg-brand-gradient text-white px-8 py-3 rounded-full font-bold">Apply to Partner</button>
        </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'partner',
  route: 'partner',
  title: 'Partner Program',
  render: (props) => <PartnerPage {...props} />,
};

export default module;
