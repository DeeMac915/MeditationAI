import { useState, useEffect, createContext, useContext } from 'react'
import { supabase } from '../lib/supabase-browser'

const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('AuthProvider: Initializing auth state')
    
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) {
          console.error('AuthProvider: Error getting initial session:', error)
          throw error
        }
        
        console.log('AuthProvider: Initial session:', session?.user?.email || 'No user')
        setUser(session?.user ?? null)
      } catch (error) {
        console.error('AuthProvider: Failed to get initial session:', error.message)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        try {
          console.log('AuthProvider: Auth state changed:', event, session?.user?.email || 'No user')
          setUser(session?.user ?? null)
          setLoading(false)
        } catch (error) {
          console.error('AuthProvider: Error handling auth state change:', error.message)
          setUser(null)
          setLoading(false)
        }
      }
    )

    return () => {
      console.log('AuthProvider: Cleaning up auth subscription')
      subscription?.unsubscribe()
    }
  }, [])

  const signInWithEmail = async (email) => {
    try {
      console.log('AuthProvider: Attempting to sign in with email:', email)
      setLoading(true)
      
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      if (error) {
        console.error('AuthProvider: Sign in error:', error)
        throw error
      }
      
      console.log('AuthProvider: Magic link sent successfully to:', email)
      return { success: true }
    } catch (error) {
      console.error('AuthProvider: Failed to send magic link:', error.message)
      throw new Error(error.message || 'Failed to send magic link')
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      console.log('AuthProvider: Attempting to sign out')
      setLoading(true)
      
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        console.error('AuthProvider: Sign out error:', error)
        throw error
      }
      
      console.log('AuthProvider: Successfully signed out')
      setUser(null)
    } catch (error) {
      console.error('AuthProvider: Failed to sign out:', error.message)
      throw new Error(error.message || 'Failed to sign out')
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    loading,
    signInWithEmail,
    signOut
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  return context
}