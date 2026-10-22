import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Check if valid credentials are provided
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-supabase-project-id.supabase.co' &&
  !supabaseUrl.includes('your-project') &&
  supabaseAnonKey !== 'your-supabase-anon-key-here'
)

// Real Supabase client instance (or dummy instance if credentials aren't set)
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://placeholder-skillswap.supabase.co',
  isSupabaseConfigured ? supabaseAnonKey : 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true
    }
  }
)

console.log(
  `[SkillSwap Campus] Backend Mode: ${
    isSupabaseConfigured ? '🟢 Connected to Live Supabase Cloud' : '🔵 Running in Local Campus Storage Mode (Zero Configuration Required)'
  }`
)
