/**
 * Page: Contact
 * Purpose: Provide contact options
 * Props: PageProps
 * Dependencies: PageShell
 */
import React from 'react';
import PageShell from '../../components/pages/common/PageShell';
import type { PageModule, PageProps } from '../types';

const ContactPage: React.FC<PageProps> = ({ onSignIn }) => {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Autopilot SEO',
    description: 'Need help or support? Contact Autopilot SEO for questions about onboarding, pricing, partnerships, and technical issues.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'hello@autopilotseo.com',
      telephone: '+1-555-123-4567',
      areaServed: 'Worldwide',
      availableLanguage: ['English']
    }
  };
  return (
  <PageShell title="Contact" subtitle="Reach the Autopilot SEO team." seoTitle="Contact Autopilot SEO | Get Help, Support & Product Information" seoDescription="Need help or have questions about Autopilot SEO? Contact our support team today. Were here to assist with onboarding, pricing, technical issues, and anything you need to grow with AI-powered SEO." schema={contactSchema}>
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="space-y-4">
          <input aria-label="Your email" placeholder="you@example.com" className="w-full border border-slate-200 rounded-xl px-4 py-3" id="contact-email" />
          <input aria-label="Your name" placeholder="Your name" className="w-full border border-slate-200 rounded-xl px-4 py-3" id="contact-name" />
          <textarea aria-label="Message" placeholder="How can we help?" className="w-full border border-slate-200 rounded-xl px-4 py-3 h-32" id="contact-message" />
          <div className="flex gap-3">
            <button onClick={async () => { const email = (document.getElementById('contact-email') as HTMLInputElement)?.value || ''; const name = (document.getElementById('contact-name') as HTMLInputElement)?.value || ''; const message = (document.getElementById('contact-message') as HTMLTextAreaElement)?.value || ''; const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && name && message; if (!valid) { alert('Please complete all fields with a valid email'); return; } const res = await fetch('/api/contact-submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, name, message }) }); await fetch('/api/metrics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'contact_submit', ok: res.ok }) }); if (res.ok) { alert('Thanks! Check your inbox for a confirmation.'); } else { alert('Submission failed'); } }} className="bg-brand-gradient text-white px-6 py-3 rounded-full font-bold">Send</button>
            <button onClick={onSignIn} className="px-6 py-3 rounded-full border border-slate-200 font-bold">Sign In</button>
          </div>
        </div>
        
      </div>
    </div>
  </PageShell>
  );
};

const module: PageModule = {
  id: 'contact',
  route: 'contact',
  title: 'Contact',
  render: (props) => <ContactPage {...props} />,
};

export default module;
