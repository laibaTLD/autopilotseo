import React, { useState, useCallback, useEffect, Suspense, lazy } from "react";
import { useLocation, useNavigate, Routes, Route } from "react-router-dom";
import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import SEO from "./components/SEO";
import {
  AppState,
  BusinessInfo,
  MarketAnalysisResult,
  GeneratedPage,
  PagePlan,
  SubscriptionTier,
  PLAN_LIMITS,
} from "./types";
import {
  performFullAnalysis,
  generatePageHtml,
  refinePageHtml,
  restructurePageHtml,
  optimizePageSeo,
} from "./services/geminiService";
import { supabase, APP_BASE_URL } from "./services/supabaseClient";

// Lazy Load Components
const InputForm = lazy(() => import("./components/InputForm"));
const AnalysisView = lazy(() => import("./components/AnalysisView"));
const WebsitePreview = lazy(() => import("./components/WebsitePreview"));
const AuthScreen = lazy(() => import("./components/AuthScreen"));
const LandingPage = lazy(() => import("./components/LandingPage"));
const ProfileSettings = lazy(() => import("./components/ProfileSettings"));
const ApiKeyModal = lazy(() => import("./components/ApiKeyModal"));
const GoogleServicesConnect = lazy(
  () => import("./components/GoogleServicesConnect"),
);
const PricingView = lazy(() => import("./components/PricingView"));

// Helper to handle navigation safely in sandboxed environments
const safePushState = (path: string) => {
  try {
    window.history.pushState({}, "", path);
  } catch (e) {
    // Silently ignore navigation errors in sandboxed environments (e.g. blobs, iframes)
  }
};

const safeReplaceState = (path: string) => {
  try {
    window.history.replaceState({}, "", path);
  } catch (e) {
    // Silently ignore navigation errors in sandboxed environments
  }
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen bg-slate-50">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
  </div>
);

const App: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // SEO configuration based on current route
  const getSEOConfig = () => {
    const path = location.pathname;

    if (path === "/" || path === "") {
      return {
        title: "Grow Your Website SEO With AI Automation - Autopilot SEO",
        description:
          "Autopilot SEO Is an AI Powered Agent.Want to grow your website in a Seconds choose Autopilot SEO and enhance your website progress.",
        keywords:
          "AI SEO automation, programmatic SEO, keyword research, content optimization, on-page SEO, SEO automation platform",
      };
    }

    if (path.includes("/dashboard")) {
      return {
        title: "Dashboard - AutoPilot SEO",
        description:
          "Access your SEO dashboard to analyze your website, generate optimized content, and track your SEO performance.",
        keywords:
          "SEO dashboard, website analysis, SEO tracking, performance metrics",
      };
    }

    if (path.includes("/about-us")) {
      return {
        title: "About Autopilot SEO",
        description:
          "Our Mission Boost website progress and build a strong SEO Strategies in a seconds. helping small teams compete with big brands using AI-powered programmatic SEO.",
        keywords:
          "about autopilot seo, mission, programmatic SEO, AI SEO, small business SEO",
      };
    }

    if (path.includes("/reviews")) {
      return {
        title: "Autopilot SEO - Read Our Beloved & Satisfied Clients Reviews",
        description:
          "Want to read our beloved & satisfied clients' reviews? Visit our reviews page to learn about their experiences with Autopilot SEO",
        keywords:
          "autopilot seo reviews, client reviews, customer testimonials, satisfied clients",
      };
    }

    if (path.includes("/contact")) {
      return {
        title: "Contact Us - Reach Out for Help and Support - Autopilot SEO",
        description:
          "Need help or support? Don't hesitate to contact us! We are here to answer your questions and provide the assistance you need.",
        keywords:
          "contact autopilot seo, help support, customer service, assistance",
      };
    }

    if (path.includes("/blogs")) {
      return {
        title: "Read Autopilot SEO Blogs Now and follow Update Trends",
        description:
          "Autopilot Blogs Related Updated SEO Trends and Follow each Step How SEO Works. You must Read our Blogs Now and get information how autopilot SEO Work.",
        keywords:
          "autopilot seo blogs, SEO trends, SEO how to, blog updates, SEO strategies",
      };
    }

    if (path.includes("/pricing")) {
      return {
        title: "Pricing | Autopilot SEO",
        description:
          "Autopilot SEO Pricing Choose a plan need your requirements!",
        keywords:
          "autopilot seo pricing, pricing plans, SEO costs, subscription plans",
      };
    }

    if (path.includes("/profile")) {
      return {
        title: "Profile Settings - AutoPilot SEO",
        description:
          "Manage your AutoPilot SEO profile, update your settings, and connect your Google services for better SEO insights.",
        keywords:
          "profile settings, account management, SEO settings, Google integration",
      };
    }

    // Default for other routes
    return {
      title: "AutoPilot SEO - AI-Powered SEO Optimization",
      description:
        "Automatically optimize your website for search engines with AI-powered SEO tools. Get better rankings, more traffic, and higher conversions.",
      keywords:
        "SEO optimization, AI SEO, search engine optimization, website optimization, SEO tools",
    };
  };

  const [state, setState] = useState<AppState>({
    user: null,
    step: "landing", // Initial state is Landing Page
    businessInfo: null,
    analysis: null,
    generatedPages: [],
    activePreviewSlug: null,
    tokenUsage: { promptTokens: 0, responseTokens: 0, totalTokens: 0 },
  });

  const [landingView, setLandingView] = useState("home");
  const [isLoading, setIsLoading] = useState(false);
  const [savedProjects, setSavedProjects] = useState<any[]>([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authPending, setAuthPending] = useState(false);
  const [popupPhase, setPopupPhase] = useState<
    "idle" | "connecting" | "success" | "error"
  >("idle");
  const [popupClosing, setPopupClosing] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isProcessingAuth, setIsProcessingAuth] = useState(false);

  // API Key Management
  const [geminiApiKey, setGeminiApiKey] = useState<string>("");
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [pendingAnalysis, setPendingAnalysis] = useState<{
    info: BusinessInfo;
    lat: number | null;
    lng: number | null;
  } | null>(null);

  // Shared Page View State
  const [sharedPageHtml, setSharedPageHtml] = useState<string | null>(null);

  // Slugs that should never be generated/rendered as pages
  const BLOCKED_SLUGS = ["autopilotseo-io-vs-autopilot-seo-ai"];

  // Compute popup/auth redirect flags early so hooks below can reference them safely
  const isPopup =
    typeof window !== "undefined" && window.opener && window.opener !== window;
  const isAuthRedirect =
    typeof window !== "undefined" &&
    window.location.hash &&
    window.location.hash.includes("access_token");

  useEffect(() => {
    const gaId = (import.meta as any)?.env?.VITE_GA_ID;
    if (!gaId) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(s);
    (window as any).dataLayer = (window as any).dataLayer || [];
    const gtag = function () {
      (window as any).dataLayer.push(arguments);
    } as any;
    gtag("js", new Date());
    gtag("config", gaId);
  }, []);

  useEffect(() => {
    const run = async () => {
      if (!isPopup || !supabase) return;
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          try {
            if (window.opener)
              window.opener.postMessage({ type: "oauth_complete" }, "*");
          } catch {}
          setPopupPhase("success");
          try {
            fetch("/api/metrics", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ type: "popup_already_logged_in" }),
            });
          } catch {}
          setTimeout(() => {
            setPopupClosing(true);
          }, 1400);
          setTimeout(() => {
            try {
              window.close();
            } catch {}
          }, 2000);
        } else {
          setPopupPhase("connecting");
        }
      } catch {
        setPopupPhase("connecting");
      }
    };
    run();
  }, [isPopup, supabase]);

  // Track tab visibility to prevent auth redirects on tab switches
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    try {
      const origin = window.location.origin || "";
      if (origin !== APP_BASE_URL) {
        console.warn(
          `[Guard] Non-production origin detected: ${origin}. Expected: ${APP_BASE_URL}`,
        );
      }
      const hasLocalhost = /localhost|127\.0\.0\.1/i.test(
        document.documentElement.innerHTML,
      );
      if (hasLocalhost) {
        console.warn("[Guard] Localhost reference detected in rendered HTML");
      }
    } catch {}
  }, []);

  // Helper function to check if a path should be preserved on refresh
  const shouldPreservePath = (path: string): boolean => {
    const preservePaths = [
      "/services",
      "/features",
      "/about-us",
      "/pricing",
      "/reviews",
      "/blogs",
      "/tools",
      "/help-center",
      "/faqs",
      "/contact",
      "/privacy",
      "/terms",
      "/cookies",
      "/status",
      "/api-docs",
      "/changelog",
      "/sitemap",
      "/partner",
      "/tutorials",
      "/careers",
      "/press",
    ];

    // Check exact matches
    if (preservePaths.includes(path)) return true;

    // Check if path starts with any preserve path (for nested routes)
    return preservePaths.some((p) => path.startsWith(p + "/"));
  };

  // --- ROUTING LOGIC ---
  useEffect(() => {
    const handleUrlChange = async () => {
      const path = location.pathname || "/";
      const view = path.substring(1); // remove leading slash e.g. 'about'

      if (path.startsWith("/share/")) {
        // Handle Shared Page View: /share/:projectId/:slug
        const parts = path.split("/");
        if (parts.length >= 4 && supabase) {
          const projectId = parts[2];
          const slug = parts[3];
          // Do not render blocked slugs via secure share links
          if (BLOCKED_SLUGS.includes(slug)) {
            setSharedPageHtml("<h1>Page not available.</h1>");
            setState((prev) => ({ ...prev, step: "shared_view" as any }));
            return;
          }
          let allow = false;
          try {
            const params = new URLSearchParams(window.location.search || "");
            const t = params.get("t");
            if (t) {
              const ts = parseInt(t, 10);
              if (!isNaN(ts)) {
                const ageMs = Date.now() - ts;
                allow = ageMs < 15 * 60 * 1000;
              }
            }
          } catch {}
          if (!allow) {
            setSharedPageHtml(
              '<div class="p-8"><h1 class="text-2xl">Preview expired</h1><p>Request a new preview link.</p></div>',
            );
            setState((prev) => ({ ...prev, step: "shared_view" as any }));
            return;
          }
          setIsLoading(true);
          try {
            const { data, error } = await supabase
              .from("projects")
              .select("generated_pages")
              .eq("id", projectId)
              .single();

            if (data && data.generated_pages) {
              const page = data.generated_pages.find(
                (p: any) => p.slug === slug,
              );
              if (page && page.htmlContent) {
                setSharedPageHtml(page.htmlContent);
                setState((prev) => ({ ...prev, step: "shared_view" as any }));
              } else {
                setSharedPageHtml(
                  "<h1>Page not found or not yet generated.</h1>",
                );
                setState((prev) => ({ ...prev, step: "shared_view" as any }));
              }
            } else {
              setSharedPageHtml("<h1>Project not found.</h1>");
              setState((prev) => ({ ...prev, step: "shared_view" as any }));
            }
          } catch (e) {
            console.error("Error loading shared page", e);
            setSharedPageHtml("<h1>Error loading page.</h1>");
            setState((prev) => ({ ...prev, step: "shared_view" as any }));
          } finally {
            setIsLoading(false);
          }
          return; // Stop further routing
        }
      }

      // Redirect legacy paths to canonical ones
      if (path === "/blog") {
        navigate("/resources", { replace: true });
        return;
      }

      // Redirect /home to / for SEO consistency
      if (path === "/home") {
        navigate("/", { replace: true });
        return;
      }

      if (path === "/" || path === "") {
        setState((prev) => ({ ...prev, step: "landing" }));
        setLandingView("home");
      } else if (path === "/dashboard" || path === "/new-project") {
        setState((prev) => ({ ...prev, step: "input" }));
      } else if (path === "/profile") {
        setState((prev) => ({ ...prev, step: "profile" }));
      } else if (path === "/sign-in") {
        setState((prev) => ({ ...prev, step: "auth" }));
      } else if (shouldPreservePath(path)) {
        // Preserve internal pages on refresh
        setState((prev) => ({ ...prev, step: "landing" }));

        // Special handling for feature detail pages
        if (path.startsWith("/features/") && path !== "/features") {
          setLandingView("features-detail");
        } else {
          setLandingView(view);
        }
      } else {
        // If path is something else (e.g. /guides/..., /company/...), treat it as a landing page view
        setState((prev) => ({ ...prev, step: "landing" }));
        setLandingView(view);
      }
    };

    // Run on initial mount and whenever the location changes
    handleUrlChange();
  }, [location.pathname, navigate, supabase]);

  const routerNavigate = (path: string, step: string, view?: string) => {
    navigate(path);
    setState((prev) => ({ ...prev, step: step as any }));
    if (view && step === "landing") {
      setLandingView(view);
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    // 1. Force Close Modal on Excluded Pages (Immediate UI Fix)
    const excludedSteps = ["landing", "auth", "shared_view", "pricing"];
    if (excludedSteps.includes(state.step as string)) {
      setShowApiKeyModal(false);
    }

    // 2. Load API key logic
    if (state.user) {
      // Try Cloud Metadata
      const metaKey = state.user.user_metadata?.gemini_api_key;
      if (metaKey) {
        setGeminiApiKey(metaKey);
        setShowApiKeyModal(false); // Key found, ensure closed
        return;
      }
      // Try Local Storage
      const localUserKey = localStorage.getItem(
        `gemini_api_key_${state.user.id}`,
      );
      if (localUserKey) {
        setGeminiApiKey(localUserKey);
        setShowApiKeyModal(false); // Key found, ensure closed
        return;
      }
    }

    // 3. Fallback to global/legacy key
    const globalKey = localStorage.getItem("gemini_api_key");
    if (globalKey) {
      setGeminiApiKey(globalKey);
      setShowApiKeyModal(false); // Key found, ensure closed
    } else {
      // Prompt for API Key on startup ONLY if not on sensitive pages
      // Re-check exclusion here to be safe
      if (!excludedSteps.includes(state.step as string) && !geminiApiKey) {
        // Wait for UI transition
        const timer = setTimeout(() => setShowApiKeyModal(true), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [state.step, state.user, geminiApiKey]);

  // Handle Google Auth Popup Closure & Hash Processing
  useEffect(() => {
    // Check if we are in an OAuth redirect flow (Access Token present)
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const isAuthRedirect = hash && hash.includes("access_token");
    // Check if we are inside a popup window
    const isPopup =
      typeof window !== "undefined" &&
      window.opener &&
      window.opener !== window;

    if (isAuthRedirect) {
      setAuthPending(true);
      setPopupPhase("connecting");
      // We are in a redirect (either in popup or main window)
      try {
        console.log("[Auth] OAuth redirect detected");
      } catch {}

      // Helper to signal popup completion without auto close
      const signalPopupComplete = () => {
        try {
          localStorage.setItem("auth_popup_open", "0");
        } catch {}
      };

      if (supabase) {
        const params = new URLSearchParams(hash.replace("#", ""));
        const access_token = params.get("access_token") || undefined;
        const refresh_token = params.get("refresh_token") || undefined;
        const expires_at_str = params.get("expires_at") || undefined;
        const provider_token = params.get("provider_token") || undefined;
        const expires_at = expires_at_str
          ? parseInt(expires_at_str, 10)
          : undefined;

        if (access_token && refresh_token) {
          try {
            console.log("[Auth] Tokens present. Setting session…");
          } catch {}
          supabase.auth
            .setSession({ access_token, refresh_token })
            .then(() => {
              if (provider_token) {
                try {
                  localStorage.setItem("google_provider_token", provider_token);
                } catch {}
                try {
                  if (isPopup && window.opener)
                    window.opener.postMessage(
                      { type: "google_provider_token", token: provider_token },
                      "*",
                    );
                } catch {}
              } else {
                try {
                  if (isPopup && window.opener)
                    window.opener.postMessage({ type: "oauth_complete" }, "*");
                } catch {}
              }
              signalPopupComplete();
              if (!isPopup) {
                try {
                  console.log("[Auth] Session set. Redirecting to dashboard.");
                } catch {}
                try {
                  const origin = window.location.origin || "";
                  if (/localhost|127\.0\.0\.1/i.test(origin)) {
                    safeReplaceState("/dashboard");
                  } else {
                    window.location.href = `${APP_BASE_URL}/dashboard`;
                  }
                } catch {}
              }
              if (isPopup) {
                setPopupPhase("success");
                try {
                  fetch("/api/metrics", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ type: "popup_success" }),
                  });
                } catch {}
                setTimeout(() => {
                  setPopupClosing(true);
                }, 1400);
                setTimeout(() => {
                  try {
                    window.close();
                  } catch {}
                }, 2000);
              }
              setAuthPending(false);
            })
            .catch(() => {
              // Fall through to getSession/onAuthStateChange
              try {
                console.warn(
                  "[Auth] setSession failed, falling back to getSession",
                );
              } catch {}
              setAuthError("Failed to set session");
              setPopupPhase("error");
              try {
                fetch("/api/metrics", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    type: "popup_error",
                    reason: "setSession_failed",
                  }),
                });
              } catch {}
            });
        }

        supabase.auth
          .getSession()
          .then(({ data: { session } }) => {
            if (session) {
              try {
                console.log("[Auth] Session available via getSession");
              } catch {}
              try {
                const pt = (session as any)?.provider_token;
                if (pt) localStorage.setItem("google_provider_token", pt);
              } catch {}
              try {
                if (isPopup && window.opener)
                  window.opener.postMessage({ type: "oauth_complete" }, "*");
              } catch {}
              signalPopupComplete();
              if (!isPopup) {
                try {
                  const origin = window.location.origin || "";
                  if (/localhost|127\.0\.0\.1/i.test(origin)) {
                    safeReplaceState("/dashboard");
                  } else {
                    window.location.href = `${APP_BASE_URL}/dashboard`;
                  }
                } catch {}
              }
              if (isPopup) {
                setPopupPhase("success");
                try {
                  fetch("/api/metrics", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ type: "popup_success_getSession" }),
                  });
                } catch {}
                setTimeout(() => {
                  setPopupClosing(true);
                }, 1400);
                setTimeout(() => {
                  try {
                    window.close();
                  } catch {}
                }, 2000);
              }
              setAuthPending(false);
            }
          })
          .catch(() => {});

        // 2. Listen for state changes as a fallback
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
          if (session) {
            try {
              console.log("[Auth] onAuthStateChange event:", event);
            } catch {}
            signalPopupComplete();
            if (!isPopup) {
              try {
                const origin = window.location.origin || "";
                if (/localhost|127\.0\.0\.1/i.test(origin)) {
                  safeReplaceState("/dashboard");
                } else {
                  window.location.href = `${APP_BASE_URL}/dashboard`;
                }
              } catch {}
            }
            if (isPopup) {
              setPopupPhase("success");
              try {
                fetch("/api/metrics", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    type: "popup_success_stateChange",
                    event,
                  }),
                });
              } catch {}
              setTimeout(() => {
                setPopupClosing(true);
              }, 1400);
              setTimeout(() => {
                try {
                  window.close();
                } catch {}
              }, 2000);
            }
            setAuthPending(false);
          }
        });
        return () => subscription.unsubscribe();
      }
      const t = setTimeout(() => {
        if (isPopup) {
          try {
            window.close();
          } catch {}
        } else {
          try {
            window.location.hash = "";
          } catch {}
          setAuthError("Authentication timed out. Please try again.");
        }
        setAuthPending(false);
      }, 10000);
      return () => clearTimeout(t);
    }
  }, []);

  const handleSaveApiKey = async (key: string) => {
    setGeminiApiKey(key);

    if (state.user) {
      // Save to local storage keyed by user
      localStorage.setItem(`gemini_api_key_${state.user.id}`, key);
      // Save to cloud metadata
      if (supabase) {
        await supabase.auth.updateUser({ data: { gemini_api_key: key } });
      }
    } else {
      // Legacy fallback
      localStorage.setItem("gemini_api_key", key);
    }

    setShowApiKeyModal(false);

    // If we had a pending analysis, trigger it now
    if (pendingAnalysis) {
      executeAnalysis(
        pendingAnalysis.info,
        pendingAnalysis.lat,
        pendingAnalysis.lng,
        key,
      );
      setPendingAnalysis(null);
    }
  };

  const handleUpdateTokenUsage = useCallback((usage: any) => {
    if (!usage) return;
    setState((prev) => ({
      ...prev,
      tokenUsage: {
        promptTokens:
          prev.tokenUsage.promptTokens + (usage.promptTokenCount || 0),
        responseTokens:
          prev.tokenUsage.responseTokens + (usage.candidatesTokenCount || 0),
        totalTokens: prev.tokenUsage.totalTokens + (usage.totalTokenCount || 0),
      },
    }));
  }, []);

  // Supabase Auth Listener (Main App Logic)
  useEffect(() => {
    if (!supabase) return;

    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        if (session?.user) {
          handleUserSession(session.user);
        }
      })
      .catch((err) => {
        console.warn("Auth session check failed", err);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      // Skip auth processing if tab is not visible (prevents redirects on tab switches)
      if (!isTabVisible && !isProcessingAuth) {
        return;
      }

      setIsProcessingAuth(true);

      if (session?.user) {
        try {
          const pt = (session as any)?.provider_token;
          if (pt) localStorage.setItem("google_provider_token", pt);
        } catch {}
        try {
          localStorage.setItem("auth_popup_open", "0");
        } catch {}
        try {
          fetch("/api/metrics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "auth_state_success",
              origin: window.location.origin,
              target: "/dashboard",
            }),
          });
        } catch {}
        handleUserSession(session.user);
        setShowAuthModal(false); // Close modal on successful login
      } else {
        // Only redirect to landing if not viewing a shared page AND not on a preserve path
        const currentPath = window.location.pathname;
        if (
          state.step !== ("shared_view" as any) &&
          !shouldPreservePath(currentPath)
        ) {
          setState((prev) => ({ ...prev, user: null, step: "landing" }));
          routerNavigate("/", "landing", "home");
          setSavedProjects([]);
        } else {
          // Just clear user state without redirecting
          setState((prev) => ({ ...prev, user: null }));
          setSavedProjects([]);
        }
      }

      // Reset processing flag after a short delay
      setTimeout(() => setIsProcessingAuth(false), 100);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUserSession = (user: any) => {
    // Load Google IDs if present in metadata
    const gscId = user.user_metadata?.gsc_property_id;
    const ga4Id = user.user_metadata?.ga4_property_id;

    setState((prev) => {
      // Determine next step based on login provider
      let nextStep = prev.step;
      const popupOpen = (() => {
        try {
          return localStorage.getItem("auth_popup_open") === "1";
        } catch {
          return false;
        }
      })();

      // Only redirect to dashboard if user has just logged in from landing/auth routes
      // and not when simply refreshing or visiting other public pages.
      const wasPreviouslyLoggedOut = !prev.user;
      const currentPath = (() => {
        try {
          return window.location.pathname || "/";
        } catch {
          return "/";
        }
      })();
      const isLandingPath = currentPath === "/" || currentPath === "/home";
      const isAuthPath = currentPath === "/sign-in";
      const isFreshLogin =
        wasPreviouslyLoggedOut && (isLandingPath || isAuthPath) && !popupOpen;

      if (isFreshLogin) {
        nextStep = "input";
      }

      // Update URL if moving to input (only on fresh login)
      if (nextStep === "input" && isFreshLogin) {
        const target = "/dashboard";
        const isProd = (() => {
          try {
            return window.location.origin === APP_BASE_URL;
          } catch {
            return false;
          }
        })();
        try {
          const origin = window.location.origin || "";
          if (/localhost|127\.0\.0\.1/i.test(origin)) {
            safePushState(target);
          } else if (!isProd) {
            try {
              fetch("/api/metrics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  type: "redirect_post_login",
                  origin,
                  to: `${APP_BASE_URL}${target}`,
                }),
              });
            } catch {}
            window.location.href = `${APP_BASE_URL}${target}`;
          } else {
            try {
              fetch("/api/metrics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  type: "pushstate_post_login",
                  origin,
                  to: target,
                }),
              });
            } catch {}
            safePushState(target);
          }
        } catch {}
      }

      return {
        ...prev,
        user: user,
        step: nextStep as any,
        gscPropertyId: gscId,
        ga4PropertyId: ga4Id,
      };
    });
    loadProjects(user.id);
    // Check subscription active status
    try {
      fetch("/api/get-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      })
        .then((r) => r.json())
        .then((d) => {
          const active = !!d.subscription && d.subscription.status === "active";
          setState((prev) => ({ ...prev, subscriptionActive: active }));
        })
        .catch(() => {});
    } catch {}
    // Enforce API key prompt for new users (no key in metadata or local storage)
    try {
      const metaKey = user.user_metadata?.gemini_api_key;
      const localKey = localStorage.getItem(`gemini_api_key_${user.id}`);
      if (!metaKey && !localKey) {
        setShowApiKeyModal(true);
      }
    } catch {}
  };

  const loadProjects = async (userId: string) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setDbError(null);
      if (data) setSavedProjects(data);
    } catch (error: any) {
      console.error("Supabase Load Error:", error);
      // Suppress "Failed to fetch" messages from UI
      if (error.message && !error.message.includes("Failed to fetch")) {
        setDbError(error.message);
      }
    }
  };

  // Helper to save state to DB
  const saveProjectToDb = async (currentState: AppState) => {
    if (!supabase || !currentState.user || !currentState.businessInfo) return;

    setIsSaving(true);
    setDbError(null);

    // Use the explicit project name or fallback to business name
    const projectName =
      currentState.businessInfo.projectName || currentState.businessInfo.name;

    // Construct payload. Omit 'id' if it's a new project so DB autogenerates it.
    const projectData: any = {
      user_id: currentState.user.id,
      name: projectName,
      business_info: currentState.businessInfo,
      analysis: currentState.analysis,
      generated_pages: currentState.generatedPages,
      updated_at: new Date().toISOString(),
    };

    // Only include ID if we have one in state
    if (currentState.projectId) {
      projectData.id = currentState.projectId;
    }

    try {
      const { data, error } = await supabase
        .from("projects")
        .upsert(projectData)
        .select();

      if (error) {
        console.error("Supabase Save Error:", error);
        throw error;
      }

      if (data && data[0]) {
        const newId = data[0].id;
        // If we just created a new project, update local state with the ID
        if (!currentState.projectId) {
          setState((prev) => ({ ...prev, projectId: newId }));
        }
        // Refresh list in background immediately
        await loadProjects(currentState.user.id);
        return newId;
      }
    } catch (e: any) {
      console.error("Save failed", e);
      // Suppress network errors from UI
      if (e.message && !e.message.includes("Failed to fetch")) {
        setDbError(`Save failed: ${e.message || "Database error"}`);
      }
    } finally {
      setIsSaving(false);
    }
    return currentState.projectId;
  };

  const loadProjectFromHistory = (project: any) => {
    setState((prev) => ({
      ...prev,
      step:
        project.generated_pages && project.generated_pages.length > 0
          ? "preview"
          : project.analysis
            ? "review"
            : "analyzing",
      projectId: project.id,
      businessInfo: project.business_info,
      analysis: project.analysis,
      generatedPages: project.generated_pages || [],
      activePreviewSlug: project.generated_pages?.[0]?.slug || null,
    }));
    setShowHistory(false);
  };

  const handleSignOut = async () => {
    setShowProfileMenu(false);
    if (supabase) await supabase.auth.signOut();
    routerNavigate("/", "landing", "home");
  };

  const handleNewProject = () => {
    routerNavigate("/new-project", "input");
    setState((prev) => ({
      ...prev,
      projectId: undefined,
      businessInfo: null,
      analysis: null,
      generatedPages: [],
    }));
  };

  // Pre-check for API key before starting analysis
  const handleAnalyzeRequest = useCallback(
    async (info: BusinessInfo, lat: number | null, lng: number | null) => {
      // Check if we have a key either in state or env
      let hasEnvKey = false;
      try {
        hasEnvKey = !!(process && process.env && process.env.API_KEY);
      } catch {}

      const tier: SubscriptionTier =
        state.user?.user_metadata?.subscription_tier || "free";
      // Google access is optional; proceed even if token is missing
      if (!geminiApiKey && !hasEnvKey && tier === "free") {
        setPendingAnalysis({ info, lat, lng });
        setShowApiKeyModal(true);
        try {
          fetch("/api/metrics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "access_control",
              reason: "api_key_required_free_tier",
            }),
          });
        } catch {}
        return;
      }

      // --- SUBSCRIPTION & LIMITS CHECK ---
      if (state.user && supabase) {
        // 1. Get Subscription Tier
        const tier: SubscriptionTier =
          state.user.user_metadata?.subscription_tier || "free";
        const limits = PLAN_LIMITS[tier];

        // 2. Check Project Count (Only for new projects)
        if (!state.projectId) {
          if (savedProjects.length >= limits.projects) {
            alert(
              `You have reached the limit of ${limits.projects} projects on the ${limits.name} plan. Please upgrade to create more.`,
            );
            // Redirect to settings or pricing?
            // For now just alert
            setState((prev) => ({ ...prev, step: "profile" })); // Or open profile tab
            return;
          }

          // 3. Check Domain Uniqueness (Global Check)
          if (info.websiteUrl) {
            const { data, error } = await supabase
              .from("projects")
              .select("id")
              .eq("business_info->>websiteUrl", info.websiteUrl)
              .neq("user_id", state.user.id)
              .limit(1);

            const { data: existingData } = await supabase
              .from("projects")
              .select("id")
              .eq("business_info->>websiteUrl", info.websiteUrl)
              .limit(1);

            if (existingData && existingData.length > 0) {
              alert(
                "This domain has already been registered in our system. A domain can only be used once globally.",
              );
              return;
            }
          }
        }
      }

      executeAnalysis(info, lat, lng, geminiApiKey);
    },
    [
      geminiApiKey,
      state.projectId,
      state.generatedPages,
      state.user,
      savedProjects,
    ],
  );

  const executeAnalysis = useCallback(
    async (
      info: BusinessInfo,
      lat: number | null,
      lng: number | null,
      key: string,
    ) => {
      setIsLoading(true);

      // Check if this is a rescan of an existing project
      const isRescan = !!state.projectId;

      // 1. Create Initial Project State (Draft Mode)
      const draftState: AppState = {
        ...state,
        businessInfo: info,
        step: "analyzing",
        projectId: isRescan ? state.projectId : undefined,
        generatedPages: state.generatedPages || [],
        analysis: null,
      };

      // 2. Optimistic UI update
      setState(draftState);

      // 3. SAVE DRAFT IMMEDIATELY
      let savedProjectId: string | undefined = isRescan
        ? state.projectId
        : undefined;
      if (state.user) {
        try {
          savedProjectId = await saveProjectToDb(draftState);
          if (savedProjectId) {
            setState((prev) => ({ ...prev, projectId: savedProjectId }));
          }
        } catch (e) {
          console.error("Failed to save draft", e);
        }
      }

      try {
        // 4. Perform Long-Running API Call
        // Pass GSC/GA4 IDs if available
        const analysis = await performFullAnalysis(
          info,
          lat,
          lng,
          key,
          state.gscPropertyId,
          state.ga4PropertyId,
          handleUpdateTokenUsage,
        );

        // 5. Update State with Results
        setState((prev) => {
          const currentId = savedProjectId || prev.projectId;
          const newState: AppState = {
            ...prev,
            step: "review",
            analysis,
            businessInfo: info,
            projectId: currentId,
          };

          // 6. Save Completed Analysis to DB
          saveProjectToDb(newState);
          return newState;
        });
      } catch (error: any) {
        console.error("Analysis failed:", error);
        if (
          error.message?.includes("API key") ||
          error.toString().includes("400") ||
          error.toString().includes("401")
        ) {
          alert("Analysis failed. Your API key might be invalid.");
          setShowApiKeyModal(true);
        } else {
          alert("Failed to analyze market. Please try again.");
        }
        setState((prev) => ({ ...prev, step: "input" }));
      } finally {
        setIsLoading(false);
      }
    },
    [state, handleUpdateTokenUsage],
  );

  const handleStartSiteGeneration = useCallback(
    (selectedPages: PagePlan[]) => {
      if (!state.analysis || !state.businessInfo) return;

      const initialPages: GeneratedPage[] = selectedPages.map((page) => ({
        slug: page.slug,
        htmlContent: "",
        status: "pending" as const,
      }));

      // Merge with existing pages to preserve content
      const mergedPages = initialPages.map((newPage) => {
        const existing = state.generatedPages.find(
          (p) => p.slug === newPage.slug,
        );
        return existing && existing.status === "completed" ? existing : newPage;
      });

      const newState: AppState = {
        ...state,
        step: "preview",
        generatedPages: mergedPages,
        activePreviewSlug: mergedPages[0]?.slug || null,
      };

      setState(newState);
      saveProjectToDb(newState);
    },
    [state],
  );

  const handleGeneratePage = useCallback(
    async (slug: string) => {
      if (BLOCKED_SLUGS.includes(slug)) {
        console.warn("Skipping generation for blocked slug:", slug);
        return;
      }
      if (!state.businessInfo || !state.analysis) return;
      const dupSlug = state.generatedPages.find(
        (p) => p.slug === slug && p.status === "completed",
      );
      if (dupSlug) {
        console.warn("Duplicate generation prevented for slug", slug);
        return;
      }

      // --- CHECK PAGE LIMITS ---
      if (state.user) {
        const tier: SubscriptionTier =
          state.user.user_metadata?.subscription_tier || "free";
        const limits = PLAN_LIMITS[tier];

        const completedCount = state.generatedPages.filter(
          (p) => p.status === "completed",
        ).length;
        // If we are about to generate a new page (status not completed), check limit
        const currentPage = state.generatedPages.find((p) => p.slug === slug);

        if (currentPage?.status !== "completed") {
          if (completedCount >= limits.pagesPerProject) {
            alert(
              `You have reached the limit of ${limits.pagesPerProject} generated pages on the ${limits.name} plan. Upgrade to generate more.`,
            );
            try {
              fetch("/api/metrics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  type: "access_control",
                  reason: "pages_limit_reached",
                  tier,
                  count: completedCount,
                }),
              });
            } catch {}
            return;
          }
          if (tier !== "free" && state.subscriptionActive === false) {
            alert(
              "Your subscription is not active. Please reactivate or upgrade to continue generating pages.",
            );
            try {
              fetch("/api/metrics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  type: "access_control",
                  reason: "subscription_inactive",
                  tier,
                }),
              });
            } catch {}
            return;
          }
        }
      }

      const pagePlan = state.analysis.recommendedSitemap.find(
        (p) => p.slug === slug,
      );
      if (!pagePlan) return;

      // Find a reference page (preferably "home") to reuse Header/Footer
      const referencePage = state.generatedPages.find(
        (p) =>
          p.status === "completed" &&
          (p.slug === "home" || p.htmlContent.length > 500),
      );
      const referenceHtml = referencePage?.htmlContent || undefined;

      setState((prev) => ({
        ...prev,
        generatedPages: prev.generatedPages.map((p) =>
          p.slug === slug ? { ...p, status: "generating" as const } : p,
        ),
      }));

      const postProcess = async (rawHtml: string, slugToProcess: string) => {
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(rawHtml, "text/html");
          let scraped: any = null;
          try {
            const siteUrl = state.businessInfo?.websiteUrl || "";
            if (siteUrl) {
              const r = await fetch("/api/scrape/site", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url: siteUrl }),
              });
              if (r.ok) scraped = await r.json();
            }
          } catch {}
          const existingHeader =
            doc.querySelector("header") || doc.querySelector("nav");
          const headerEl = document.createElement("header");
          headerEl.className = "w-full bg-white border-b border-slate-200";
          const hInner = document.createElement("div");
          hInner.className =
            "max-w-6xl mx-auto px-4 h-16 flex items-center justify-between";
          const left = document.createElement("div");
          left.className = "flex items-center gap-3";
          const customSvg = state.businessInfo?.customLogoSvg || "";
          const websiteUrl = state.businessInfo?.websiteUrl || "";
          const domain = websiteUrl.replace(/\/$/, "");
          if (customSvg) {
            const span = document.createElement("span");
            span.setAttribute("role", "img");
            span.setAttribute(
              "aria-label",
              state.businessInfo?.customLogoAlt || "Brand logo",
            );
            span.innerHTML = customSvg;
            left.appendChild(span);
          } else {
            const logoImg = document.createElement("img");
            let logoSrc = scraped?.header?.logo || "";

            // If scrape didn't find a logo, fall back to an absolute logo URL on APP_BASE_URL
            if (!logoSrc) {
              logoSrc = `${APP_BASE_URL}/Autopilot-SEO-Logo.png`;
            } else if (!/^https?:\/\//i.test(logoSrc)) {
              // Handle relative or protocol-less URLs using either the business site or APP_BASE_URL as base
              const base = websiteUrl || APP_BASE_URL;
              if (base) {
                try {
                  const u = new URL(logoSrc, base);
                  logoSrc = u.href;
                } catch {}
              }
            }

            logoImg.src = logoSrc;
            logoImg.alt = "Logo";
            logoImg.className = "h-10 w-auto object-contain";
            left.appendChild(logoImg);
          }
          const right = document.createElement("nav");
          right.setAttribute("aria-label", "Primary");
          right.className = "hidden md:flex items-center gap-6 text-sm";
          const providedNav = Array.isArray(state.businessInfo?.mainPages)
            ? state.businessInfo!.mainPages!
            : [];
          const scrapedParents = Array.isArray(scraped?.header?.navParents)
            ? scraped.header.navParents
            : [];
          const designNav = Array.isArray(
            state.analysis?.designSystem?.navLinks,
          )
            ? state.analysis!.designSystem!.navLinks!.map((label: string) => ({
                href: "#",
                label,
              }))
            : [];
          const parents = providedNav.length
            ? providedNav
            : scrapedParents.length
              ? scrapedParents
              : designNav;
          parents.slice(0, 7).forEach((p: any) => {
            const a = document.createElement("a");
            let href = p.url || p.href || "#";
            try {
              const u = new URL(href, domain || undefined);
              href = u.href;
            } catch {
              if (domain && href !== "#")
                href = domain + (href.startsWith("/") ? href : "/" + href);
            }
            a.href = href;
            a.textContent = p.label || "";
            a.className = "text-slate-700 hover:text-purple-700";
            a.setAttribute("title", p.label || "Navigation link");
            right.appendChild(a);
          });
          hInner.appendChild(left);
          hInner.appendChild(right);
          headerEl.appendChild(hInner);
          if (existingHeader) {
            existingHeader.replaceWith(headerEl);
          } else {
            doc.body.insertBefore(headerEl, doc.body.firstChild);
          }
          // Apply brand colors
          try {
            const start = state.businessInfo?.brandColorStart;
            const end = state.businessInfo?.brandColorEnd;
            if (start || end) {
              const root = doc.documentElement;
              if (start)
                root.style.setProperty("--brand-gradient-start", start);
              if (end) root.style.setProperty("--brand-gradient-end", end);
            }
          } catch {}
          const breadcrumbsNav = document.createElement("nav");
          breadcrumbsNav.setAttribute("aria-label", "Breadcrumb");
          breadcrumbsNav.className =
            "w-full bg-slate-50 border-b border-slate-200";
          const wrapper = document.createElement("div");
          wrapper.className =
            "max-w-6xl mx-auto px-4 py-2 text-sm text-slate-600";
          const ul = document.createElement("ol");
          ul.className = "flex items-center space-x-2";
          const segments = slugToProcess.split("/").filter(Boolean);
          const crumbs = [{ name: "Home", href: websiteUrl || "/" }];
          let hrefAccum = websiteUrl || "/";
          segments.forEach((seg, i) => {
            hrefAccum = hrefAccum.replace(/\/$/, "") + "/" + seg;
            const isLast = i === segments.length - 1;
            let name = seg
              .replace(/-/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());
            // Normalize blog section label
            if (name === "Blog") name = "Blogs";
            crumbs.push({ name, href: isLast ? undefined : hrefAccum });
          });
          if (segments.length === 0) {
            crumbs.push({
              name:
                state.analysis?.recommendedSitemap.find(
                  (p) => p.slug === slugToProcess,
                )?.title || slugToProcess,
              href: undefined,
            });
          }
          crumbs.forEach((c, idx) => {
            const li = document.createElement("li");
            if (c.href) {
              const a = document.createElement("a");
              a.href = c.href;
              a.className = "hover:text-purple-700";
              a.textContent = c.name;
              li.appendChild(a);
            } else {
              const span = document.createElement("span");
              span.className = "text-slate-900 font-medium";
              span.textContent = c.name;
              li.appendChild(span);
            }
            if (idx < crumbs.length - 1) {
              const sep = document.createElement("span");
              sep.textContent = "/";
              sep.className = "px-2 text-slate-300";
              li.appendChild(sep);
            }
            ul.appendChild(li);
          });
          wrapper.appendChild(ul);
          breadcrumbsNav.appendChild(wrapper);
          const firstMain = doc.querySelector("main");
          if (firstMain) {
            firstMain.parentElement?.insertBefore(breadcrumbsNav, firstMain);
          } else {
            doc.body.insertBefore(breadcrumbsNav, doc.body.firstChild);
          }

          // Normalize any existing breadcrumb labels from 'Blog' to 'Blogs' in the document
          try {
            const breadcrumbSelectors = ["nav", "a", "span", "li"];
            breadcrumbSelectors.forEach((sel) => {
              const els = Array.from(doc.querySelectorAll(sel));
              els.forEach((el: any) => {
                const text = (el.textContent || "").trim();
                if (text === "Blogs") {
                  el.textContent = "Blogs";
                }
              });
            });
          } catch {}
          const images = Array.from(
            doc.querySelectorAll("img"),
          ) as HTMLImageElement[];
          images.forEach((img) => {
            const src = img.getAttribute("src") || "";
            const alt = img.getAttribute("alt") || "";
            const isPollinations = /image\.pollinations\.ai\/prompt\//.test(
              src,
            );
            const sizes =
              "(max-width: 480px) 480px, (max-width: 800px) 800px, (max-width: 1280px) 1280px, 1920px";
            if (isPollinations) {
              const promptPart = src.split("prompt/")[1] || "";
              const base = "https://image.pollinations.ai/prompt/" + promptPart;
              const p = document.createElement("picture");
              const s1920 = document.createElement("source");
              s1920.type = "image/webp";
              s1920.srcset =
                base +
                (base.includes("?") ? "&" : "?") +
                "width=1920&height=1080&nologo=true&format=webp";
              const s1280 = document.createElement("source");
              s1280.type = "image/webp";
              s1280.srcset =
                base +
                (base.includes("?") ? "&" : "?") +
                "width=1280&height=720&nologo=true&format=webp";
              const s800 = document.createElement("source");
              s800.type = "image/webp";
              s800.srcset =
                base +
                (base.includes("?") ? "&" : "?") +
                "width=800&height=450&nologo=true&format=webp";
              const s480 = document.createElement("source");
              s480.type = "image/webp";
              s480.srcset =
                base +
                (base.includes("?") ? "&" : "?") +
                "width=480&height=270&nologo=true&format=webp";
              const newImg = document.createElement("img");
              newImg.src =
                base +
                (base.includes("?") ? "&" : "?") +
                "width=1280&height=720&nologo=true";
              newImg.alt = alt || "Generated visual";
              newImg.loading = "lazy";
              newImg.decoding = "async";
              newImg.width = 1280;
              newImg.height = 720;
              newImg.setAttribute("sizes", sizes);
              newImg.className = img.className || "";
              p.appendChild(s1920);
              p.appendChild(s1280);
              p.appendChild(s800);
              p.appendChild(s480);
              p.appendChild(newImg);
              img.replaceWith(p);
            } else {
              img.loading = "lazy";
              img.decoding = "async";
              if (!alt) img.alt = "Illustration";
            }
          });
          const banner = document.createElement("div");
          banner.className =
            "fixed top-0 left-0 right-0 z-50 bg-blue-50 border-b border-blue-100 text-blue-800 text-sm";
          const inner = document.createElement("div");
          inner.className =
            "max-w-6xl mx-auto px-4 py-2 flex items-center justify-start";
          const label = document.createElement("div");
          label.textContent = "Preview Mode";
          inner.appendChild(label);
          banner.appendChild(inner);
          doc.body.insertBefore(banner, doc.body.firstChild);
          if (scraped?.footer) {
            const f = document.createElement("footer");
            f.className = "mt-24 border-t border-slate-200 bg-white";
            const fin = document.createElement("div");
            fin.className =
              "max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm";
            const links = Array.isArray(scraped.footer.links)
              ? scraped.footer.links
              : [];
            const group = document.createElement("div");
            const title = document.createElement("div");
            title.className = "font-bold text-slate-800 mb-3";
            title.textContent = "Links";
            group.appendChild(title);
            links.slice(0, 12).forEach((l: any) => {
              const a = document.createElement("a");
              a.href = l.href || "#";
              a.textContent = l.label || "";
              a.className = "block text-slate-600 hover:text-purple-700";
              group.appendChild(a);
            });
            const contact = document.createElement("div");
            const ct = document.createElement("div");
            ct.className = "font-bold text-slate-800 mb-3";
            ct.textContent = "Contact";
            contact.appendChild(ct);
            const cInfo = scraped.footer.contact || {};
            ["phone", "email", "address"].forEach((k) => {
              const v = cInfo[k] || "";
              if (v) {
                const d = document.createElement("div");
                d.className = "text-slate-600";
                d.textContent = String(v);
                contact.appendChild(d);
              }
            });
            fin.appendChild(group);
            fin.appendChild(contact);
            f.appendChild(fin);
            doc.body.appendChild(f);
          }
          return doc.documentElement.outerHTML;
        } catch {
          return rawHtml;
        }
      };

      try {
        const html = await generatePageHtml(
          state.businessInfo,
          pagePlan,
          state.analysis.recommendedSitemap,
          state.analysis.designSystem,
          geminiApiKey,
          referenceHtml, // Pass reference HTML for consistent layout
          handleUpdateTokenUsage,
        );
        const processed = await postProcess(html, slug);
        setState((prev) => {
          const nextState: AppState = {
            ...prev,
            generatedPages: prev.generatedPages.map((p) =>
              p.slug === slug
                ? { ...p, status: "completed" as const, htmlContent: processed }
                : p,
            ),
          };
          saveProjectToDb(nextState);
          return nextState;
        });
      } catch (error) {
        console.error(error);
        try {
          const retryHtml = await generatePageHtml(
            state.businessInfo,
            pagePlan,
            state.analysis.recommendedSitemap,
            state.analysis.designSystem,
            geminiApiKey,
            referenceHtml,
            handleUpdateTokenUsage,
          );
          const processed = await postProcess(retryHtml, slug);
          setState((prev) => ({
            ...prev,
            generatedPages: prev.generatedPages.map((p) =>
              p.slug === slug
                ? { ...p, status: "completed" as const, htmlContent: processed }
                : p,
            ),
          }));
          return;
        } catch {}
        setState((prev) => ({
          ...prev,
          generatedPages: prev.generatedPages.map((p) =>
            p.slug === slug ? { ...p, status: "failed" as const } : p,
          ),
        }));
      }
    },
    [
      state.businessInfo,
      state.analysis,
      state.generatedPages,
      geminiApiKey,
      handleUpdateTokenUsage,
      state.user,
    ],
  );

  const handleRefinePage = useCallback(
    async (slug: string, instruction: string) => {
      const currentPage = state.generatedPages.find((p) => p.slug === slug);
      if (!currentPage || !currentPage.htmlContent) return;

      try {
        const newHtml = await refinePageHtml(
          currentPage.htmlContent,
          instruction,
          geminiApiKey,
          handleUpdateTokenUsage,
        );
        setState((prev) => {
          const nextState = {
            ...prev,
            generatedPages: prev.generatedPages.map((p) =>
              p.slug === slug ? { ...p, htmlContent: newHtml } : p,
            ),
          };
          saveProjectToDb(nextState);
          return nextState;
        });
      } catch (error) {
        console.error(error);
      }
    },
    [state.generatedPages, geminiApiKey, handleUpdateTokenUsage],
  );

  const handleUpdatePageHtml = useCallback((slug: string, newHtml: string) => {
    setState((prev) => {
      const nextState = {
        ...prev,
        generatedPages: prev.generatedPages.map((p) =>
          p.slug === slug ? { ...p, htmlContent: newHtml } : p,
        ),
      };
      saveProjectToDb(nextState);
      return nextState;
    });
  }, []);

  const handleRestructurePage = useCallback(
    async (slug: string, layoutStyle: string) => {
      const currentPage = state.generatedPages.find((p) => p.slug === slug);
      if (!currentPage || !currentPage.htmlContent) return;

      setState((prev) => ({
        ...prev,
        generatedPages: prev.generatedPages.map((p) =>
          p.slug === slug ? { ...p, status: "generating" as const } : p,
        ),
      }));

      try {
        const newHtml = await restructurePageHtml(
          currentPage.htmlContent,
          layoutStyle,
          geminiApiKey,
          handleUpdateTokenUsage,
        );
        setState((prev) => {
          const nextState: AppState = {
            ...prev,
            generatedPages: prev.generatedPages.map((p) =>
              p.slug === slug
                ? { ...p, status: "completed" as const, htmlContent: newHtml }
                : p,
            ),
          };
          saveProjectToDb(nextState);
          return nextState;
        });
      } catch (error) {
        console.error(error);
      }
    },
    [state.generatedPages, geminiApiKey, handleUpdateTokenUsage],
  );

  const handleOptimizeSeo = useCallback(
    async (slug: string, auditFindings: string[]) => {
      const currentPage = state.generatedPages.find((p) => p.slug === slug);
      const pagePlan = state.analysis?.recommendedSitemap.find(
        (p) => p.slug === slug,
      );

      if (
        !currentPage ||
        !currentPage.htmlContent ||
        !pagePlan ||
        !state.analysis
      )
        return;

      setState((prev) => ({
        ...prev,
        generatedPages: prev.generatedPages.map((p) =>
          p.slug === slug ? { ...p, status: "generating" as const } : p,
        ),
      }));

      try {
        const optimizedHtml = await optimizePageSeo(
          currentPage.htmlContent,
          pagePlan,
          state.analysis.recommendedSitemap,
          geminiApiKey,
          auditFindings, // Pass the specific failed items
          handleUpdateTokenUsage,
        );

        setState((prev) => {
          const nextState = {
            ...prev,
            generatedPages: prev.generatedPages.map((p) =>
              p.slug === slug
                ? {
                    ...p,
                    status: "completed" as const,
                    htmlContent: optimizedHtml,
                  }
                : p,
            ),
          };
          saveProjectToDb(nextState);
          return nextState;
        });
      } catch (error) {
        console.error("SEO Optimization failed", error);
        setState((prev) => ({
          ...prev,
          generatedPages: prev.generatedPages.map(
            (p) =>
              p.slug === slug ? { ...p, status: "completed" as const } : p, // Revert status
          ),
        }));
      }
    },
    [
      state.generatedPages,
      state.analysis,
      geminiApiKey,
      handleUpdateTokenUsage,
    ],
  );

  const handleAutoLink = useCallback(async () => {
    if (!state.analysis) return;
    const sitemap = state.analysis.recommendedSitemap;

    const optimizedPages = state.generatedPages.map((page) => {
      if (page.status !== "completed") return page;

      let content = page.htmlContent;
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, "text/html");
        const bodyText = (doc.body.textContent || "").toLowerCase();
        sitemap.forEach((tp) => {
          const key = tp.title.toLowerCase();
          if (bodyText.includes(key)) {
            const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
            const nodes: Text[] = [];
            let n = walker.nextNode();
            while (n) {
              nodes.push(n as Text);
              n = walker.nextNode();
            }
            nodes.forEach((tn) => {
              const txt = tn.nodeValue || "";
              const idx = txt.toLowerCase().indexOf(key);
              if (idx >= 0) {
                const before = txt.slice(0, idx);
                const match = txt.slice(idx, idx + key.length);
                const after = txt.slice(idx + key.length);
                const span = doc.createElement("span");
                const a = doc.createElement("a");
                a.href = `${tp.slug}.html`;
                a.className = "text-blue-600 underline";
                a.textContent = match;
                span.appendChild(document.createTextNode(before));
                span.appendChild(a);
                span.appendChild(document.createTextNode(after));
                if (tn.parentElement) tn.parentElement.replaceChild(span, tn);
              }
            });
          }
        });
        content = doc.documentElement.outerHTML;
      } catch {}

      return { ...page, htmlContent: content };
    });

    setState((prev) => {
      const nextState = { ...prev, generatedPages: optimizedPages };
      saveProjectToDb(nextState);
      return nextState;
    });
  }, [state.generatedPages, state.analysis]);

  // Handle saving Google IDs to User Profile in Cloud
  const handleGoogleConnect = async (gscId: string, ga4Id: string) => {
    routerNavigate("/dashboard", "input");
    setState((prev) => ({
      ...prev,
      gscPropertyId: gscId,
      ga4PropertyId: ga4Id,
    }));

    // Save to Supabase Metadata
    if (supabase && state.user) {
      try {
        await supabase.auth.updateUser({
          data: {
            gsc_property_id: gscId,
            ga4_property_id: ga4Id,
          },
        });
      } catch (e) {
        console.error("Failed to save Google Properties to profile", e);
      }
    }
  };

  // --- Render Logic ---
  useEffect(() => {
    try {
      const anchors = Array.from(
        document.querySelectorAll("a"),
      ) as HTMLAnchorElement[];
      anchors.forEach((a) => {
        const href = a.getAttribute("href") || "";
        if (!href || href === "#") {
          console.warn("Link missing href or placeholder found", a);
        }
      });
      const imgs = Array.from(document.images) as HTMLImageElement[];
      imgs.forEach((img) => {
        const onErr = () => console.warn("Image failed to load", img.src);
        img.addEventListener("error", onErr, { once: true });
      });
    } catch {}
  }, [state.step, landingView]);

  // Canonical manager for SPA routes
  useEffect(() => {
    try {
      const head = document.querySelector("head");
      if (!head) return;
      let can = head.querySelector(
        'link[rel="canonical"]',
      ) as HTMLLinkElement | null;
      if (!can) {
        can = document.createElement("link");
        can.rel = "canonical";
        head.appendChild(can);
      }
      const origin = window.location.origin;
      const pathname = window.location.pathname;

      // Always use root domain for homepage to prevent /home canonical URLs
      const canonicalPath = pathname === "/home" ? "/" : pathname;
      can.href = origin + canonicalPath + (window.location.search || "");
    } catch {}
  }, [state.step, landingView, state.activePreviewSlug]);

  if (isPopup || isAuthRedirect) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen bg-white"
        style={{
          opacity: popupClosing ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      >
        {popupPhase === "success" ? (
          <div className="flex flex-col items-center" aria-live="polite">
            <svg
              className="w-12 h-12 text-green-600 mb-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <h3 className="text-lg font-semibold text-slate-700">
              Authenticated
            </h3>
            <p className="text-sm text-slate-500">Closing in 2 seconds…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center" aria-live="polite">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
            <h3 className="text-lg font-semibold text-slate-700">
              Authenticating…
            </h3>
            <p className="text-sm text-slate-500">
              Please wait while we connect your account.
            </p>
            <div className="w-40 h-1 bg-slate-200 rounded mt-4 overflow-hidden">
              <div
                className="h-1 bg-purple-600 animate-pulse"
                style={{ width: "60%" }}
              />
            </div>
          </div>
        )}
        {authError && (
          <div className="mt-4 text-xs text-red-600">{authError}</div>
        )}
        {!isPopup && (
          <div className="mt-6 flex items-center gap-3">
            <a
              href="/sign-in"
              className="px-3 py-2 rounded border border-slate-200 text-sm text-slate-700"
            >
              Retry
            </a>
            <a
              href="/"
              className="px-3 py-2 rounded border border-slate-200 text-sm text-slate-700"
            >
              Home
            </a>
          </div>
        )}
        {isPopup && (
          <button
            onClick={() => window.close()}
            className="mt-8 text-xs text-slate-400 underline hover:text-slate-600"
          >
            Close Window (Stuck?)
          </button>
        )}
      </div>
    );
  }

  // Handle Shared Page View Mode
  if (state.step === ("shared_view" as any)) {
    return (
      <div className="min-h-screen bg-white">
        {isLoading ? (
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          </div>
        ) : sharedPageHtml ? (
          <div className="w-full h-full">
            <iframe
              title="shared-preview"
              srcDoc={sharedPageHtml}
              className="w-full h-screen border-0"
              sandbox="allow-scripts allow-popups allow-forms"
            />
            <div className="fixed bottom-4 right-4 bg-white/90 backdrop-blur border border-slate-200 shadow-lg rounded-full px-4 py-2 text-xs text-slate-500 pointer-events-none z-50">
              Built with <strong>Autopilot SEO</strong>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center h-screen text-slate-400">
            <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
            <p>The link may be broken or the project has been removed.</p>
          </div>
        )}
      </div>
    );
  }

  // Render Dashboard Header only if NOT on Landing Page and NOT on Auth/Sign-in/Connect Page
  const showAppHeader = ![
    "landing",
    "auth",
    "google_connect",
    "pricing",
  ].includes(state.step as string);

  // Guard API Key Modal rendering to prevent flash on excluded pages
  const isApiKeyModalAllowed = ![
    "landing",
    "auth",
    "google_connect",
    "shared_view",
    "pricing",
  ].includes(state.step as string);

  return (
    <>
      <SEO {...getSEOConfig()} />
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 w-full">
        {showAppHeader && (
          <SiteHeader
            onNavigate={(view) =>
              routerNavigate(
                view === "home" ? "/" : `/${view}`,
                "landing",
                view,
              )
            }
            onLogoClick={() => routerNavigate("/dashboard", "input")}
            isAuthenticated={!!state.user}
            rightSlot={
              <div className="flex items-center space-x-4 text-sm font-medium text-slate-500">
                {state.step !== "input" && state.step !== "profile" && (
                  <button
                    onClick={handleNewProject}
                    className="hidden sm:flex items-center space-x-1 text-white bg-brand-gradient hover:opacity-90 px-4 py-2 rounded-md transition shadow-sm hover:shadow-md"
                  >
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>New Project</span>
                  </button>
                )}

                {state.user && state.projectId && (
                  <button
                    onClick={() => saveProjectToDb(state)}
                    disabled={isSaving}
                    className="hidden sm:flex items-center space-x-1 text-green-600 hover:text-green-700 px-3 py-2 rounded-md hover:bg-green-50 transition"
                  >
                    <svg
                      className={`w-4 h-4 ${isSaving ? "animate-spin" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                      />
                    </svg>
                    <span>{isSaving ? "Saving..." : "Save"}</span>
                  </button>
                )}

                <button
                  onClick={() => setShowApiKeyModal(true)}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  API Key
                </button>

                {state.user ? (
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="flex items-center space-x-2 focus:outline-none p-1 rounded-full hover:bg-slate-100 transition"
                    >
                      <div className="w-9 h-9 rounded-full bg-brand-gradient text-white flex items-center justify-center font-bold shadow-md overflow-hidden">
                        {state.user.user_metadata?.avatar_url ? (
                          <img
                            src={state.user.user_metadata.avatar_url}
                            alt="User"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <span>
                            {state.user.user_metadata?.full_name
                              ? state.user.user_metadata.full_name[0]
                              : state.user.email[0].toUpperCase()}
                          </span>
                        )}
                      </div>
                    </button>

                    {showProfileMenu && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 z-50 animate-fade-in ring-1 ring-black ring-opacity-5">
                        <div className="px-4 py-3 border-b border-slate-50 bg-slate-50/50">
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Signed in as
                          </p>
                          <p className="text-sm font-bold text-slate-800 truncate mt-1">
                            {state.user.user_metadata?.full_name ||
                              state.user.email}
                          </p>
                          {state.user.user_metadata?.subscription_tier && (
                            <span className="inline-block mt-1 text-[10px] uppercase font-bold px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded-sm">
                              {state.user.user_metadata.subscription_tier}
                            </span>
                          )}
                        </div>
                        <div className="py-1">
                          <button
                            onClick={() => {
                              setShowHistory(true);
                              setShowProfileMenu(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center"
                          >
                            <svg
                              className="w-4 h-4 mr-2 text-slate-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                              />
                            </svg>
                            My Projects
                          </button>
                          <button
                            onClick={() => {
                              routerNavigate("/profile", "profile");
                              setShowProfileMenu(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center"
                          >
                            <svg
                              className="w-4 h-4 mr-2 text-slate-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                              />
                            </svg>
                            Profile & Settings
                          </button>
                        </div>
                        <div className="border-t border-slate-100 my-1"></div>
                        <button
                          onClick={handleSignOut}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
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
                              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => routerNavigate("/", "landing", "home")}
                      className="text-slate-500 hover:text-purple-700"
                    >
                      Home
                    </button>
                    <button
                      onClick={() => routerNavigate("/sign-in", "auth")}
                      className="text-white bg-brand-gradient hover:shadow-lg px-4 py-2 rounded-lg font-medium shadow-sm transition"
                    >
                      Sign In
                    </button>
                  </div>
                )}
              </div>
            }
          />
        )}

        {showApiKeyModal && isApiKeyModalAllowed && (
          <Suspense fallback={null}>
            <ApiKeyModal
              onSave={handleSaveApiKey}
              onCancel={() => setShowApiKeyModal(false)}
            />
          </Suspense>
        )}

        {showHistory && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            onClick={() => setShowHistory(false)}
          >
            <div
              className="bg-white w-80 h-full shadow-2xl p-6 overflow-y-auto animate-fade-in-right"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                  All Projects
                </h2>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <svg
                    className="w-6 h-6"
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
              {savedProjects.length === 0 && (
                <div className="text-center text-slate-400 text-sm py-8">
                  No projects saved yet.
                </div>
              )}
              {savedProjects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => loadProjectFromHistory(p)}
                  className="p-3 border-b cursor-pointer hover:bg-slate-50 rounded-lg transition group"
                >
                  <div className="font-medium text-slate-800 group-hover:text-purple-700">
                    {p.name}
                  </div>
                  <div className="flex justify-between mt-1">
                    <div className="text-xs text-slate-500">
                      {new Date(p.created_at).toLocaleDateString()}
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        p.generated_pages?.some(
                          (pg: any) => pg.status === "completed",
                        )
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {p.generated_pages?.some(
                        (pg: any) => pg.status === "completed",
                      )
                        ? "Building"
                        : "Planning"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <main
          className={`${showAppHeader ? "pt-20 md:pt-24" : ""} flex-1 w-full ${state.step === "landing" || state.step === "pricing" ? "" : "px-4 py-8"}`}
        >
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route
                path="*"
                element={
                  <>
                    {state.step === "landing" && (
                      <>
                        <LandingPage
                          currentView={landingView}
                          onNavigate={(view) =>
                            routerNavigate(
                              view === "home" ? "/" : `/${view}`,
                              "landing",
                              view,
                            )
                          }
                          onGetStarted={() => {
                            setShowAuthModal(true);
                          }}
                          onSignIn={() => {
                            routerNavigate("/sign-in", "auth");
                          }}
                          isAuthenticated={!!state.user}
                        />
                        {showAuthModal && (
                          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
                            <div className="min-h-full flex items-center justify-center p-4">
                              <div
                                className="relative w-full max-w-md"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  onClick={() => setShowAuthModal(false)}
                                  className="absolute -top-10 right-0 text-white hover:text-slate-200"
                                >
                                  <svg
                                    className="w-8 h-8"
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
                                <AuthScreen
                                  isModal={true}
                                  onSuccess={() => {
                                    setShowAuthModal(false);
                                    routerNavigate("/dashboard", "input");
                                  }}
                                  onBypass={() => {
                                    setShowAuthModal(false);
                                    routerNavigate("/dashboard", "input");
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {state.step === "auth" && (
                      <AuthScreen
                        onBypass={() => routerNavigate("/dashboard", "input")}
                      />
                    )}

                    {state.step === "google_connect" && (
                      <GoogleServicesConnect
                        userName={state.user?.user_metadata?.full_name}
                        onConnect={handleGoogleConnect}
                        onSkip={() => routerNavigate("/dashboard", "input")}
                      />
                    )}

                    {state.step === "profile" && (
                      <ProfileSettings
                        user={state.user}
                        apiKey={geminiApiKey}
                        tokenUsage={state.tokenUsage}
                        onApiKeyChange={handleSaveApiKey}
                      />
                    )}

                    {state.step === "pricing" && (
                      <PricingView
                        onSelectPlan={() => {
                          routerNavigate("/sign-in", "auth");
                        }}
                        currentTier={
                          state.user?.user_metadata?.subscription_tier || "free"
                        }
                        onBack={() => routerNavigate("/", "landing", "home")}
                      />
                    )}

                    {state.step === "input" && (
                      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                          <InputForm
                            onSubmit={handleAnalyzeRequest}
                            isLoading={isLoading}
                            savedProjectName={
                              state.projectId
                                ? state.businessInfo?.projectName ||
                                  state.businessInfo?.name
                                : undefined
                            }
                            onResume={
                              state.projectId
                                ? () =>
                                    setState((prev) => ({
                                      ...prev,
                                      step: "review",
                                    }))
                                : undefined
                            }
                          />
                        </div>
                        <div className="lg:col-span-1">
                          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sticky top-24">
                            <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center justify-between">
                              <span className="flex items-center">
                                <svg
                                  className="w-5 h-5 mr-2 text-purple-600"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                  />
                                </svg>
                                Dashboard
                              </span>
                              {savedProjects.length > 0 && (
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                  {savedProjects.length}
                                </span>
                              )}
                            </h3>

                            {dbError && (
                              <div className="mb-4 bg-red-50 border border-red-200 p-3 rounded-lg text-red-700 flex items-start text-sm">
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
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                  />
                                </svg>
                                <div>
                                  <p className="font-bold">Connection Error</p>
                                  <p className="text-xs mt-1">
                                    Could not load projects. Ensure the SQL
                                    setup has been run.
                                  </p>
                                </div>
                              </div>
                            )}

                            {!state.user && (
                              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4 text-sm text-blue-800">
                                <p>
                                  Sign in to save your projects and access them
                                  later.
                                </p>
                                <button
                                  onClick={() =>
                                    routerNavigate("/sign-in", "auth")
                                  }
                                  className="mt-2 text-blue-600 font-bold hover:underline"
                                >
                                  Sign In Now
                                </button>
                              </div>
                            )}

                            {state.user && (
                              <div className="bg-purple-50 border border-purple-100 rounded-lg p-4 mb-4 text-sm text-purple-800">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="font-bold">
                                    Plan:{" "}
                                    {
                                      PLAN_LIMITS[
                                        (state.user.user_metadata
                                          ?.subscription_tier as SubscriptionTier) ||
                                          "free"
                                      ].name
                                    }
                                  </span>
                                  <button
                                    onClick={() =>
                                      routerNavigate("/profile", "profile")
                                    }
                                    className="text-xs underline hover:text-purple-900"
                                  >
                                    Upgrade
                                  </button>
                                </div>
                                <div className="text-xs text-purple-600">
                                  {savedProjects.length} /{" "}
                                  {
                                    PLAN_LIMITS[
                                      (state.user.user_metadata
                                        ?.subscription_tier as SubscriptionTier) ||
                                        "free"
                                    ].projects
                                  }{" "}
                                  Projects Used
                                </div>
                              </div>
                            )}

                            {savedProjects.length === 0 && !dbError ? (
                              <div className="text-center py-10 px-4 border-2 border-dashed border-slate-200 rounded-xl">
                                <div className="text-4xl mb-2">📂</div>
                                <p className="text-slate-500 text-sm font-medium">
                                  No projects yet.
                                </p>
                                <p className="text-slate-400 text-xs mt-1">
                                  Start an analysis to build your history.
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {!dbError && (
                                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                                    Recent Activity
                                  </h4>
                                )}
                                {savedProjects.slice(0, 5).map((proj) => (
                                  <button
                                    key={proj.id}
                                    onClick={() => loadProjectFromHistory(proj)}
                                    className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-purple-400 hover:shadow-md bg-white hover:bg-purple-50/30 transition-all group relative overflow-hidden"
                                  >
                                    <div className="flex justify-between items-start relative z-10">
                                      <div className="min-w-0 flex-1 mr-2">
                                        <div className="font-semibold text-slate-800 group-hover:text-purple-700 truncate">
                                          {proj.name}
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1 flex items-center">
                                          <svg
                                            className="w-3 h-3 mr-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth={2}
                                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                          </svg>
                                          {new Date(
                                            proj.created_at,
                                          ).toLocaleDateString()}
                                        </div>
                                      </div>
                                      <span
                                        className={`text-[10px] px-2 py-1 rounded-full font-medium shrink-0
                                      ${!proj.analysis ? "bg-slate-200 text-slate-600" : proj.generated_pages && proj.generated_pages.some((p: any) => p.status === "completed") ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}
                                   `}
                                      >
                                        {!proj.analysis
                                          ? "Draft"
                                          : proj.generated_pages &&
                                              proj.generated_pages.some(
                                                (p: any) =>
                                                  p.status === "completed",
                                              )
                                            ? "Building"
                                            : "Ready"}
                                      </span>
                                    </div>
                                  </button>
                                ))}
                                {savedProjects.length > 5 && (
                                  <button
                                    onClick={() => setShowHistory(true)}
                                    className="w-full text-center text-sm text-purple-600 hover:underline pt-2 font-medium"
                                  >
                                    View All {savedProjects.length} Projects
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {state.step === "analyzing" && (
                      <div className="flex flex-col items-center justify-center h-[60vh] animate-fade-in">
                        <div className="relative mb-8">
                          <div className="w-24 h-24 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <svg
                              className="w-8 h-8 text-purple-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                              />
                            </svg>
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">
                          Gathering Intelligence...
                        </h3>
                        <p className="text-slate-500 max-w-md text-center leading-relaxed">
                          AI is currently scanning local search results for "
                          {state.businessInfo?.serviceType}" in{" "}
                          {state.businessInfo?.location} to build your
                          competitive advantage.
                        </p>
                        {state.user && (
                          <div className="mt-6 flex items-center space-x-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            <span>Project draft saved to dashboard</span>
                          </div>
                        )}
                      </div>
                    )}

                    {state.step === "review" && state.analysis && (
                      <AnalysisView
                        analysis={state.analysis}
                        onGenerate={handleStartSiteGeneration}
                      />
                    )}

                    {(state.step === "generating" ||
                      state.step === "preview") &&
                      state.analysis && (
                        <WebsitePreview
                          pages={state.generatedPages}
                          sitemap={state.analysis.recommendedSitemap}
                          activeSlug={state.activePreviewSlug}
                          onSetActiveSlug={(slug) =>
                            setState((prev) => ({
                              ...prev,
                              activePreviewSlug: slug,
                            }))
                          }
                          onGeneratePage={handleGeneratePage}
                          onRefinePage={handleRefinePage}
                          onUpdatePageHtml={handleUpdatePageHtml}
                          onRestructurePage={handleRestructurePage}
                          onAutoLink={handleAutoLink}
                          onOptimizeSeo={handleOptimizeSeo}
                          projectId={state.projectId}
                        />
                      )}
                  </>
                }
              />
            </Routes>
          </Suspense>
        </main>
        <SiteFooter
          onNavigate={(view) =>
            routerNavigate(view === "home" ? "/" : `/${view}`, "landing", view)
          }
        />
      </div>
    </>
  );
};

export default App;
