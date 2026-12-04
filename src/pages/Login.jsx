import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Mail, 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  User, 
  CheckCircle2, 
  Sparkles,
  MapPin,
  Clock,
  Users,
  Eye,
  EyeOff,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { loginDemo, loginAsCitizen, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  // Mode: 'citizen' or 'officer'
  const [activeTab, setActiveTab] = useState('citizen');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Form submission: Accepts any input or blank input!
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const res = loginDemo(activeTab === 'officer' ? 'admin' : 'citizen', {
        identifier: identifier.trim(),
        email: identifier.trim(),
        employeeId: identifier.trim()
      });

      setLoading(false);
      if (res.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }, 400);
  };

  // Quick 1-click citizen login
  const handleQuickCitizen = () => {
    loginAsCitizen();
    navigate('/dashboard');
  };

  // Quick 1-click officer login
  const handleQuickOfficer = () => {
    loginAsAdmin();
    navigate('/admin');
  };

  return (
    <div className="login-page-container">
      {/* Left Column: Brand & Civic Showcase */}
      <div className="login-brand-side">
        <div className="brand-overlay-content">
          <div className="brand-header-badge">
            <Building2 className="badge-icon" size={18} />
            <span>Government of Maharashtra • Pune Municipal Corporation</span>
          </div>

          <div className="brand-title-group">
            <h1 className="brand-app-name">NagarConnect</h1>
            <p className="brand-tagline">
              Official Civic Complaint Redressal & Citizen Engagement Portal
            </p>
          </div>

          <p className="brand-description">
            Report local infrastructure issues directly to Pune Municipal Corporation engineers. 
            Track real-time field repairs, view verified resolution photos, and collaborate for a cleaner, smarter Pune.
          </p>

          {/* Civic Highlights Grid */}
          <div className="brand-stats-grid">
            <div className="stat-pill">
              <div className="stat-pill-icon"><CheckCircle2 size={20} /></div>
              <div className="stat-pill-text">
                <strong>94.2%</strong>
                <span>Resolution Rate</span>
              </div>
            </div>

            <div className="stat-pill">
              <div className="stat-pill-icon"><Clock size={20} /></div>
              <div className="stat-pill-text">
                <strong>48 Hours</strong>
                <span>SLA Action Target</span>
              </div>
            </div>

            <div className="stat-pill">
              <div className="stat-pill-icon"><MapPin size={20} /></div>
              <div className="stat-pill-text">
                <strong>15 Zones</strong>
                <span>Pune Jurisdiction</span>
              </div>
            </div>

            <div className="stat-pill">
              <div className="stat-pill-icon"><Users size={20} /></div>
              <div className="stat-pill-text">
                <strong>50,000+</strong>
                <span>Active Citizens</span>
              </div>
            </div>
          </div>

          {/* Key Portal Features */}
          <div className="portal-features">
            <div className="feature-item">
              <Sparkles size={16} className="feature-icon" />
              <span>Automatic ward routing & priority grievance tracking</span>
            </div>
            <div className="feature-item">
              <ShieldCheck size={16} className="feature-icon" />
              <span>Mandatory photographic proof from field officers on resolution</span>
            </div>
            <div className="feature-item">
              <MapPin size={16} className="feature-icon" />
              <span>Interactive Pune ward map with real-time status heatmaps</span>
            </div>
          </div>

          {/* Footer note */}
          <div className="brand-footer-note">
            <span>© 2026 Pune Municipal Corporation (PMC). All rights reserved.</span>
          </div>
        </div>
      </div>

      {/* Right Column: Clean Authentication Box */}
      <div className="login-form-side">
        <div className="login-card-wrapper">
          <div className="login-card-header">
            <div className="mobile-brand-logo">
              <Building2 size={28} color="#2563EB" />
              <div>
                <h2>NagarConnect</h2>
                <small>Pune Municipal Corporation</small>
              </div>
            </div>
            <h3>Welcome to Portal</h3>
            <p>Select your user category to access the municipal dashboard.</p>
          </div>

          {/* Role Switcher Tabs */}
          <div className="role-switch-container">
            <button
              type="button"
              className={`role-tab ${activeTab === 'citizen' ? 'active' : ''}`}
              onClick={() => setActiveTab('citizen')}
            >
              <User size={18} />
              <span>Citizen Login</span>
            </button>

            <button
              type="button"
              className={`role-tab ${activeTab === 'officer' ? 'active' : ''}`}
              onClick={() => setActiveTab('officer')}
            >
              <Briefcase size={18} />
              <span>Officer Login</span>
            </button>
          </div>

          {/* Demo Note */}
          <div className="demo-notice-banner">
            <Sparkles size={16} />
            <span>Demo Mode: You can enter any input or use 1-click login below.</span>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {activeTab === 'citizen' ? (
              <div className="form-group">
                <label className="form-label">Email Address or Mobile Number</label>
                <div className="input-with-icon">
                  <Mail className="input-icon" size={18} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. aditya.patil@example.com or 9822043210"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label">Employee ID or Official Email</label>
                <div className="input-with-icon">
                  <Briefcase className="input-icon" size={18} />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. PMC-ENG-402 or rahul.deshmukh@punecorporation.gov.in"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <div className="label-with-action">
                <label className="form-label">Password</label>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setForgotModal(true)}
                >
                  Forgot Password?
                </button>
              </div>
              <div className="input-with-icon">
                <Lock className="input-icon" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter password (any value accepted)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>{activeTab === 'citizen' ? 'Login as Citizen' : 'Login as Municipal Officer'}</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Quick 1-Click Demo Buttons */}
          <div className="quick-demo-divider">
            <span>OR INSTANT 1-CLICK ACCESS</span>
          </div>

          <div className="quick-demo-actions">
            <button
              type="button"
              className="btn btn-outline quick-btn"
              onClick={handleQuickCitizen}
            >
              <User size={16} />
              <span>Demo Citizen (Aditya Patil)</span>
            </button>

            <button
              type="button"
              className="btn btn-outline quick-btn"
              onClick={handleQuickOfficer}
            >
              <ShieldCheck size={16} />
              <span>Demo Officer (Er. Deshmukh)</span>
            </button>
          </div>

          {/* Signup Link */}
          {activeTab === 'citizen' && (
            <div className="login-card-footer">
              <span>New citizen in Pune? </span>
              <Link to="/signup" className="signup-link">
                Create Citizen Account
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h4>Reset Account Password</h4>
            <p>Enter your registered Pune mobile number or email address to receive an OTP.</p>
            {forgotSuccess ? (
              <div className="alert-success-box">
                <CheckCircle2 size={20} />
                <span>Demo OTP sent to your contact. Use password <strong>demo123</strong> to sign in.</span>
              </div>
            ) : (
              <div className="form-group" style={{ marginTop: '1rem' }}>
                <input type="text" className="form-control" placeholder="Enter email or mobile" defaultValue="aditya.patil@example.com" />
              </div>
            )}
            <div className="modal-actions">
              <button type="button" className="btn btn-light" onClick={() => { setForgotModal(false); setForgotSuccess(false); }}>
                Close
              </button>
              {!forgotSuccess && (
                <button type="button" className="btn btn-primary" onClick={() => setForgotSuccess(true)}>
                  Send OTP
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
