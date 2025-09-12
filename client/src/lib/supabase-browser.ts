import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('Supabase Browser Client: Initializing...');
console.log('Supabase Browser Client: URL:', supabaseUrl);
console.log('Supabase Browser Client: Anon Key:', supabaseAnonKey ? 'Present (length: ' + supabaseAnonKey.length + ')' : 'Missing');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  console.error('VITE_SUPABASE_URL:', supabaseUrl);
  console.error('VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Present' : 'Missing');
  console.error('Available env vars:', Object.keys(import.meta.env).filter(key => key.includes('SUPABASE')));
  throw new Error('Missing Supabase environment variables')
}

console.log('Supabase Browser Client: Creating client');
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
})
console.log('Supabase Browser Client: Client created successfully');

// Test the connection
supabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    console.error('Supabase Browser Client: Connection test failed:', error);
  } else {
    console.log('Supabase Browser Client: Connection test successful, session:', data.session?.user?.email || 'No user');
  }
}).catch(err => {
  console.error('Supabase Browser Client: Connection test exception:', err);
});