import { createClient } from '@supabase/supabase-js';

// Get these from your Supabase dashboard or provide safe fallbacks for UI to work
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://example.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'public-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);
