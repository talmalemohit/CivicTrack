import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext();

export const CITIZEN_USER = {
  id: 'usr-101',
  name: 'Rajesh Sharma',
  email: 'rajesh.sharma@example.com',
  phone: '+91 98765-43210',
  ward: 'Ward 12 – Civil Lines',
  wardId: 'ward-12',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'citizen',
  citizenSince: 'Aug 2024',
  trustScore: '96%'
};

export const ADMIN_USER = {
  id: 'adm-004',
  name: 'Er. Vivek Verma',
  email: 'vivek.verma@nagarnigam.gov.in',
  designation: 'Zonal Executive Officer (Zone 2)',
  department: 'Municipal Operations & Grievance Cell',
  employeeId: 'NN-EMP-4089',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  role: 'admin'
};

export function AuthProvider({ children }) {
  const [role, setRole] = useState(() => {
    return localStorage.getItem('nagarconnect_role') || 'citizen';
  });

  const [user, setUser] = useState(() => {
    const savedRole = localStorage.getItem('nagarconnect_role') || 'citizen';
    return savedRole === 'admin' ? ADMIN_USER : CITIZEN_USER;
  });

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync session and profile if Supabase is connected
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user);
      }
      setLoading(false);
    });

    // Listen to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user);
      } else {
        // Logged out
        setRole('citizen');
        setUser(CITIZEN_USER);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch user profile from public.profiles table
  const fetchProfile = async (authUser) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (data && !error) {
        const userRole = data.role || 'citizen';
        setRole(userRole);
        localStorage.setItem('nagarconnect_role', userRole);

        setUser({
          id: data.id,
          name: data.name || authUser.email?.split('@')[0],
          email: data.email || authUser.email,
          phone: data.phone || '+91 98765-43210',
          ward: data.ward || 'Ward 12 – Civil Lines',
          wardId: 'ward-12',
          role: userRole,
          designation: data.department || (userRole === 'admin' ? 'Zonal Officer' : 'Citizen'),
          department: data.department || 'Municipal Operations',
          employeeId: data.employee_id || 'NN-EMP-001',
          avatar: data.avatar_url || (userRole === 'admin' ? ADMIN_USER.avatar : CITIZEN_USER.avatar)
        });
      } else {
        // Fallback to auth metadata
        const meta = authUser.user_metadata || {};
        const userRole = meta.role || 'citizen';
        setRole(userRole);
        setUser({
          id: authUser.id,
          name: meta.name || authUser.email?.split('@')[0],
          email: authUser.email,
          phone: meta.phone || '+91 98765-43210',
          ward: meta.ward || 'Ward 12 – Civil Lines',
          role: userRole,
          designation: meta.department || (userRole === 'admin' ? 'Zonal Officer' : 'Citizen'),
          avatar: meta.avatar || (userRole === 'admin' ? ADMIN_USER.avatar : CITIZEN_USER.avatar)
        });
      }
    } catch (err) {
      console.warn('Error fetching Supabase profile:', err);
    }
  };

  // Sign up with Supabase
  const signupWithSupabase = async (email, password, metadata = {}) => {
    if (!isSupabaseConfigured) {
      // Demo fallback: simulate instant signup & login
      const userRole = metadata.role || 'citizen';
      setRole(userRole);
      const newUser = {
        id: `usr-${Date.now()}`,
        name: metadata.name || email.split('@')[0],
        email: email,
        phone: metadata.phone || '+91 98765-43210',
        ward: metadata.ward || 'Ward 12 – Civil Lines',
        wardId: 'ward-12',
        role: userRole,
        avatar: userRole === 'admin' ? ADMIN_USER.avatar : CITIZEN_USER.avatar
      };
      setUser(newUser);
      localStorage.setItem('nagarconnect_role', userRole);
      return { data: { user: newUser }, error: null };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      });
      return { data, error };
    } catch (err) {
      return { data: null, error: err };
    }
  };

  // Login with Supabase
  const loginWithSupabase = async (email, password) => {
    if (!isSupabaseConfigured) {
      // Demo fallback: check if admin email or citizen
      const isAdminEmail = email.toLowerCase().includes('admin') || email.toLowerCase().includes('nagarnigam.gov');
      const userRole = isAdminEmail ? 'admin' : 'citizen';
      setRole(userRole);
      const loggedUser = isAdminEmail
        ? { ...ADMIN_USER, email }
        : { ...CITIZEN_USER, email };
      setUser(loggedUser);
      localStorage.setItem('nagarconnect_role', userRole);
      return { data: { user: loggedUser }, error: null };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      return { data, error };
    } catch (err) {
      return { data: null, error: err };
    }
  };

  const switchRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('nagarconnect_role', newRole);
    if (newRole === 'admin') {
      setUser(ADMIN_USER);
    } else {
      setUser(CITIZEN_USER);
    }
  };

  const loginAsCitizen = (customData = {}) => {
    setRole('citizen');
    localStorage.setItem('nagarconnect_role', 'citizen');
    setUser({ ...CITIZEN_USER, ...customData });
  };

  const loginAsAdmin = (customData = {}) => {
    setRole('admin');
    localStorage.setItem('nagarconnect_role', 'admin');
    setUser({ ...ADMIN_USER, ...customData });
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setRole('citizen');
    localStorage.setItem('nagarconnect_role', 'citizen');
    setUser(CITIZEN_USER);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        session,
        loading,
        isSupabaseConfigured,
        isAdmin: role === 'admin',
        isCitizen: role === 'citizen',
        switchRole,
        loginAsCitizen,
        loginAsAdmin,
        loginWithSupabase,
        signupWithSupabase,
        logout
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
