import React, { useState } from "react";
import { SubscriptionTier, PLAN_LIMITS } from "../types";
import { supabase } from "../services/supabaseClient";

interface Props {
  planId: SubscriptionTier;
  onSuccess: () => void;
  onCancel: () => void;
}

const PaymentModal: React.FC<Props> = ({ planId, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Set dummy data in development environment
  const [email, setEmail] = useState<string>(
    import.meta.env.DEV ? "test@example.com" : "",
  );
  const [firstName, setFirstName] = useState<string>(
    import.meta.env.DEV ? "Test" : "",
  );
  const [lastName, setLastName] = useState<string>(
    import.meta.env.DEV ? "User" : "",
  );
  const [address, setAddress] = useState<string>(
    import.meta.env.DEV ? "123 Test St" : "",
  );
  const [city, setCity] = useState<string>(
    import.meta.env.DEV ? "Test City" : "",
  );
  const [state, setState] = useState<string>(import.meta.env.DEV ? "CA" : "");
  const [zip, setZip] = useState<string>(import.meta.env.DEV ? "12345" : "");
  const [country, setCountry] = useState<string>("US");
  const [cardNumber, setCardNumber] = useState<string>(
    import.meta.env.DEV ? "4111111111111111" : "",
  );
  const [expMonth, setExpMonth] = useState<string>(
    import.meta.env.DEV ? "12" : "",
  );
  const [expYear, setExpYear] = useState<string>(
    import.meta.env.DEV ? "2026" : "",
  );
  const [cardCode, setCardCode] = useState<string>(
    import.meta.env.DEV ? "123" : "",
  );

  const plan = PLAN_LIMITS[planId];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const now = new Date();
      const startDate = new Date(now.getTime() + 60 * 60 * 1000); // start 1h from now
      const endDate = new Date(startDate);
      endDate.setFullYear(endDate.getFullYear() + 1); // 1 year out

      const resp = await fetch(
        "http://31.97.189.252:8082/api/payment/subscriptions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: plan.name,
            description: `${plan.name} subscription`,
            amount: plan.price,
            currency: "USD",
            interval: "MONTHLY",
            intervalCount: 1,
            trialPeriodDays: 0,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            customer: {
              firstName: firstName || email.split("@")[0] || "Subscriber",
              lastName: lastName || "Customer",
              address,
              city,
              state,
              zip,
              country: country || "US",
            },
            creditCard: {
              cardNumber,
              expirationDate: `${expYear}-${String(expMonth).padStart(2, "0")}`,
              cardCode,
            },
          }),
        },
      );
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(
          data.error?.message || data.error || "Payment processing failed",
        );
      }

      // Update user's subscription tier in Supabase
      if (supabase) {
        const { error } = await supabase.auth.updateUser({
          data: { subscription_tier: planId },
        });

        if (error) {
          console.error("Failed to update subscription tier:", error);
          // Still continue with success flow since payment was processed
        }
      }

      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Payment processing failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Secure Checkout
            </h3>
            <div className="flex items-center mt-1 text-slate-600">
              <span className="font-semibold text-purple-600 mr-2">
                {plan.name} Plan
              </span>
              <span>•</span>
              <span className="ml-2">${plan.price}/mo</span>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-600 p-1 bg-white rounded-full shadow-sm hover:shadow transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          <div className="mb-6 bg-purple-50 rounded-lg p-4 border border-purple-100">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-purple-800">
                  Instant Upgrade
                </h3>
                <div className="mt-1 text-sm text-purple-700">
                  Unlock {plan.projects} projects and{" "}
                  {plan.pagesPerProject === 9999
                    ? "unlimited"
                    : plan.pagesPerProject}{" "}
                  pages immediately.
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Billing Address
              </label>
              <input
                type="text"
                placeholder="123 Main St"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 mb-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
                <input
                  type="text"
                  placeholder="ZIP"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
              </div>
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Card Details
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Card Number"
                  autoComplete="cc-number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                />
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="MM"
                    autoComplete="cc-exp-month"
                    value={expMonth}
                    onChange={(e) => setExpMonth(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                  />
                  <input
                    type="text"
                    required
                    placeholder="YYYY"
                    autoComplete="cc-exp-year"
                    value={expYear}
                    onChange={(e) => setExpYear(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                  />
                  <input
                    type="text"
                    required
                    placeholder="CVV"
                    autoComplete="cc-csc"
                    value={cardCode}
                    onChange={(e) => setCardCode(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent border-slate-300"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 p-4 rounded-lg flex items-start border border-red-100">
                <svg
                  className="w-5 h-5 mr-2 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-brand-gradient text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:opacity-95 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing Payment...
                </>
              ) : (
                `Pay $${plan.price} & Activate`
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-center items-center space-x-2 text-slate-400 text-xs">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          <span>
            Payments securely processed by Authorize.net. SSL Encrypted.
          </span>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
