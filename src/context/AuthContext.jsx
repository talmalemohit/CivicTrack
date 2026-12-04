import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const DEFAULT_CITIZEN = {
  id: 'usr-pune-101',
  name: 'Aditya Patil',
  email: 'aditya.patil@example.com',
  phone: '+91 98220-43210',
  city: 'Pune',
  locality: 'Baner',
  ward: 'Ward 14 – Baner & Balewadi',
  wardId: 'ward-baner',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'citizen',
  citizenSince: 'Jan 2024',
  trustScore: '98%'
};

export const DEFAULT_ADMIN = {
  id: 'pmc-off-402',
  name: 'Er. Rahul Deshmukh',
  email: 'rahul.deshmukh@punecorporation.gov.in',
  designation: 'Executive Engineer (Zone 3 - West Pune)',
  department: 'Water Supply & Municipal Operations (PMC)',
  employeeId: 'PMC-ENG-402',
  city: 'Pune',
  ward: 'Zone 3 (Baner / Kothrud / Aundh)',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  role: 'admin'
};

export function AuthProvider({ children }) {
  // Check if authenticated in localStorage (defaults to false for first time visitors)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('nagarconnect_auth') === 'true';
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('nagarconnect_role') || 'citizen';
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('nagarconnect_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error('Failed to parse saved user', e);
      }
    }
    const currentRole = localStorage.getItem('nagarconnect_role') || 'citizen';
    return currentRole === 'admin' ? DEFAULT_ADMIN : DEFAULT_CITIZEN;
  });

  const [loading, setLoading] = useState(false);

  // Demo Login: Accept any input or blank inputs without errors
  const loginDemo = (selectedRole = 'citizen', credentials = {}) => {
    const { identifier, email, employeeId, name } = credentials;

    let targetRole = selectedRole;
    const inputId = (identifier || email || employeeId || '').toLowerCase().trim();

    // Auto-detect admin if email/ID contains admin/officer/pmc
    if (inputId.includes('admin') || inputId.includes('officer') || inputId.includes('pmc') || inputId.includes('gov')) {
      targetRole = 'admin';
    }

    let newUserProfile;
    if (targetRole === 'admin') {
      newUserProfile = {
        ...DEFAULT_ADMIN,
        email: inputId || DEFAULT_ADMIN.email,
        name: name || (inputId ? inputId.split('@')[0].replace('.', ' ') : DEFAULT_ADMIN.name)
      };
    } else {
      newUserProfile = {
        ...DEFAULT_CITIZEN,
        email: inputId || DEFAULT_CITIZEN.email,
        name: name || (inputId ? inputId.split('@')[0].replace('.', ' ') : DEFAULT_CITIZEN.name)
      };
    }

    // Persist session
    setIsAuthenticated(true);
    setRole(targetRole);
    setUser(newUserProfile);

    localStorage.setItem('nagarconnect_auth', 'true');
    localStorage.setItem('nagarconnect_role', targetRole);
    localStorage.setItem('nagarconnect_user', JSON.stringify(newUserProfile));

    return { success: true, role: targetRole, user: newUserProfile };
  };

  // Quick 1-click citizen demo login
  const loginAsCitizen = (custom = {}) => {
    return loginDemo('citizen', { ...custom });
  };

  // Quick 1-click officer demo login
  const loginAsAdmin = (custom = {}) => {
    return loginDemo('admin', { ...custom });
  };

  // Switch role between citizen and admin on the fly
  const switchRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('nagarconnect_role', newRole);
    const updatedUser = newRole === 'admin' ? DEFAULT_ADMIN : DEFAULT_CITIZEN;
    setUser(updatedUser);
    localStorage.setItem('nagarconnect_user', JSON.stringify(updatedUser));
  };

  // Proper Logout: clears auth and forces user back to login page
  const logout = () => {
    setIsAuthenticated(false);
    setUser(DEFAULT_CITIZEN);
    setRole('citizen');
    localStorage.removeItem('nagarconnect_auth');
    localStorage.removeItem('nagarconnect_role');
    localStorage.removeItem('nagarconnect_user');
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
        loginDemo,
        loginAsCitizen,
        loginAsAdmin,
        switchRole,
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
