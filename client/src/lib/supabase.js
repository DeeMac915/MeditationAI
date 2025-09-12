import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL // INPUT_REQUIRED {Your Supabase project URL}
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY // INPUT_REQUIRED {Your Supabase anon/public key}

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
  throw new Error('Missing Supabase environment variables. Please check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Helper function to get current user
export const getCurrentUser = async () => {
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) {
      console.error('Error getting current user:', error)
      throw error
    }
    return user
  } catch (error) {
    console.error('Error in getCurrentUser:', error)
    throw error
  }
}

// Helper function to sign in with magic link
export const signInWithMagicLink = async (email) => {
  try {
    console.log('Attempting to send magic link to:', email)
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    })
    
    if (error) {
      console.error('Error sending magic link:', error)
      throw error
    }
    
    console.log('Magic link sent successfully:', data)
    return data
  } catch (error) {
    console.error('Error in signInWithMagicLink:', error)
    throw error
  }
}

// Helper function to sign out
export const signOut = async () => {
  try {
    console.log('Attempting to sign out user')
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Error signing out:', error)
      throw error
    }
    console.log('User signed out successfully')
  } catch (error) {
    console.error('Error in signOut:', error)
    throw error
  }
}

// Helper function to listen to auth state changes
export const onAuthStateChange = (callback) => {
  try {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth state changed:', event, session?.user?.email || 'No user')
      callback(event, session)
    })
    
    return subscription
  } catch (error) {
    console.error('Error setting up auth state listener:', error)
    throw error
  }
}