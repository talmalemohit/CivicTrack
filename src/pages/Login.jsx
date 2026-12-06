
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
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('citizen');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!identifier.trim() || !password) {
      setErrorMsg('Please enter your email and password.');
      return;
    }

    if (!identifier.includes('@')) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }

    setLoading(true);

    try {
      const expectedRole = activeTab === 'officer' ? 'admin' : 'citizen';

      const res = await login(
        identifier.trim(),
        password,
        expectedRole
      );

      if (!res.success) {
        setErrorMsg(res.message);
        return;
      }

      navigate(expectedRole === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      setErrorMsg(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setForgotError('');

    if (!forgotEmail.trim()) {
      setForgotError('Please enter your registered email address.');
      return;
    }

    if (!forgotEmail.includes('@')) {
      setForgotError('Please enter a valid email address.');
      return;
    }

    setForgotLoading(true);

    try {
      const result = await resetPassword(forgotEmail);

      if (!result.success) {
        setForgotError(result.message);
        return;
      }

      setForgotSuccess(true);
    } catch (error) {
      setForgotError(error.message || 'Unable to send reset email.');
    } finally {
      setForgotLoading(false);
    }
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
            <h1 className="brand-app-name">Civictrack</h1>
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

      {/* Right Column: Authentication Box */}
      <div className="login-form-side">
        <div className="login-card-wrapper">

          <div className="login-card-header">

            <div className="mobile-brand-logo">
              <Building2 size={28} color="#2563EB" />
              <div>
                <h2>Civictrack</h2>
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
              onClick={() => {
                setActiveTab('citizen');
                setErrorMsg('');
              }}
            >
              <User size={18} />
              <span>Citizen Login</span>
            </button>

            <button
              type="button"
              className={`role-tab ${activeTab === 'officer' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('officer');
                setErrorMsg('');
              }}
            >
              <Briefcase size={18} />
              <span>Officer Login</span>
            </button>

          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="login-form">

            {activeTab === 'citizen' ? (
              <div className="form-group">
                <label className="form-label">Email Address</label>

                <div className="input-with-icon">
                  <Mail className="input-icon" size={18} />

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your registered email"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setErrorMsg('');
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label">Official Email</label>

                <div className="input-with-icon">
                  <Briefcase className="input-icon" size={18} />

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your official email"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setErrorMsg('');
                    }}
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="form-group">

              <div className="label-with-action">
                <label className="form-label">Password</label>

                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setForgotModal(true);
                    setForgotEmail(identifier.includes('@') ? identifier : '');
                    setForgotSuccess(false);
                    setForgotError('');
                  }}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="input-with-icon">
                <Lock className="input-icon" size={18} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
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

            {/* Error Message */}
            {errorMsg && (
              <div className="alert-error-box">
                {errorMsg}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={loading}
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>
                    {activeTab === 'citizen'
                      ? 'Login as Citizen'
                      : 'Login as Municipal Officer'}
                  </span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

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

            <p>
              Enter your registered email address to receive a password reset link.
            </p>

            {forgotSuccess ? (
              <div className="alert-success-box">
                <CheckCircle2 size={20} />
                <span>
                  Password reset link sent successfully. Please check your email inbox.
                </span>
              </div>
            ) : (
              <div className="form-group" style={{ marginTop: '1rem' }}>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter registered email"
                  value={forgotEmail}
                  onChange={(e) => {
                    setForgotEmail(e.target.value);
                    setForgotError('');
                  }}
                />

                {forgotError && (
                  <div className="alert-error-box" style={{ marginTop: '10px' }}>
                    {forgotError}
                  </div>
                )}

              </div>
            )}

            <div className="modal-actions">

              <button
                type="button"
                className="btn btn-light"
                onClick={() => {
                  setForgotModal(false);
                  setForgotSuccess(false);
                  setForgotError('');
                }}
              >
                Close
              </button>

              {!forgotSuccess && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleForgotPassword}
                  disabled={forgotLoading}
                >
                  {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
