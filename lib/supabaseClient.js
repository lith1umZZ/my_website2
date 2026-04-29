import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

let supabase = null
if(SUPABASE_URL && SUPABASE_ANON_KEY){
	supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
} else {
	// Lightweight stub to avoid server crashes when env vars are missing.
	supabase = {
		storage: {
			from: (_bucket) => ({
				list: async (_path) => ({ data: [], error: null }),
				getPublicUrl: (_name) => ({ publicURL: '' }),
				remove: async (_names) => ({ data: null, error: { message: 'Supabase not configured' } })
			})
		}
	}
}

export { supabase }
