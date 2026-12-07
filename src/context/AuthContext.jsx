
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import { supabase } from '../../supabase/supabase';

const AuthContext = createContext(null);

export const DEFAULT_CITIZEN = {
  id: null,
  name: '',
  email: '',
  phone: '',
  address: '',
  city: 'Pune',
  locality: '',
  ward: '',
  wardId: '',
  avatar: '',
  role: 'citizen'
};

export const DEFAULT_ADMIN = {
  ...DEFAULT_CITIZEN,
  role: 'admin'
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('citizen');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load profile from Supabase
  const loadProfile = async (authUser) => {
    if (!authUser) {
      setUser(null);
      setRole('citizen');
      setIsAuthenticated(false);
      return;
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    if (error) {
      console.error('Profile fetch error:', error.message);
    }

    const profile = {
      id: authUser.id,
      name: data?.full_name || authUser.user_metadata?.full_name || '',
      email: authUser.email || '',
      phone: data?.phone || authUser.user_metadata?.phone || '',
      address: data?.address || '',
      city: data?.city || authUser.user_metadata?.city || 'Pune',
      locality: data?.locality || authUser.user_metadata?.locality || '',
      ward: data?.ward || '',
      wardId: data?.ward_id || '',
      avatar: data?.avatar_url || '',
      role: data?.role || 'citizen'
    };

    setUser(profile);
    setRole(profile.role);
    setIsAuthenticated(true);
  };

  // Initialize authentication and listen for auth changes
  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error('Session error:', error.message);
      }

      if (mounted) {
        await loadProfile(data?.session?.user || null);

        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      Promise.resolve().then(() => {
        if (mounted) {
          loadProfile(session?.user || null);
        }
      });
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Citizen signup
  const signUp = async ({
    name,
    email,
    password,
    phone,
    locality
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: name.trim(),
          phone: phone.trim(),
          city: 'Pune',
          locality
        }
      }
    });

    if (error) {
      return {
        success: false,
        message: error.message
      };
    }

    if (data.session) {
      await loadProfile(data.user);
    }

    return {
      success: true,
      needsEmailConfirmation: !data.session,
      message: data.session
        ? 'Account created successfully!'
        : 'Account created. Please verify your email before logging in.'
    };
  };

  // Real email and password login
  const login = async (
    email,
    password,
    expectedRole = 'citizen'
  ) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password
    });

    if (error) {
      return {
        success: false,
        message: error.message
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    if (profileError || !profile) {
      await supabase.auth.signOut();

      return {
        success: false,
        message: 'User profile not found. Please contact support.'
      };
    }

    if (profile.role !== expectedRole) {
      await supabase.auth.signOut();

      return {
        success: false,
        message: expectedRole === 'admin'
          ? 'This account is not authorized as a municipal officer.'
          : 'Please use the correct login category for this account.'
      };
    }

    await loadProfile(data.user);

    return {
      success: true,
      role: profile.role,
      user: data.user
    };
  };

  // Forgot password
  const resetPassword = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      {
        redirectTo: `${window.location.origin}/login`
      }
    );

    if (error) {
      return {
        success: false,
        message: error.message
      };
    }

    return {
      success: true
    };
  };

  // Update user profile in Supabase
  const updateProfile = async (updates) => {
    if (!user?.id) {
      return {
        success: false,
        message: 'Please login first.'
      };
    }

    const allowedUpdates = {
      full_name: updates.name,
      phone: updates.phone,
      address: updates.address,
      city: updates.city,
      locality: updates.locality,
      ward: updates.ward,
      ward_id: updates.wardId,
      avatar_url: updates.avatar
    };

    // Remove fields that were not provided
    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    const { data, error } = await supabase
      .from('profiles')
      .update({
        ...allowedUpdates,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select('id');

    if (error) {
      console.error('Profile update error:', error.message);

      return {
        success: false,
        message: error.message
      };
    }

    // Verify that a profile row was actually updated
    if (!data || data.length === 0) {
      return {
        success: false,
        message: 'Profile was not updated. Please check your permissions.'
      };
    }

    // Reload updated profile from Supabase
    const { data: authData } = await supabase.auth.getUser();

    if (authData?.user) {
      await loadProfile(authData.user);
    }

    return {
      success: true,
      message: 'Profile updated successfully!'
    };
  };

  // Logout
  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return {
        success: false,
        message: error.message
      };
    }

    setUser(null);
    setRole('citizen');
    setIsAuthenticated(false);

    return {
      success: true
    };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        loading,
        isAdmin: role === 'admin',
        isCitizen: role === 'citizen',
        signUp,
        login,
        logout,
        resetPassword,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
