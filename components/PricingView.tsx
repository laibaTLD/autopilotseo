

import React, { useState } from 'react';
import { PLAN_LIMITS, SubscriptionTier } from '../types';
import { supabase } from '../services/supabaseClient';
import PaymentModal from './PaymentModal';

interface Props {
  onSelectPlan: (tier: SubscriptionTier) => void;
  currentTier?: SubscriptionTier;
  onBack: () => void;
}

const PricingView: React.FC<Props> = ({ onSelectPlan, currentTier = 'free', onBack }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const annualDiscount = 0.2; // 20% off billed annually

  const handlePlanClick = async (tier: SubscriptionTier) => {
    // 1. Check if user is logged in
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
        // Not logged in? Redirect to Auth with plan context (handled by parent logic)
        onSelectPlan(tier); 
        return;
    }

    // 2. Logged in logic
    if (tier === 'free') {
        // If selecting free, just update (downgrade or confirm)
        if (currentTier !== 'free') {
           if(confirm("Are you sure you want to downgrade to the Free plan?")) {
              handleSuccess(tier);
           }
        } else {
           alert("You are already on the Free plan.");
        }
    } else {
        // Paid plan -> Open Payment Modal
        setSelectedTier(tier);
        setShowPayment(true);
    }
  };

  const handleSuccess = async (tier: SubscriptionTier) => {
      if (supabase) {
          try {
              // Update user metadata in Supabase
              const { error } = await supabase.auth.updateUser({
                  data: { subscription_tier: tier }
              });
              if (error) throw error;
              alert(`Successfully updated your plan to ${PLAN_LIMITS[tier].name}!`);
          } catch (e: any) {
              console.error("Failed to update subscription tier", e);
              alert("Failed to update plan. Please contact support.");
          }
      }
      setShowPayment(false);
  };
  
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-4 animate-fade-in relative">
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="mb-8 flex items-center text-slate-500 hover:text-purple-600 transition">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Home
        </button>

        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-purple-600 font-bold tracking-wide uppercase text-sm mb-3">Simple Pricing</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Choose Your Growth Plan</h1>
          <p className="text-xl text-slate-500">Scale your SEO operations with plans designed for every stage of business.</p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-full border border-slate-200 shadow-sm overflow-hidden">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 text-sm font-semibold ${billingCycle === 'monthly' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 text-sm font-semibold ${billingCycle === 'annual' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Annually (20% off)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Tier */}
          <div className={`bg-white rounded-2xl shadow-lg border p-8 flex flex-col relative ${currentTier === 'free' ? 'border-purple-500 ring-2 ring-purple-100' : 'border-slate-200'}`}>
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900">Free</h3>
              <div className="flex items-baseline mt-4">
                <span className="text-4xl font-extrabold text-slate-900">$0</span>
                <span className="text-slate-500 ml-1">/mo</span>
              </div>
              <p className="text-sm text-slate-500 mt-2">Perfect for trying out Autopilot SEO.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                3 Projects
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                3 Pages per Domain
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Bring your own API Key
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Basic Analysis
              </li>
            </ul>

            <button 
              onClick={() => handlePlanClick('free')}
              disabled={currentTier === 'free'}
              className={`w-full py-3 rounded-xl font-bold transition-all ${currentTier === 'free' ? 'bg-slate-100 text-slate-400 cursor-default' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
            >
              {currentTier === 'free' ? 'Current Plan' : 'Proceed to Checkout'}
            </button>
          </div>

          {/* Starter Tier */}
          <div className={`bg-white rounded-2xl shadow-xl border p-8 flex flex-col relative transform hover:-translate-y-2 transition-transform duration-300 ${currentTier === 'starter' ? 'border-purple-500 ring-2 ring-purple-100' : 'border-purple-100'}`}>
              <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">POPULAR</div>
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">Starter</h3>
              <div className="flex items-baseline mt-4">
                <span className="text-4xl font-extrabold text-slate-900">${billingCycle === 'monthly' ? PLAN_LIMITS.starter.price : Math.round(PLAN_LIMITS.starter.price * (1 - annualDiscount))}</span>
                <span className="text-slate-500 ml-1">/mo</span>
              </div>
              {billingCycle === 'annual' && (
                <div className="text-xs text-slate-500">Billed annually • ${PLAN_LIMITS.starter.price * 12} → ${Math.round(PLAN_LIMITS.starter.price * 12 * (1 - annualDiscount))}</div>
              )}
              <p className="text-sm text-slate-500 mt-2">For growing local businesses.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                3–10 Projects
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Unlimited Pages per Domain
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Advanced Analysis
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Priority Support
              </li>
            </ul>

            <button 
              onClick={() => handlePlanClick('starter')}
              disabled={currentTier === 'starter'}
              className={`w-full py-3 rounded-xl font-bold transition-all ${currentTier === 'starter' ? 'bg-slate-100 text-slate-400 cursor-default' : 'bg-brand-gradient text-white hover:opacity-90'}`}
            >
              {currentTier === 'starter' ? 'Current Plan' : 'Proceed to Checkout'}
            </button>
          </div>

          {/* Pro Tier */}
          <div className={`bg-white rounded-2xl shadow-lg border p-8 flex flex-col relative ${currentTier === 'pro' ? 'border-purple-500 ring-2 ring-purple-100' : 'border-slate-200'}`}>
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">Pro Agency</h3>
              <div className="flex items-baseline mt-4">
                <span className="text-4xl font-extrabold text-slate-900">${billingCycle === 'monthly' ? PLAN_LIMITS.pro.price : Math.round(PLAN_LIMITS.pro.price * (1 - annualDiscount))}</span>
                <span className="text-slate-500 ml-1">/mo</span>
              </div>
              {billingCycle === 'annual' && (
                <div className="text-xs text-slate-500">Billed annually • ${PLAN_LIMITS.pro.price * 12} → ${Math.round(PLAN_LIMITS.pro.price * 12 * (1 - annualDiscount))}</div>
              )}
              <p className="text-sm text-slate-500 mt-2">Power users and agencies.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                10–30 Projects
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Unlimited Pages per Domain
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                White-label Reports
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Faster Generation Speed
              </li>
            </ul>

            <button 
              onClick={() => handlePlanClick('pro')}
              disabled={currentTier === 'pro'}
              className={`w-full py-3 rounded-xl font-bold transition-all ${currentTier === 'pro' ? 'bg-slate-100 text-slate-400 cursor-default' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
            >
              {currentTier === 'pro' ? 'Current Plan' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-16 bg-slate-100 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Need more than {PLAN_LIMITS.pro.projects} projects?</h3>
            <p className="text-slate-600 mb-6">Contact our team for Enterprise solutions and custom volume pricing.</p>
            <button onClick={() => window.location.href = 'mailto:sales@autopilotseo.com'} className="px-6 py-2 bg-white border border-slate-300 rounded-lg font-bold text-slate-700 hover:bg-slate-50 transition">
                Contact Sales
            </button>
        </div>

        {showPayment && selectedTier && (
            <PaymentModal 
                planId={selectedTier} 
                onSuccess={() => handleSuccess(selectedTier!)}
                onCancel={() => setShowPayment(false)}
            />
        )}
      </div>
    </div>
  );
};

export default PricingView;
