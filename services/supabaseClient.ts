
import { createClient } from '@supabase/supabase-js';

// Helper to safely get env vars without crashing if process is undefined
const getEnv = (key: string) => {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env[key];
    }
  } catch (e) {
    // Ignore errors
  }
  return undefined;
};

// These are populated by the user or environment
// Using the specific keys provided by the user as fallback
const supabaseUrl = getEnv('SUPABASE_URL') || 'https://ozsizzotfxwqhcfsvwfa.supabase.co';
const supabaseKey = getEnv('SUPABASE_ANON_KEY') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96c2l6em90Znh3cWhjZnN2d2ZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzNDM0NTQsImV4cCI6MjA3ODkxOTQ1NH0.U2AM5ZBbD8nRvHlpyYKLD_g4BOdcENuhmIbwg-w9qpQ';
const rawBase = getEnv('VITE_APP_BASE_URL') || 'https://autopilotseo.io';
export const APP_BASE_URL = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

let client = null;

try {
  // Ensure URL is valid and Key is present before initializing
  if (supabaseUrl && supabaseKey && supabaseUrl.startsWith('http')) {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: {
        flowType: 'pkce',
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    });
  }
} catch (error) {
  console.warn("Supabase client could not be initialized:", error);
}

export const supabase = client;
