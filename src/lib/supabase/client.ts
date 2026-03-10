import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if we're in a build environment or if keys are missing
const isConfigured = supabaseUrl && supabaseAnonKey;

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as any); // Fallback for build time

export const getSupabase = () => {
  if (!isConfigured) {
    if (typeof window !== 'undefined') {
      console.error('Supabase environment variables are missing');
    }
    // Return a proxy that throws on access to help debugging
    return new Proxy({}, {
      get: () => {
        throw new Error('Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
      }
    }) as any;
  }
  return supabase;
};
