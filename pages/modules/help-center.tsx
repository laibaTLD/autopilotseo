import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const HelpCenterPage: React.FC<PageProps> = ({ navigateTo }) => {
  const hcSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Help Center',
    description: 'Guides, troubleshooting resources, and support options for Autopilot SEO.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Getting Started' },
        { '@type': 'ListItem', position: 2, name: 'Programmatic SEO Basics' },
        { '@type': 'ListItem', position: 3, name: 'Local SEO Ranking Factors' }
      ]
    }
  };
  return (
  <PageShell title="Help Center" subtitle="Guides and troubleshooting resources." seoTitle="Autopilot SEO Help Center" seoDescription="Find guides, troubleshoot issues, and access support options." schema={hcSchema}>
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { t: 'Getting Started', to: 'guides/how-to-scale-content-marketing-with-ai' },
            { t: 'Programmatic SEO Basics', to: 'guides/programmatic-seo-vs-manual-seo' },
            { t: 'Local SEO Ranking Factors', to: 'guides/local-seo-ranking-factors-guide' }
          ].map((g,i)=> (
            <div key={i} className="p-6 bg白 rounded-xl border border-slate-200">
              <div className="font-bold text-slate-900 mb-2">{g.t}</div>
              <button onClick={() => navigateTo(g.to)} className="text-purple-600 text-sm font-semibold">Read →</button>
            </div>
          ))}
        </div>
        <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200 text-sm">
          Need help fast? Visit <button onClick={() => navigateTo('faqs')} className="text-purple-600 font-semibold">FAQs</button> or <button onClick={() => navigateTo('contact')} className="text-purple-600 font-semibold">contact support</button>.
        </div>
      </div>
    </div>
  </PageShell>
  );
};

const module: PageModule = {
  id: 'help-center',
  route: 'help-center',
  title: 'Help Center',
  render: (props) => <HelpCenterPage {...props} />,
};

export default module;
