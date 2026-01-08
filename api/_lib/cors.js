export function allowOrigin(req, res) {
  const origin = req.headers.origin || '';
  const allowed = [
    process.env.APP_BASE_URL,
    process.env.VITE_APP_BASE_URL,
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || ''}`,
    `https://${process.env.VERCEL_URL || ''}`
  ].filter(Boolean);
  if (origin && allowed.some(a => origin === a)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    return true;
  }
  return false;
}

export function preflight(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.status(204).end();
    return true;
  }
  return false;
}
