import { createClient } from '@supabase/supabase-js';
import { triggerRestore } from './db-wake.js';

// Variables serveur uniquement : ne jamais exposer la clé secrète dans VITE_*.
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  throw new Error(
    'Configuration Supabase serveur manquante : définir SUPABASE_URL et SUPABASE_SECRET_KEY (ou SUPABASE_SERVICE_ROLE_KEY) dans Vercel.'
  );
}

const supabase = createClient(supabaseUrl, supabaseSecretKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  global: {
    fetch: async (url, options) => {
      const response = await fetch(url, options);
      if (!response.ok && response.status >= 500) triggerRestore();
      return response;
    },
  },
});

export default supabase;
