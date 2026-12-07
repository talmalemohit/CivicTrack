
import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import CitizenDashboard from './pages/CitizenDashboard';
import Home from './pages/Home';
import RegisterComplaint from './pages/RegisterComplaint';
import MyComplaints from './pages/MyComplaints';
import MapView from './pages/MapView';
import AdminDashboard from './pages/AdminDashboard';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { useAuth } from './context/AuthContext';
import { supabase } from "../supabase/supabase";

// Route Guard to protect dashboard routes from unauthorized access
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: 'var(--bg-page)',
        color: 'var(--secondary)',
        fontFamily: 'sans-serif',
        fontSize: '1.1rem',
        fontWeight: 600
      }}>
        Loading Civictrack Portal...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <MainLayout>{children}</MainLayout>;
}

export default function App() {
  const { isAuthenticated, role } = useAuth();

  // Temporary Supabase connection initialization test
  useEffect(() => {
    console.log('Supabase URL:', supabase.supabaseUrl);
    console.log('Supabase client initialized:', !!supabase);
  }, []);

  return (
    <Routes>
      {/* Root Route */}
      <Route
        path="/"
        element={
          !isAuthenticated ? (
            <Navigate to="/login" replace />
          ) : role === 'admin' ? (
            <Navigate to="/admin" replace />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />

      {/* Authentication Pages */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to={role === 'admin' ? '/admin' : '/dashboard'} replace />
          ) : (
            <Login />
          )
        }
      />

      <Route path="/signin" element={<Navigate to="/login" replace />} />
      <Route path="/auth" element={<Navigate to="/login" replace />} />

      <Route path="/signup" element={<Signup />} />
      <Route path="/register-user" element={<Navigate to="/signup" replace />} />

      {/* Protected Dashboard & Portal Pages */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/feed"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/register"
        element={
          <ProtectedRoute>
            <RegisterComplaint />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-complaints"
        element={
          <ProtectedRoute>
            <MyComplaints />
          </ProtectedRoute>
        }
      />

      <Route
        path="/map"
        element={
          <ProtectedRoute>
            <MapView />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <Notifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
  path="/admin"
  element={
    <ProtectedRoute>
      {role === 'admin' ? (
        <AdminDashboard />
      ) : (
        <Navigate to="/dashboard" replace />
      )}
    </ProtectedRoute>
  }
/>

      {/* Catch-all redirect to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}