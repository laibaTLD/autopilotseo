/**
 * Page: Sitemap
 * Purpose: Human-readable sitemap listing hubs
 * Props: PageProps
 * Dependencies: PageShell, ROUTES
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import { ROUTES } from '../routes';
import type { PageModule, PageProps } from '../types';

const SitemapPage: React.FC<PageProps> = ({ navigateTo }) => (
  <PageShell title="Sitemap" subtitle="Browse all hubs and primary pages.">
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(ROUTES.categories).map(([key, cat]) => (
            <div key={key} className="p-6 bg-white rounded-xl border border-slate-200">
              <div className="font-bold text-slate-900 mb-3">{cat.title}</div>
              <ul className="space-y-2">
                {cat.items.map((it) => (
                  <li key={it.id}><button onClick={() => navigateTo(it.slug)} className="text-slate-600 hover:text-purple-600 text-sm text-left">{it.title}</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'sitemap',
  route: 'sitemap',
  title: 'Sitemap',
  render: (props) => <SitemapPage {...props} />,
};

export default module;

