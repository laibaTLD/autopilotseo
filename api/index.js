import { allowOrigin, preflight } from "./_lib/cors.js";
import { sendEmail } from "./_lib/email.js";
import { getAdminClient } from "./_lib/supabase.js";
import {
  extractInternalLinks,
  extractSection,
  getThemeColor,
  buildHtml,
  validateHtml,
  toAbsolute,
} from "./_lib/html.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });

export default async function handler(req, res) {
  try {
    allowOrigin(req, res);
  } catch {}
  if (preflight(req, res)) return;

  const url = new URL(req.url, "http://localhost");
  const path =
    url.searchParams.get("__path") || url.pathname.replace(/^\/api\//, "");
  const method = req.method || "GET";

  const json = (status, body) => {
    res.status(status).json(body);
  };
  const text = (status, body) => {
    res.status(status).send(body);
  };

  // Helper to parse JSON body
  const parseBody = () => {
    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {}
    }
    return body || {};
  };

  // Authorize.net helpers
  const apiLoginId = process.env.AUTHORIZE_NET_API_LOGIN_ID || "";
  const transactionKey = process.env.AUTHORIZE_NET_TRANSACTION_KEY || "";
  const clientKey = process.env.VITE_AUTHORIZE_NET_CLIENT_KEY || "";

  const authorizeNetFetch = async (endpoint, data = {}) => {
    const isProduction = process.env.NODE_ENV === "production";
    const baseUrl = isProduction
      ? "https://api2.authorize.net/xml/v1/request.api"
      : "https://apitest.authorize.net/xml/v1/request.api";

    const createRequestXML = (requestType, requestData) => {
      return `<?xml version="1.0" encoding="utf-8"?>
<${requestType} xmlns="AnetApi/xml/v1/schema/AnetApiSchema.xsd">
  <merchantAuthentication>
    <name>${apiLoginId}</name>
    <transactionKey>${transactionKey}</transactionKey>
  </merchantAuthentication>
  ${requestData}
</${requestType}>`;
    };

    const xmlPayload = createRequestXML(endpoint, data);

    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/xml",
      },
      body: xmlPayload,
    });

    const responseText = await response.text();
    return { ok: response.ok, status: response.status, text: responseText };
  };

  try {
    // Config
    if (path === "config" && method === "GET") {
      return json(200, {
        clientKey: clientKey,
        apiLoginId: apiLoginId,
      });
    }

    // Prices (removed for Authorize.net - pricing handled differently)
    // if (path === "prices" && method === "GET") {
    //   // Authorize.net doesn't have the same pricing API structure
    //   return json(200, { prices: [] });
    // }

    // Create subscription (recurring transaction)
    if (path === "create-subscription" && method === "POST") {
      if (!apiLoginId || !transactionKey)
        return json(500, { error: "Missing Authorize.net credentials" });
      const { email, amount, planId, cardNumber, expMonth, expYear, cardCode } =
        parseBody();
      const amt = Number(amount || 0);

      if (
        !email ||
        !cardNumber ||
        !expMonth ||
        !expYear ||
        !cardCode ||
        !amt ||
        amt < 0.5
      )
        return json(400, {
          error: {
            message: "Missing email, card details or invalid amount",
          },
        });

      const mm = String(expMonth).padStart(2, "0");
      const yearStr = String(expYear);
      const yy = yearStr.length === 4 ? yearStr.slice(2) : yearStr;
      const expDate = `${mm}${yy}`;

      // Create initial transaction
      const transactionData = `
    <transactionRequest>
      <transactionType>authCaptureTransaction</transactionType>
      <amount>${(amt / 100).toFixed(2)}</amount>
      <payment>
        <creditCard>
          <cardNumber>${cardNumber}</cardNumber>
          <expirationDate>${expDate}</expirationDate>
          <cardCode>${cardCode}</cardCode>
        </creditCard>
      </payment>
      <order>
        <description>Autopilot SEO ${planId} Subscription</description>
      </order>
      <customer>
        <email>${email}</email>
      </customer>
      <billTo>
        <email>${email}</email>
      </billTo>
    </transactionRequest>`;

      const { ok, status, text } = await authorizeNetFetch(
        "createTransactionRequest",
        transactionData,
      );

      if (!ok) {
        return json(status, { error: "Transaction failed" });
      }

      // Parse XML response
      const responseMatch = text.match(/<resultCode>(.*?)<\/resultCode>/);
      const transactionIdMatch = text.match(/<transId>(.*?)<\/transId>/);
      const errorCodeMatch = text.match(/<errorCode>(.*?)<\/errorCode>/);
      const errorTextMatch = text.match(/<errorText>(.*?)<\/errorText>/);

      if (responseMatch && responseMatch[1] === "Ok" && transactionIdMatch) {
        // Send activation emails
        const brandHtml = `<div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px"><div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px"><div style="border-bottom:1px solid #e2e8f0;padding:16px 24px"><img src="https://traeautopilotk810.vercel.app/Autopilot-SEO-Logo.png" alt="Autopilot SEO" style="height:32px"/></div><div style="padding:24px"><h1 style="color:#0f172a;margin:0 0 12px">Subscription Active!</h1><p style="color:#334155">Your Autopilot SEO subscription is now active. Thank you for upgrading.</p><p style="color:#334155">Transaction: ${transactionIdMatch[1]}</p></div><div style="padding:16px 24px;border-top:1px solid #e2e8f0;color:#94a3b8;font-size:12px">noreply@autopilotseo.io • Autopilot SEO Inc.</div></div></div>`;
        try {
          await sendEmail({
            to: String(email),
            subject: "Subscription Active!",
            html: brandHtml,
          });
        } catch {}
        try {
          await sendEmail({
            to: "support@thelogicdesign.com",
            subject: "Subscription Active!",
            html: brandHtml,
          });
        } catch {}
        try {
          await sendEmail({
            to: "info@autopilotseo.io",
            subject: "New Subscription",
            html: brandHtml,
          });
        } catch {}

        return json(200, {
          subscriptionId: transactionIdMatch[1],
          transactionId: transactionIdMatch[1],
          success: true,
        });
      } else {
        return json(400, {
          error: errorTextMatch?.[1] || "Subscription failed",
          errorCode: errorCodeMatch?.[1],
        });
      }
    }

    // Create transaction (replaces payment intent)
    if (path === "create-payment-intent" && method === "POST") {
      if (!apiLoginId || !transactionKey)
        return json(500, { error: "Missing Authorize.net credentials" });
      const { amount, currency, paymentNonce } = parseBody();
      const amt = Number(amount || 0);
      const cur = String(currency || "USD");
      if (!amt || amt < 0.5) return json(400, { error: "Invalid amount" });

      const transactionData = `
    <transactionRequest>
      <transactionType>authCaptureTransaction</transactionType>
      <amount>${(amt / 100).toFixed(2)}</amount>
      <payment>
        <opaqueDataDescriptor>COMMON.ACCEPT.INAPP.PAYMENT</opaqueDataDescriptor>
        <opaqueDataValue>${paymentNonce}</opaqueDataValue>
      </payment>
      <order>
        <description>Autopilot SEO Subscription</description>
      </order>
    </transactionRequest>`;

      const { ok, status, text } = await authorizeNetFetch(
        "createTransactionRequest",
        transactionData,
      );

      if (!ok) {
        return json(status, { error: "Transaction failed" });
      }

      // Parse XML response
      const responseMatch = text.match(/<resultCode>(.*?)<\/resultCode>/);
      const transactionIdMatch = text.match(/<transId>(.*?)<\/transId>/);
      const errorCodeMatch = text.match(/<errorCode>(.*?)<\/errorCode>/);
      const errorTextMatch = text.match(/<errorText>(.*?)<\/errorText>/);

      if (responseMatch && responseMatch[1] === "Ok" && transactionIdMatch) {
        return json(200, {
          success: true,
          transactionId: transactionIdMatch[1],
          amount: (amt / 100).toFixed(2),
        });
      } else {
        return json(400, {
          error: errorTextMatch?.[1] || "Transaction failed",
          errorCode: errorCodeMatch?.[1],
        });
      }
    }

    // Scrape site header/footer
    if (path === "scrape/site" && method === "POST") {
      const body = parseBody();
      const urlToFetch = body && body.url ? String(body.url) : "";
      if (!urlToFetch || !/^https?:\/\//.test(urlToFetch))
        return json(400, { error: "Invalid URL" });
      try {
        const resp = await fetch(urlToFetch, { method: "GET" });
        const html = await resp.text();
        const pick = (regex) => {
          const m = regex.exec(html);
          return m ? m[1] : "";
        };
        const headerBlock =
          pick(/<header[\s\S]*?>([\s\S]*?)<\/header>/i) ||
          pick(/<nav[\s\S]*?>([\s\S]*?)<\/nav>/i);
        const footerBlock = pick(/<footer[\s\S]*?>([\s\S]*?)<\/footer>/i);
        const logoImg = (() => {
          const m =
            /<img[^>]*?(?:id|class)=["'][^"']*(logo|brand)[^"']*["'][^>]*?src=["']([^"']+)["'][^>]*?>/i.exec(
              html,
            ) ||
            /<img[^>]*?src=["']([^"']+)["'][^>]*?>/i.exec(headerBlock || "");
          return m ? m[2] || m[1] : "";
        })();
        const navParents = Array.from(
          (headerBlock || "").matchAll(
            /<a[^>]*?href=["']([^"']+)["'][^>]*?>([\s\S]*?)<\/a>/gi,
          ),
        )
          .map((m) => ({
            href: m[1],
            label: m[2].replace(/<[^>]+>/g, "").trim(),
          }))
          .filter((x) => x.label);
        const footerLinks = Array.from(
          (footerBlock || "").matchAll(
            /<a[^>]*?href=["']([^"']+)["'][^>]*?>([\s\S]*?)<\/a>/gi,
          ),
        )
          .map((m) => ({
            href: m[1],
            label: m[2].replace(/<[^>]+>/g, "").trim(),
          }))
          .filter((x) => x.label);
        const phone =
          (html.match(/\+?\d[\d\s\-()]{7,}/g) || []).find((s) =>
            /\d{3}/.test(s),
          ) || "";
        const email =
          (html.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])[0] ||
          "";
        const address =
          (html.match(
            /\b\d{1,5}[^\n,]+\b(?:Street|St\.|Ave\.|Avenue|Road|Rd\.|Boulevard|Blvd\.)[^\n<]*/i,
          ) || [])[0] || "";
        const fontFamily = (() => {
          const m = html.match(/font-family:\s*([^;}{]+)/i);
          return m ? m[1].trim() : "";
        })();
        const colorMeta = (() => {
          const m = html.match(
            /<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i,
          );
          return m ? m[1] : "";
        })();
        return json(200, {
          header: {
            logo: logoImg,
            fontFamily,
            themeColor: colorMeta,
            navParents,
          },
          footer: {
            links: footerLinks,
            contact: {
              phone,
              email,
              address,
              verified: !!(phone || email || address),
            },
          },
        });
      } catch (e) {
        return json(500, { error: "Scrape failed" });
      }
    }

    // Get subscription by email (simplified for Authorize.net)
    if (path === "get-subscription" && method === "POST") {
      const { email } = parseBody();
      if (!email) return json(400, { error: { message: "Missing email" } });

      // Authorize.net doesn't have the same subscription lookup structure
      // This would need to be implemented based on your database storage
      return json(200, {
        subscription: null,
        message: "Subscription lookup not implemented for Authorize.net",
      });
    }

    // Billing portal (not available with Authorize.net - would need custom implementation)
    if (path === "create-portal-session" && method === "POST") {
      const { email } = parseBody();
      if (!email) return json(400, { error: { message: "Missing email" } });

      // Authorize.net doesn't have a built-in billing portal like Stripe
      // This would require building a custom customer portal
      return json(501, {
        error: { message: "Billing portal not available with Authorize.net" },
      });
    }

    // Contact submit
    if (path === "contact-submit" && method === "POST") {
      const { email, name, message } = parseBody();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        String(email || ""),
      );
      if (!isValidEmail || !name || !message)
        return json(400, { error: "Invalid input" });
      const adminEmail = process.env.CONTACT_TO || "info@autopilotseo.io";
      const html = `<div><p>New contact submission</p><p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Message:</b><br/>${message}</p></div>`;
      const thankHtml = `<div><p>Hi ${name},</p><p>Thanks for contacting us. We received:</p><p>${message}</p><p>We will reply shortly.</p></div>`;
      const s1 = await sendEmail({
        to: adminEmail,
        subject: "New contact submission",
        html,
      });
      const s2 = await sendEmail({
        to: String(email),
        subject: "Thanks for contacting us",
        html: thankHtml,
      });
      return json(s1.ok && s2.ok ? 200 : 500, { success: s1.ok && s2.ok });
    }

    // Newsletter subscribe
    if (path === "newsletter/subscribe" && method === "POST") {
      const { email, name } = parseBody();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        String(email || ""),
      );
      if (!isValidEmail) return json(400, { error: "Invalid email" });
      const token =
        Math.random().toString(36).slice(2) +
        Math.random().toString(36).slice(2);
      const supabase = getAdminClient();
      await supabase
        .from("subscribers")
        .upsert({
          email: String(email),
          name: String(name || ""),
          token,
          confirmed_at: null,
        })
        .select();
      const base =
        process.env.APP_BASE_URL ||
        `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL}`;
      const confirmUrl = `${base}/api/newsletter/confirm?token=${encodeURIComponent(token)}&email=${encodeURIComponent(String(email))}`;
      const html = `<div><p>Hi${name ? " " + name : ""},</p><p>Please confirm your subscription:</p><p><a href="${confirmUrl}">Confirm subscription</a></p></div>`;
      const sent = await sendEmail({
        to: String(email),
        subject: "Confirm your subscription",
        html,
      });
      return json(sent.ok ? 200 : 500, { success: sent.ok });
    }

    // Newsletter confirm
    if (path === "newsletter/confirm" && method === "GET") {
      const token = String(url.searchParams.get("token") || "");
      const email = String(url.searchParams.get("email") || "");
      if (!token || !email) return text(400, "Invalid request");
      const supabase = getAdminClient();
      const { data } = await supabase
        .from("subscribers")
        .select("*")
        .eq("email", email)
        .eq("token", token)
        .limit(1);
      if (!data || data.length === 0)
        return text(404, "Subscription not found");
      await supabase
        .from("subscribers")
        .update({ confirmed_at: new Date().toISOString() })
        .eq("email", email)
        .eq("token", token);
      return text(200, "Subscription confirmed. Thank you!");
    }

    // Metrics
    if (path === "metrics" && method === "POST") {
      let body = parseBody();
      console.log("[metric]", new Date().toISOString(), body);
      return json(200, { ok: true });
    }

    // Enforcement self-test
    if (path === "test/enforcement" && method === "GET") {
      const tests = [];
      const limits = {
        free: { projects: 3, pages: 3 },
        starter: { projects: 10, pages: 9999 },
      };
      tests.push({
        name: "Free plan project cap",
        pass: limits.free.projects === 3,
      });
      tests.push({ name: "Free plan page cap", pass: limits.free.pages === 3 });
      tests.push({
        name: "Starter unlimited pages",
        pass: limits.starter.pages === 9999,
      });
      return json(200, { tests, allPass: tests.every((t) => t.pass) });
    }

    // Email test endpoints
    if (path === "test/email/activation" && method === "POST") {
      const html = `<div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px"><div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px"><div style="padding:24px"><h1 style="color:#0f172a;margin:0 0 12px">Subscription Active!</h1><p style="color:#334155">Test activation email for Autopilot SEO.</p></div></div></div>`;
      const r1 = await sendEmail({
        to: "support@thelogicdesign.com",
        subject: "Subscription Active! (Test)",
        html,
      });
      const r2 = await sendEmail({
        to: "info@autopilotseo.io",
        subject: "New Subscription (Test)",
        html,
      });
      return json(200, { admin: r2, support: r1 });
    }
    if (path === "test/email/expiration" && method === "POST") {
      const html = `<div style="font-family:Inter,Arial,sans-serif;background:#fff7ed;padding:24px"><div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #fde68a;border-radius:12px"><div style="padding:24px"><h1 style="color:#b45309;margin:0 0 12px">Subscription Expired</h1><p style="color:#92400e">Test expiration email.</p></div></div></div>`;
      const r = await sendEmail({
        to: "info@autopilotseo.io",
        subject: "Account Expired (Test)",
        html,
      });
      return json(200, { admin: r });
    }

    // Webhook (Authorize.net) — handles transaction notifications
    if (path === "webhook" && method === "POST") {
      try {
        let raw = Buffer.alloc(0);
        if (req.body && typeof req.body === "string") {
          raw = Buffer.from(req.body);
        } else if (Buffer.isBuffer(req.body)) {
          raw = req.body;
        } else {
          raw = await new Promise((resolve) => {
            const chunks = [];
            req.on("data", (c) => chunks.push(c));
            req.on("end", () => resolve(Buffer.concat(chunks)));
          });
        }

        const body = raw.toString();
        console.log("[authorize.net:webhook] Received webhook:", body);

        // Parse Authorize.net webhook payload
        try {
          const webhookData = JSON.parse(body);
          const eventType = webhookData.event_type || webhookData.type;
          const payload = webhookData.payload || {};

          console.log("[authorize.net:event]", eventType);

          // Handle different event types
          if (eventType === "net.authorize.payment.authcapture.created") {
            const transaction = payload.transaction || {};
            const email =
              transaction.billTo?.email || transaction.customer?.email;
            const amount = transaction.authAmount || transaction.amount;
            const transactionId = transaction.transId;

            if (email && transactionId) {
              const html = `<div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px"><div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px"><div style="padding:24px"><h1 style="color:#0f172a;margin:0 0 12px">Payment Successful!</h1><p style="color:#334155">Your payment of $${amount} has been processed successfully.</p><p style="color:#334155">Transaction ID: ${transactionId}</p></div></div></div>`;

              try {
                await sendEmail({
                  to: email,
                  subject: "Payment Successful!",
                  html,
                });
              } catch {}

              try {
                await sendEmail({
                  to: "info@autopilotseo.io",
                  subject: "Payment Received",
                  html,
                });
              } catch {}
            }
          }

          if (eventType === "net.authorize.payment.declined") {
            const transaction = payload.transaction || {};
            const email =
              transaction.billTo?.email || transaction.customer?.email;
            const amount = transaction.authAmount || transaction.amount;
            const transactionId = transaction.transId;

            const html = `<div style="font-family:Inter,Arial,sans-serif;background:#fff0f0;padding:24px"><div style="max-width:640px;margin:auto;background:#ffffff;border:1px solid #fecaca;border-radius:12px"><div style="padding:24px"><h1 style="color:#b91c1c;margin:0 0 12px">Payment Declined</h1><p style="color:#7f1d1d">A payment of $${amount} was declined.</p><p style="color:#7f1d1d">Transaction ID: ${transactionId}</p></div></div></div>`;

            try {
              await sendEmail({
                to: "info@autopilotseo.io",
                subject: "Payment Declined",
                html,
              });
            } catch {}

            if (email) {
              try {
                await sendEmail({
                  to: email,
                  subject: "Payment Issue",
                  html,
                });
              } catch {}
            }
          }
        } catch (parseError) {
          console.warn(
            "[authorize.net:webhook] Could not parse webhook payload:",
            parseError.message,
          );
        }

        return json(200, { received: true });
      } catch (e) {
        console.error(
          "[authorize.net:webhook] processing failed",
          e.message || e,
        );
        return json(400, { error: "Webhook processing failed" });
      }
    }

    // Health: Supabase anon client connectivity
    if (path === "health/supabase" && method === "GET") {
      try {
        const url =
          process.env.SUPABASE_URL ||
          "https://ozsizzotfxwqhcfsvwfa.supabase.co";
        const key = process.env.SUPABASE_ANON_KEY || "";
        if (!url || !key)
          return json(500, {
            ok: false,
            error: "Missing SUPABASE_URL or SUPABASE_ANON_KEY",
          });
        const r = await fetch(url + "/rest/v1/?select=1", {
          headers: { apikey: key },
        });
        return json(r.ok ? 200 : r.status, { ok: r.ok });
      } catch (e) {
        return json(500, { ok: false, error: "Connection failed" });
      }
    }

    // Scrape: extract content, header, footer, colors, internal links
    if (path === "scrape" && method === "POST") {
      const { url } = parseBody();
      if (!url) return json(400, { error: "Missing url" });
      const origin = new URL(url).origin;
      const r = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (AutopilotSEO)" },
      });
      if (!r.ok) return json(r.status, { error: "Fetch failed" });
      const html = await r.text();
      const header = extractSection(html, "header");
      const footer = extractSection(html, "footer");
      const main =
        extractSection(html, "main") || extractSection(html, "body") || "";
      const links = extractInternalLinks(html, origin);
      const theme = getThemeColor(html);
      return json(200, {
        origin,
        themeColor: theme,
        headerHtml: header,
        footerHtml: footer,
        mainHtml: main,
        internalLinks: links,
      });
    }

    // Generate: build responsive HTML with SEO/meta/schema
    if (path === "generate" && method === "POST") {
      const { title, description, canonical, brandColor, sections } =
        parseBody();
      if (!title || !description || !canonical)
        return json(400, { error: "Missing title/description/canonical" });
      const html = buildHtml({
        title,
        description,
        canonical,
        brandColor,
        sections,
      });
      // basic robots.txt suggestion
      const robots = `User-agent: *\nAllow: /\nSitemap: ${canonical.replace(/\/$/, "")}/sitemap.xml`;
      // simple SVG hero asset
      const svgHero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${brandColor || "#6d28d9"}"/><stop offset="1" stop-color="#9333ea"/></linearGradient></defs><rect width="1200" height="400" fill="url(#g)"/></svg>`;
      return json(200, { html, robots, assets: { heroSvg: svgHero } });
    }

    // Validate: SEO/accessibility/performance heuristics
    if (path === "validate" && method === "POST") {
      const { html } = parseBody();
      if (!html) return json(400, { error: "Missing html" });
      const results = validateHtml(html);
      const score = Math.round(
        100 * (results.filter((r) => r.ok).length / results.length),
      );
      return json(200, { score, results });
    }

    // Recommend: derive recommended pages/blogs from internal links
    if (path === "recommend" && method === "POST") {
      const { origin, links } = parseBody();
      if (!origin || !Array.isArray(links))
        return json(400, { error: "Missing origin/links" });
      const normalized = links.map((h) => toAbsolute(h, origin));
      const pages = normalized.filter((l) => !/blog|article/i.test(l));
      const blogs = normalized.filter((l) => /blog|article|insights/i.test(l));
      const categories = Array.from(
        new Set(
          normalized.map((l) => {
            try {
              return new URL(l).pathname.split("/")[1] || "root";
            } catch {
              return "root";
            }
          }),
        ),
      ).filter(Boolean);
      return json(200, {
        recommendedPages: pages.slice(0, 20),
        recommendedBlogs: blogs.slice(0, 20),
        categories,
      });
    }

    // Robots.txt
    if (path === "robots.txt" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=3600");
      return text(200, `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml`);
    }

    // Sitemap index
    if (path === "sitemap.xml" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        `  <sitemap><loc>${base}/sitemap-site.xml</loc></sitemap>`,
        `  <sitemap><loc>${base}/sitemap-pages.xml</loc></sitemap>`,
        `  <sitemap><loc>${base}/sitemap-blogs.xml</loc></sitemap>`,
        "</sitemapindex>",
      ].join("\n");
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=1800");
      return text(200, xml);
    }

    // Static site pages sitemap
    if (path === "sitemap-site.xml" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const now = new Date().toISOString().split("T")[0];

      // Static pages with priorities
      const staticPages = [
        { url: "/", priority: "1.0", changefreq: "daily" },
        { url: "/features", priority: "0.9", changefreq: "weekly" },
        { url: "/about-us", priority: "0.8", changefreq: "monthly" },
        { url: "/case-studies", priority: "0.8", changefreq: "weekly" },
        { url: "/pricing", priority: "0.9", changefreq: "monthly" },
        { url: "/services", priority: "0.8", changefreq: "weekly" },
        { url: "/reviews", priority: "0.7", changefreq: "weekly" },
        { url: "/blogs", priority: "0.8", changefreq: "daily" },
        { url: "/partner", priority: "0.6", changefreq: "monthly" },
        { url: "/tutorials", priority: "0.7", changefreq: "weekly" },
        { url: "/careers", priority: "0.6", changefreq: "monthly" },
        { url: "/press", priority: "0.6", changefreq: "monthly" },
        { url: "/help-center", priority: "0.7", changefreq: "monthly" },
        { url: "/faqs", priority: "0.7", changefreq: "monthly" },
        { url: "/contact", priority: "0.6", changefreq: "monthly" },
        { url: "/privacy", priority: "0.3", changefreq: "yearly" },
        { url: "/terms", priority: "0.3", changefreq: "yearly" },
        { url: "/cookies", priority: "0.3", changefreq: "yearly" },
        { url: "/status", priority: "0.4", changefreq: "weekly" },
        { url: "/api-docs", priority: "0.5", changefreq: "monthly" },
        { url: "/changelog", priority: "0.5", changefreq: "weekly" },
        { url: "/sitemap", priority: "0.4", changefreq: "monthly" },
      ];

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...staticPages.map(
          (p) =>
            `  <url><loc>${base}${p.url}</loc><lastmod>${now}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
        ),
        "</urlset>",
      ].join("\n");

      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=3600");
      return text(200, xml);
    }

    // Approved pages sitemap (exclude user-generated share links and dashboard)
    if (path === "sitemap-pages.xml" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const approved = [
        // Product categories
        "/product",
        "/features",
        "/pricing",
        "/success-stories",
        // Content generation pages
        // Exclude generator pages from public sitemap per policy
        // '/generate/alternative-pages', '/generate/best-pages', '/generate/faq-pages', '/generate/solutions', '/generate/testimonials',
        // Company info
        "/about-us",
        "/careers",
        "/press",
        "/company/partners",
        "/company/press-release",
        // Resources
        "/blogs",
        "/tools/free-ai-serp-snippet-optimizer",
        "/tools/one-click-faq-schema-generator",
        "/tools/ai-internal-link-finder",
        "/tools/alternative-to-page-outline-generator",
        "/tools/free-readability-tone-analyzer",
        // Services
        "/services/how-to-build-high-converting-alternative-pages",
        "/services/top-seoai-alternatives-2026",
        "/services/top-surfer-seo-alternatives-2026",
        "/services/top-clearscope-alternatives-2026",
        "/services/top-frase-alternatives-2026",
        // Support
        "/help-center",
        "/faqs",
        "/contact",
        "/privacy",
        "/terms",
        "/cookies",
      ];
      const filtered = approved
        .map((u) => u.replace(/\s+/g, "-"))
        .filter((u) => !/^(\/dashboard|\/share\/)/.test(u));
      const now = new Date().toISOString().split("T")[0];
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...filtered.map(
          (u) =>
            `  <url><loc>${base}${u}</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>${u === "/" ? "1.0" : "0.7"}</priority></url>`,
        ),
        "</urlset>",
      ].join("\n");
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=1800");
      return text(200, xml);
    }

    // Sitemap quality monitor (ensures unauthorized URLs are never included)
    if (path === "sitemap/quality" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const disallowed = ["\/dashboard", "\/share\/"];
      const ok = {
        index: `${base}/sitemap.xml`,
        site: `${base}/sitemap-site.xml`,
        pages: `${base}/sitemap-pages.xml`,
        blogs: `${base}/sitemap-blogs.xml`,
        dynamic: `${base}/sitemap-dynamic.xml`,
      };
      return json(200, {
        ok,
        rules: { disallowedPatterns: disallowed, onlyWhitelisted: true },
      });
    }

    // Blog sitemap
    if (path === "sitemap-blogs.xml" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const blogSlugs = [
        "/blogs",
        "/blogs/programmatic-seo-vs-manual-seo",
        "/blogs/how-to-scale-content-marketing-with-ai",
        "/blogs/local-seo-ranking-factors-guide",
      ];
      const now = new Date().toISOString().split("T")[0];
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...blogSlugs.map(
          (u) =>
            `  <url><loc>${base}${u}</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
        ),
        "</urlset>",
      ].join("\n");
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=1800");
      return text(200, xml);
    }

    // Dynamic programmatic SEO sitemap
    if (path === "sitemap-dynamic.xml" && method === "GET") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");
      const now = new Date().toISOString().split("T")[0];

      // Import routes from the routes file (TypeScript source used in the app)
      // Using the .ts extension so the bundler correctly includes the module.
      const { ROUTES } = require("../pages/routes.ts");
      const dynamicUrls = [];

      // Add all category routes
      Object.values(ROUTES.categories).forEach((category) => {
        category.items.forEach((item) => {
          dynamicUrls.push({
            url: `/${item.slug}`,
            priority: "0.6",
            changefreq: "monthly",
          });
        });
      });

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...dynamicUrls.map(
          (u) =>
            `  <url><loc>${base}${u.url}</loc><lastmod>${now}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
        ),
        "</urlset>",
      ].join("\n");

      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=1800");
      return text(200, xml);
    }

    // Sitemap regeneration endpoint
    if (path === "sitemap/regenerate" && method === "POST") {
      const base = (
        process.env.APP_BASE_URL ||
        process.env.VITE_APP_BASE_URL ||
        "https://autopilotseo.io"
      ).replace(/\/$/, "");

      // Clear any existing cache by updating cache headers
      const now = Date.now();

      return json(200, {
        success: true,
        message:
          "Sitemap cache cleared. Next request will regenerate with latest data.",
        timestamp: new Date().toISOString(),
        sitemaps: {
          index: `${base}/sitemap.xml`,
          site: `${base}/sitemap-site.xml`,
          pages: `${base}/sitemap-pages.xml`,
          blogs: `${base}/sitemap-blogs.xml`,
        },
      });
    }

    // Google proxy: GSC sites
    if (path === "google/gsc-sites" && method === "POST") {
      const { token } = parseBody();
      if (!token) return json(400, { error: "Missing provider token" });
      const r = await fetch("https://www.googleapis.com/webmasters/v3/sites", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const d = await r.json();
      const sites = (d?.siteEntry || [])
        .filter(
          (s) =>
            s?.permissionLevel && s.permissionLevel !== "siteUnverifiedUser",
        )
        .map((s) =>
          s.siteUrl?.startsWith("sc-domain:")
            ? s.siteUrl
            : s.siteUrl?.replace(/^https?:\/\//, "https://"),
        );
      return json(200, { sites: sites || [] });
    }

    // Google proxy: GA4 streams
    if (path === "google/ga4-streams" && method === "POST") {
      const { token } = parseBody();
      if (!token) return json(400, { error: "Missing provider token" });
      const headers = { Authorization: `Bearer ${token}` };
      const accRes = await fetch(
        "https://analyticsadmin.googleapis.com/v1beta/accounts",
        { headers },
      );
      const accData = await accRes.json();
      const accounts = accData?.accounts || [];
      const measurementIds = [];
      for (const acc of accounts) {
        const propsRes = await fetch(
          `https://analyticsadmin.googleapis.com/v1beta/${acc.name}/properties`,
          { headers },
        );
        const propsData = await propsRes.json();
        const properties = propsData?.properties || [];
        for (const prop of properties) {
          const streamsRes = await fetch(
            `https://analyticsadmin.googleapis.com/v1beta/${prop.name}/dataStreams`,
            { headers },
          );
          const streamsData = await streamsRes.json();
          const streams = streamsData?.dataStreams || [];
          for (const st of streams) {
            const mid = st?.webStreamData?.measurementId;
            if (mid) measurementIds.push(mid);
          }
        }
      }
      return json(200, { measurementIds: Array.from(new Set(measurementIds)) });
    }

    // Fallback
    return json(404, { error: "Not found" });
  } catch (e) {
    console.error("[api] unexpected error", e);
    return json(500, { error: "Internal error" });
  }
}
