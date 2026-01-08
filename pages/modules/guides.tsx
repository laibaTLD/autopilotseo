import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const GuidesPage: React.FC<PageProps> = ({ navigateTo }) => {
  const guidesSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Guides',
    description: 'Step-by-step playbooks for programmatic SEO and content automation.',
  };
  return (
  <PageShell title="Guides" subtitle="Step-by-step playbooks." seoTitle="Autopilot SEO Guides" seoDescription="Practical playbooks for programmatic SEO and AI content workflows." schema={guidesSchema}>
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { t: 'Programmatic SEO vs Manual SEO', to: 'guides/programmatic-seo-vs-manual-seo' },
            { t: 'How to Scale Content Marketing With AI', to: 'guides/how-to-scale-content-marketing-with-ai' },
            { t: 'Local SEO Ranking Factors Guide', to: 'guides/local-seo-ranking-factors-guide' }
          ].map((g,i)=> (
            <div key={i} className="p-6 bg白 rounded-xl border border-slate-200">
              <div className="font-bold text-slate-900 mb-2">{g.t}</div>
              <button onClick={() => navigateTo(g.to)} className="text-purple-600 text-sm font-semibold">Open →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </PageShell>
  );
};

const module: PageModule = {
  id: 'guides',
  route: 'guides',
  title: 'Guides',
  render: (props) => <GuidesPage {...props} />,
};

export default module;
