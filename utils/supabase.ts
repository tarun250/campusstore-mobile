import 'react-native-url-polyfill/auto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();

function configureSupabase(): { client: SupabaseClient | null; message: string } {
  if (!url || !key?.startsWith('sb_publishable_')) {
    return {
      client: null,
      message: 'Catalogue setup is incomplete. Set the Supabase URL and publishable key, then restart Expo.',
    };
  }

  try {
    return {
      client: createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      }),
      message: '',
    };
  } catch {
    return { client: null, message: 'The Supabase project URL is invalid. Check it and restart Expo.' };
  }
}

const configuration = configureSupabase();
export const supabase = configuration.client;
export const supabaseConfigError = configuration.message;
