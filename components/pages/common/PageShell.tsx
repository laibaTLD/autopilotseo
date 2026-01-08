import React, { useEffect } from "react";
import SEO from "../../SEO";

type Props = {
  title: string;
  subtitle?: string;
  hideHeader?: boolean;
  theme?: "light" | "dark";
  seoTitle?: string;
  seoDescription?: string;
  schema?: any;
  children?: React.ReactNode;
};

const PageShell: React.FC<Props> = ({
  title,
  subtitle,
  hideHeader,
  theme = "light",
  seoTitle,
  seoDescription,
  schema,
  children,
}) => {
  useEffect(() => {
    try {
      // Only handle schema, let Helmet manage meta tags
      const existing = document.getElementById("page-shell-schema");
      if (existing) existing.remove();
      if (schema) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "page-shell-schema";
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    } catch {}
  }, [schema]);

  return (
    <>
      <SEO title={seoTitle} description={seoDescription} />
      <div className="animate-fade-in min-h-screen flex flex-col">
        {!hideHeader && (
          <div
            className={`relative overflow-hidden ${theme === "dark" ? "bg-slate-900 text-white" : "bg-linear-to-b from-purple-50 via-white to-slate-50 text-slate-900"}`}
          >
            {theme === "dark" && (
              <>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none opacity-50 mix-blend-screen"></div>
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none opacity-30"></div>
              </>
            )}
            <div className="relative z-10 w-full px-6 lg:px-12 pt-20 pb-16 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p
                  className={`text-base md:text-lg max-w-2xl mx-auto ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        )}
        <main className="grow">{children}</main>
      </div>
    </>
  );
};

export default PageShell;
