import { createClient } from '@supabase/supabase-js';

export async function validateSession(req) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return null;
  const url = process.env.SUPABASE_URL || 'https://ozsizzotfxwqhcfsvwfa.supabase.co';
  const anon = process.env.SUPABASE_ANON_KEY || '';
  const client = createClient(url, anon);
  try {
    const { data } = await client.auth.getUser(token);
    return data?.user || null;
  } catch {
    return null;
  }
}
