import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  ArrowRightLeft, 
  LogOut, 
  CheckCircle2, 
  Save 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WARDS, PUNE_LOCALITIES } from '../data/categories';
import './Profile.css';

export default function Profile() {
  const { user, role, isAdmin, switchRole, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || 'Aditya Patil');
  const [email, setEmail] = useState(user?.email || 'aditya.patil@example.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98220-43210');
  const [locality, setLocality] = useState(user?.locality || 'Baner');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleRoleToggle = () => {
    const next = role === 'admin' ? 'citizen' : 'admin';
    switchRole(next);
    if (next === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="profile-page-container">
      <div className="profile-header">
        <div className="profile-badge">
          <Building2 size={15} />
          <span>Pune Municipal Corporation • User Account</span>
        </div>
        <h1>Profile & Preferences</h1>
        <p>Manage your citizen details, primary Pune ward, and authentication mode.</p>
      </div>

      <div className="profile-content-grid">
        {/* Left Column: Avatar & Trust Card */}
        <div className="profile-sidebar-card card">
          <div className="avatar-section">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
              alt={user?.name} 
              className="large-avatar"
            />
            <h2>{user?.name || 'Aditya Patil'}</h2>
            <span className="role-pill">
              {isAdmin ? 'Pune Municipal Officer' : 'Verified Pune Citizen'}
            </span>
          </div>

          <div className="trust-stats-box">
            <div className="ts-row">
              <span className="ts-lbl">Citizen Trust Score</span>
              <strong className="ts-val text-green">98% Verified</strong>
            </div>
            <div className="ts-row">
              <span className="ts-lbl">Jurisdiction</span>
              <strong>PMC Pune</strong>
            </div>
            <div className="ts-row">
              <span className="ts-lbl">Citizen Since</span>
              <strong>{user?.citizenSince || 'Jan 2024'}</strong>
            </div>
          </div>

          <div className="profile-actions-stack">
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={handleRoleToggle}
            >
              <ArrowRightLeft size={16} />
              <span>Switch to {isAdmin ? 'Citizen View' : 'Officer View'}</span>
            </button>

            <button
              type="button"
              className="btn btn-outline btn-block btn-logout-danger"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Right Column: Editable Profile Details */}
        <div className="profile-edit-card card">
          <h3>Account Information</h3>
          <p className="card-subtext">Update your contact information for official grievance notices.</p>

          {savedSuccess && (
            <div className="alert-success-box" style={{ margin: '1rem 0' }}>
              <CheckCircle2 size={18} />
              <span>Profile details updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSave} className="profile-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Mobile</label>
                <div className="input-with-icon">
                  <Phone size={18} className="input-icon" />
                  <input
                    type="text"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  value="Pune, Maharashtra"
                  readOnly
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Primary Locality</label>
                <select
                  className="form-select"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                >
                  {PUNE_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-submit-footer">
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
