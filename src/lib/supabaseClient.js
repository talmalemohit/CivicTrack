import { createClient } from '@supabase/supabase-js';

// Retrieve credentials from environment variables or fallback
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('your-anon-key')
);

// Fallback dummy URL to prevent createClient from throwing on initialization if keys aren't set yet
const validUrl = isSupabaseConfigured ? supabaseUrl : 'https://dummy-civitrack.supabase.co';
const validKey = isSupabaseConfigured ? supabaseAnonKey : 'dummy-anon-key-placeholder';

export const supabase = createClient(validUrl, validKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
