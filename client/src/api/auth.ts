import { supabase } from '../lib/supabase-browser';

// Description: Send magic link to user's email
// Endpoint: Supabase Auth
// Request: { email: string }
// Response: { success: boolean, message: string }
export const sendMagicLink = async (email: string) => {
  console.log('API: Sending magic link to:', email);
  console.log('API: Current window location:', window.location.origin);
  
  try {
    console.log('API: Calling supabase.auth.signInWithOtp...');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      console.error('API: Magic link error:', error);
      console.error('API: Error details:', {
        status: error.status,
        message: error.message,
        name: error.name
      });
      throw new Error(error.message);
    }

    console.log('API: Magic link sent successfully');
    return { success: true, message: 'Magic link sent to your email' };
  } catch (error) {
    console.error('API: Exception sending magic link:', error);
    console.error('API: Exception details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    throw new Error(error?.message || 'Failed to send magic link');
  }
};

// Description: Sign out user
// Endpoint: Supabase Auth
// Request: {}
// Response: { success: boolean }
export const logout = async () => {
  console.log('API: Signing out user');
  try {
    console.log('API: Calling supabase.auth.signOut...');
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('API: Logout error:', error);
      console.error('API: Logout error details:', {
        status: error.status,
        message: error.message,
        name: error.name
      });
      throw new Error(error.message);
    }
    console.log('API: Logout successful');
    return { success: true };
  } catch (error) {
    console.error('API: Exception during logout:', error);
    console.error('API: Logout exception details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    throw new Error(error?.message || 'Failed to sign out');
  }
};

// Description: Get current user session
// Endpoint: Supabase Auth
// Request: {}
// Response: { user: User | null, session: Session | null }
export const getCurrentUser = async () => {
  console.log('API: Getting current user');
  try {
    console.log('API: Calling supabase.auth.getUser...');
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) {
      console.error('API: Get user error:', error);
      console.error('API: Get user error details:', {
        status: error.status,
        message: error.message,
        name: error.name
      });
      throw new Error(error.message);
    }
    console.log('API: Current user:', user?.email || 'None');
    if (user) {
      console.log('API: User details:', {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        email_confirmed_at: user.email_confirmed_at
      });
    }
    return { user };
  } catch (error) {
    console.error('API: Exception getting current user:', error);
    console.error('API: Get user exception details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    throw new Error(error?.message || 'Failed to get current user');
  }
};

// Keep old functions for backward compatibility during transition
export const login = async (email: string, password: string) => {
  console.log('API: Old login function called - redirecting to magic link');
  // Mocking the response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('Please use magic link authentication instead'));
    }, 500);
  });
};

export const register = async (email: string, password: string) => {
  console.log('API: Old register function called - redirecting to magic link');
  // Mocking the response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('Please use magic link authentication instead'));
    }, 500);
  });
};