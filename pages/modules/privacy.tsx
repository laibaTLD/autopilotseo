/**
 * Page: Privacy Policy
 * Purpose: Show data privacy policy
 * Props: PageProps (navigateTo, onGetStarted, onSignIn, currentView)
 * Dependencies: components/pages/common/PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const PrivacyPage: React.FC<PageProps> = () => (
  <PageShell title="Privacy Policy" subtitle="Our commitment to protecting your data and privacy.">
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                Welcome to Autopilot SEO. We value your privacy and are committed to protecting your personal data. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
                and use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
              <p className="mb-4">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Information:</strong> Name, email address, and other contact details when you register or contact us.</li>
                <li><strong>Account Credentials:</strong> Passwords and other security information for authentication and access.</li>
                <li><strong>Payment Information:</strong> Credit card details and billing address (processed securely by our payment processors).</li>
                <li><strong>Usage Data:</strong> Information about how you interact with our services, including IP address, browser type, and access times.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use the collected information for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To provide, maintain, and improve our services.</li>
                <li>To process transactions and send related information.</li>
                <li>To send administrative information, such as updates, security alerts, and support messages.</li>
                <li>To respond to your comments, questions, and customer service requests.</li>
                <li>To monitor and analyze trends, usage, and activities in connection with our services.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Google User Data</h2>
              <p>
                If you choose to sign in using your Google account, we access your Google user data (specifically your name, email, and profile picture) 
                solely for the purpose of authentication and account creation. We do not share this data with third parties except as necessary to provide 
                the service (e.g., database hosting) or as required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, 
                disclosure, or destruction. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at support@autopilotseo.com.
              </p>
            </section>

            <p className="text-sm text-slate-500 mt-8">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
      </div>
    </div>
  </PageShell>
);

const module: PageModule = {
  id: 'privacy',
  route: 'privacy',
  title: 'Privacy Policy',
  render: (props) => <PrivacyPage {...props} />,
};

export default module;

