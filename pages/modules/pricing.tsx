import React, { useState } from "react";
import PageShell from "../../components/pages/common/PageShell";
import PaymentModal from "../../components/PaymentModal";
import type { PageModule, PageProps } from "../types";

const PricingPage: React.FC<PageProps> = () => {
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isAnnual, setIsAnnual] = useState(false);

  const handleSelectPlan = (plan: any) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    setShowPaymentModal(false);
    setSelectedPlan(null);

    // Refresh the page to update subscription status
    window.location.reload();

    // Show success message
    alert(
      `Successfully subscribed to ${selectedPlan?.name}! Your subscription is now active.`,
    );
  };

  const handleCancel = () => {
    setShowPaymentModal(false);
  };

  // Hardcoded plans since Authorize.net doesn't have Stripe-like pricing API
  const basePlans = [
    {
      id: "free",
      name: "Free Tier",
      price: 0,
      interval: "month",
      description: "For individuals",
      features: [
        "3 Projects included",
        "3 Pages per Domain limit",
        "Bring your own API Key",
        "Basic Analysis capabilities",
      ],
    },
    {
      id: "starter",
      name: "Starter Plan",
      price: isAnnual ? 47.99 : 59.99, // 20% annual discount
      interval: isAnnual ? "year" : "month",
      description: "For growing businesses",
      features: [
        "3-10 Projects allowed",
        "Unlimited Pages per Domain",
        "Advanced Analysis tools",
        "Priority Support access",
      ],
    },
    {
      id: "pro",
      name: "Pro Plan",
      price: isAnnual ? 95.99 : 119.99, // 20% annual discount
      interval: isAnnual ? "year" : "month",
      description: "For agencies",
      features: [
        "10-30 Projects allowed",
        "Unlimited Pages per Domain",
        "White-label Reports capability",
        "Faster Generation Speed",
      ],
    },
  ];

  return (
    <PageShell
      title="Pricing"
      subtitle="Choose the plan that fits your needs."
      seoTitle="Pricing | Autopilot SEO Plans for AI-Powered SEO Automation"
      seoDescription="Choose the right Autopilot SEO pricing plan for your needs. Compare features and find the best AI-powered SEO automation package to scale your website growth and outperform competitors."
    >
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          {/* Billing Toggle */}
          <div className="flex justify-center items-center mb-16">
            <span
              className={`text-sm font-bold ${!isAnnual ? "text-slate-900" : "text-slate-500"}`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="mx-4 relative inline-flex h-8 w-14 items-center rounded-full bg-purple-100 transition-colors focus:outline-none"
            >
              <span
                className={`${isAnnual ? "translate-x-7" : "translate-x-1"} inline-block h-6 w-6 transform rounded-full bg-purple-600 transition-transform`}
              />
            </button>
            <span
              className={`text-sm font-bold ${isAnnual ? "text-slate-900" : "text-slate-500"} flex items-center`}
            >
              Annual
              <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">
                -20%
              </span>
            </span>
          </div>

          {!selectedPlan ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {basePlans.map((plan) => {
                const isPopular = plan.name.includes("Starter");
                return (
                  <div
                    key={plan.id}
                    className={`relative border rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col ${isPopular ? "border-purple-500 ring-1 ring-purple-500 shadow-purple-100" : "border-slate-200"}`}
                  >
                    {isPopular && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-bold mb-2 text-slate-900">
                      {plan.name}
                    </h3>
                    <div className="text-5xl font-bold mb-8 text-slate-900">
                      ${plan.price === 0 ? "0" : plan.price.toFixed(0)}
                      <span className="text-base font-normal text-slate-500">
                        /{plan.interval === "year" ? "yr" : "mo"}
                      </span>
                    </div>

                    <ul className="space-y-4 mb-8 grow">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-slate-600 text-sm"
                        >
                          <svg
                            className="w-5 h-5 text-green-500 mr-3 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() =>
                        plan.price === 0
                          ? alert("Free tier logic would go here (e.g. signup)")
                          : handleSelectPlan(plan)
                      }
                      className={`w-full py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] ${isPopular ? "bg-brand-gradient text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-white hover:bg-slate-800"}`}
                    >
                      {plan.price === 0
                        ? "Get Started Free"
                        : `Upgrade to ${plan.name.replace(" Plan", "")}`}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <button
                onClick={() => setSelectedPlan(null)}
                className="mb-6 text-slate-500 hover:text-purple-600 font-medium flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Plans
              </button>
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
                <div className="mb-8 pb-8 border-b border-slate-100">
                  <span className="text-sm font-bold text-purple-600 uppercase tracking-wide">
                    Selected Plan
                  </span>
                  <h3 className="text-3xl font-bold mt-2 text-slate-900">
                    {selectedPlan.name}
                  </h3>
                  <div className="text-xl text-slate-500 mt-1">
                    ${selectedPlan.price.toFixed(2)} / {selectedPlan.interval}
                  </div>
                </div>

                <p className="text-sm text-slate-600">
                  Checkout and subscription management are handled in the main
                  app flow.
                </p>
              </div>
              <div className="text-center mt-6 text-sm text-slate-400 flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Payments secured by Authorize.net
              </div>
            </div>
          )}

          {showPaymentModal && selectedPlan && (
            <PaymentModal
              planId={selectedPlan.id}
              onSuccess={handlePaymentSuccess}
              onCancel={handleCancel}
            />
          )}
        </div>
      </div>
    </PageShell>
  );
};

const module: PageModule = {
  id: "pricing",
  route: "pricing",
  title: "Pricing",
  render: (props) => <PricingPage {...props} />,
};

export default module;
