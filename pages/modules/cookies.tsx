/**
 * Page: Cookies
 * Purpose: Explain cookie usage
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const CookiesPage: React.FC<PageProps> = () => (
  <PageShell title="Cookie Policy" subtitle="How we use cookies to improve your experience.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
          <p>This site uses cookies to personalize content and analyze performance.</p>
        </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'cookies',
  route: 'cookies',
  title: 'Cookie Policy',
  render: (props) => <CookiesPage {...props} />,
};

export default module;

