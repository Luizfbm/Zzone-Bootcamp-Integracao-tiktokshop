import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qpivkkanalgkkvfcaucw.supabase.co';

// Detect environment and use appropriate env variable
//  Browser (Vite): use import.meta.env
// Node.js (tsx/node): use process.env  
let supabaseKey = '';

if (typeof import.meta !== 'undefined' && import.meta.env) {
    // Browser environment
    supabaseKey = import.meta.env.VITE_SUPABASE_KEY || '';
} else if (typeof process !== 'undefined' && process.env) {
    // Node.js environment
    supabaseKey = process.env.VITE_SUPABASE_KEY || process.env.SUPABASE_KEY || '';
}

if (!supabaseKey) {
    console.warn('⚠️ Supabase key not found. Add VITE_SUPABASE_KEY to your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
