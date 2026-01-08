/**
 * Page: Changelog
 * Purpose: Product updates
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ChangelogPage: React.FC<PageProps> = () => (
  <PageShell title="Changelog" subtitle="Latest product changes and fixes.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <ul className="space-y-4 text-slate-600">
          <li>2025-11-26 — Footer redesign, categories, sitemap updates.</li>
          <li>2025-11-20 — Routing improvements and guide pages.</li>
        </ul>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'changelog',
  route: 'changelog',
  title: 'Changelog',
  render: (props) => <ChangelogPage {...props} />,
};

export default module;

