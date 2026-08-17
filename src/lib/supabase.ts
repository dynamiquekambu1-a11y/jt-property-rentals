import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.error(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. ' +
      'Copy .env.example to .env and fill in your Supabase project values.'
  )
}

// This is the public anon key only. It is safe to expose in the
// frontend bundle — never put the service_role key here.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const MEDIA_BUCKET = 'property-media'
