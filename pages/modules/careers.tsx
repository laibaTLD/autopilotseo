import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const CareersPage: React.FC<PageProps> = () => (
  <PageShell title="Careers" subtitle="Join the Autopilot SEO team.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <ul className="space-y-4 text-slate-600">
          <li>Frontend Engineer — Remote</li>
          <li>SEO Strategist — Remote</li>
          <li>Product Designer — Remote</li>
        </ul>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'careers',
  route: 'careers',
  title: 'Careers',
  render: (props) => <CareersPage {...props} />,
};

export default module;

