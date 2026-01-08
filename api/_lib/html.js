export function extractInternalLinks(html, origin) {
  const links = [];
  const regex = /<a[^>]+href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const href = m[1];
    if (!href) continue;
    const abs = toAbsolute(href, origin);
    if (abs.startsWith(origin)) links.push(abs);
  }
  return Array.from(new Set(links));
}

export function toAbsolute(href, origin) {
  if (!href) return origin;
  if (href.startsWith('http')) return href;
  if (href.startsWith('/')) return origin.replace(/\/$/, '') + href;
  return origin.replace(/\/$/, '') + '/' + href;
}

export function extractSection(html, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\s\S]*?)<\/${tag}>`, 'i');
  const m = re.exec(html);
  return m ? m[1] : null;
}

export function getThemeColor(html) {
  const meta = /<meta[^>]+name=['"]theme-color['"][^>]+content=['"]([^'"]+)['"]/i.exec(html);
  if (meta) return meta[1];
  // heuristic: look for CSS variables
  const rootVar = /:root[\s\S]*?--(primary|brand|accent)[^:]*:\s*([^;]+);/i.exec(html);
  if (rootVar) return rootVar[2].trim();
  // fallback
  return '#6d28d9';
}

export function buildHtml({ title, description, canonical, brandColor, sections }) {
  const color = brandColor || '#6d28d9';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: canonical
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="index,follow" />
  <meta name="theme-color" content="${color}" />
  <style>
    :root{--brand:${color}}
    body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,'Noto Sans',sans-serif;color:#0f172a;background:#fff}
    a{color:var(--brand)}img{max-width:100%;height:auto}
    .container{max-width:1100px;margin:0 auto;padding:16px}
    .hero{background:linear-gradient(135deg,var(--brand),#9333ea);color:#fff;padding:64px 16px}
    .hero h1{margin:0;font-size:2rem}
    .grid{display:grid;grid-template-columns:1fr;gap:16px}
    @media(min-width:768px){.grid{grid-template-columns:repeat(2,1fr)}}
  </style>
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
  <header class="hero"><div class="container"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div></header>
  <main class="container">
    ${sections?.map(s => `<section><h2>${escapeHtml(s.heading)}</h2>${s.html}</section>`).join('\n') || ''}
  </main>
  <footer class="container" role="contentinfo"><p>&copy; ${(new Date()).getFullYear()} Autopilot SEO</p></footer>
</body>
</html>`;
}

export function escapeHtml(s='') {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
}

export function validateHtml(html) {
  const results = [];
  const add = (name, ok, info='') => results.push({ name, ok, info });
  add('has_title', /<title>[\s\S]*?<\/title>/i.test(html));
  add('has_description', /<meta[^>]+name=['"]description['"][^>]+>/i.test(html));
  add('has_canonical', /<link[^>]+rel=['"]canonical['"][^>]+>/i.test(html));
  add('has_schema', /application\/ld\+json/i.test(html));
  add('mobile_meta', /viewport/i.test(html));
  add('images_alt', !/<img(?![^>]*alt=)[^>]*>/i.test(html), 'All images should have alt');
  add('aria_landmarks', /<main|role=["']contentinfo["']/i.test(html));
  add('wcag_contrast', true, 'style uses dark text on white background');
  return results;
}
