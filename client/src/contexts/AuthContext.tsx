import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "../lib/supabase-browser";
import { sendMagicLink as apiSendMagicLink, logout as apiLogout } from "../api/auth";
import type { User } from "@supabase/supabase-js";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  sendMagicLink: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('AuthProvider: Initializing auth state');
    
    // Get initial session
    const getInitialSession = async () => {
      try {
        console.log('AuthProvider: Getting initial session');
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('AuthProvider: Error getting initial session:', error);
          console.error('AuthProvider: Error code:', error.status);
          console.error('AuthProvider: Error message:', error.message);
        } else {
          console.log('AuthProvider: Initial session:', session?.user?.email || 'No user');
          if (session?.user) {
            console.log('AuthProvider: User found in session:', {
              id: session.user.id,
              email: session.user.email,
              created_at: session.user.created_at
            });
          }
          setUser(session?.user ?? null);
        }
      } catch (error) {
        console.error('AuthProvider: Exception getting initial session:', error);
        console.error('AuthProvider: Exception details:', {
          name: error.name,
          message: error.message,
          stack: error.stack
        });
      } finally {
        setLoading(false);
        console.log('AuthProvider: Initial session check complete');
      }
    };

    getInitialSession();

    // Listen for auth changes
    console.log('AuthProvider: Setting up auth state listener');
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('AuthProvider: Auth state changed:', event, session?.user?.email || 'No user');
        console.log('AuthProvider: Auth event details:', {
          event,
          hasSession: !!session,
          hasUser: !!session?.user,
          userId: session?.user?.id,
          userEmail: session?.user?.email
        });
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => {
      console.log('AuthProvider: Cleaning up auth listener');
      subscription.unsubscribe();
    };
  }, []);

  const sendMagicLink = async (email: string) => {
    console.log('AuthProvider: Sending magic link to:', email);
    try {
      console.log('AuthProvider: Calling apiSendMagicLink...');
      await apiSendMagicLink(email);
      console.log('AuthProvider: Magic link sent successfully');
    } catch (error) {
      console.error('AuthProvider: Failed to send magic link:', error);
      console.error('AuthProvider: Magic link error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      throw new Error(error?.message || 'Failed to send magic link');
    }
  };

  const logout = async () => {
    console.log('AuthProvider: Logging out user');
    try {
      console.log('AuthProvider: Calling apiLogout...');
      await apiLogout();
      setUser(null);
      console.log('AuthProvider: Logout successful');
    } catch (error) {
      console.error('AuthProvider: Logout failed:', error);
      console.error('AuthProvider: Logout error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      throw new Error(error?.message || 'Logout failed');
    }
  };

  console.log('AuthProvider: Current state - user:', user?.email || 'None', 'loading:', loading);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      sendMagicLink,
      logout,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}