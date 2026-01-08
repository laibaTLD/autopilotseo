import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const TutorialsPage: React.FC<PageProps> = ({ navigateTo }) => (
  <PageShell title="Tutorials" subtitle="Step‑by‑step playbooks to grow faster.">
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { t: 'Build High‑Converting Alternative Pages', to: 'alternative/build-high-converting-alternative-pages' },
            { t: 'Master Best‑Of Listicles', to: 'bestof/build-high-converting-bestof-pages' },
            { t: 'FAQ Schema Implementation', to: 'technical-seo/how-to-implement-faq-schema' }
          ].map((g,i)=> (
            <div key={i} className="p-6 bg-white rounded-xl border border-slate-200">
              <div className="font-bold text-slate-900 mb-2">{g.t}</div>
              <button onClick={() => navigateTo(g.to)} className="text-purple-600 text-sm font-semibold">Open →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'tutorials',
  route: 'tutorials',
  title: 'Tutorials',
  render: (props) => <TutorialsPage {...props} />,
};

export default module;
