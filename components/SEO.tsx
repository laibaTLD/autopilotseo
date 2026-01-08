import React from "react";
import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: string;
  twitterCard?: string;
  noIndex?: boolean;
}

const SEO: React.FC<SEOProps> = ({
  title = "Grow Your Website SEO With AI Automation - Autopilot SEO",
  description = "Autopilot SEO Is an AI Powered Agent.Want to grow your website in a Seconds choose Autopilot SEO and enhance your website progress.",
  keywords = "AI SEO automation, programmatic SEO, keyword research, content optimization, on-page SEO, SEO automation platform",
  ogImage = "/og-image.jpg",
  ogUrl = typeof window !== "undefined" ? window.location.href : "",
  ogType = "website",
  twitterCard = "summary_large_image",
  noIndex = false,
}) => {
  const siteName = "AutoPilot SEO";
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return (
    <Helmet defer={false}>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Canonical URL */}
      <link rel="canonical" href={ogUrl} />

      {/* Robots */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional Meta */}
      <meta charSet="utf-8" />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: siteName,
          description: description,
          url: ogUrl,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
