/**
 * Page: API Docs
 * Purpose: Developer documentation overview
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ApiDocsPage: React.FC<PageProps> = () => (
  <PageShell title="API Documentation" subtitle="Overview of developer endpoints.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="prose prose-slate">
          <p>Authentication and endpoints will be documented here.</p>
        </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'api-docs',
  route: 'api-docs',
  title: 'API Docs',
  render: (props) => <ApiDocsPage {...props} />,
};

export default module;

