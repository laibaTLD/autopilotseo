/**
 * Page: Terms and Conditions
 * Purpose: Display service terms
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const TermsPage: React.FC<PageProps> = () => (
  <PageShell title="Terms of Service" subtitle="Rules and regulations for using Autopilot SEO.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Autopilot SEO ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
                If you do not agree to these Terms, please do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Description of Service</h2>
              <p>
                Autopilot SEO provides SEO automation and analysis tools. We reserve the right to modify, suspend, or discontinue 
                the Service at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. User Accounts</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. 
                You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. User Conduct</h2>
              <p>
                You agree not to use the Service for any unlawful purpose or in any way that interrupts, damages, or impairs the Service. 
                Prohibited activities include, but are not limited to, scraping, data mining, or transmitting viruses/malware.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Intellectual Property</h2>
              <p>
                The Service and its original content, features, and functionality are owned by Autopilot SEO and are protected by international 
                copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Limitation of Liability</h2>
              <p>
                In no event shall Autopilot SEO, its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, 
                incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other 
                intangible losses, resulting from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Changes to Terms</h2>
              <p>
                We reserve the right to replace or modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page. 
                Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at support@autopilotseo.com.
              </p>
            </section>

            <p className="text-sm text-slate-500 mt-8">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'terms',
  route: 'terms',
  title: 'Terms of Service',
  render: (props) => <TermsPage {...props} />,
};

export default module;

