// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    detectSessionInUrl: true,
  },
});
// ```

// ---

// ### ফাইল ৪: Root এ `.env` ফাইল তৈরি করুন
// ```
// VITE_SUPABASE_URL=your_url_here
// VITE_SUPABASE_ANON_KEY=your_key_here