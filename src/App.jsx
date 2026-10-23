import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import RegisterComplaint from './pages/RegisterComplaint';
import MyComplaints from './pages/MyComplaints';
import MapView from './pages/MapView';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import FutureScope from './pages/FutureScope';

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterComplaint />} />
          <Route path="/my-complaints" element={<MyComplaints />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/future-scope" element={<FutureScope />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Login />} />
          <Route path="/auth" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/register-user" element={<Signup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
