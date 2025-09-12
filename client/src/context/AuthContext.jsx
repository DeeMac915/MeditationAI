import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase-browser'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('AuthContext: Initializing auth state')
    
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) {
          console.error('AuthContext: Error getting initial session:', error)
        } else {
          console.log('AuthContext: Initial session:', session?.user?.email || 'No user')
          setUser(session?.user ?? null)
        }
      } catch (error) {
        console.error('AuthContext: Error in getInitialSession:', error)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        try {
          console.log('AuthContext: Auth state changed:', event, session?.user?.email || 'No user')
          setUser(session?.user ?? null)
          setLoading(false)
        } catch (error) {
          console.error('AuthContext: Error handling auth state change:', error)
        }
      }
    )

    return () => {
      console.log('AuthContext: Cleaning up auth listener')
      subscription?.unsubscribe()
    }
  }, [])

  const signInWithEmail = async (email) => {
    try {
      console.log('AuthContext: Attempting to sign in with email:', email)
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      if (error) {
        console.error('AuthContext: Sign in error:', error)
        throw new Error(error.message)
      }
      
      console.log('AuthContext: Magic link sent successfully to:', email)
      return { success: true }
    } catch (error) {
      console.error('AuthContext: Error in signInWithEmail:', error)
      throw error
    }
  }

  const signOut = async () => {
    try {
      console.log('AuthContext: Attempting to sign out')
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        console.error('AuthContext: Sign out error:', error)
        throw new Error(error.message)
      }
      
      console.log('AuthContext: Signed out successfully')
      setUser(null)
    } catch (error) {
      console.error('AuthContext: Error in signOut:', error)
      throw error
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