import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qcbrtoglfzboesynkruh.supabase.co'
const supabaseKey = 'sb_publishable_wM6HLGon1HgLV7yQyNKxmw_3M_7sK9X'

export const supabase = createClient(supabaseUrl, supabaseKey)