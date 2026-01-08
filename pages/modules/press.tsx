import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const PressPage: React.FC<PageProps> = () => (
  <PageShell title="Press" subtitle="News and releases.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <ul className="space-y-4 text-slate-600">
          <li>Autopilot SEO launches competitive analysis module.</li>
          <li>Programmatic content generation toolkit v2 released.</li>
        </ul>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'press',
  route: 'press',
  title: 'Press',
  render: (props) => <PressPage {...props} />,
};

export default module;

