import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Mail, 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  Database
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { loginWithSupabase, loginAsCitizen, loginAsAdmin, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();

  // Role selector: 'citizen' or 'admin'
  const [targetRole, setTargetRole] = useState('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 1-Click Demo Citizen
  const handleDemoCitizen = () => {
    loginAsCitizen();
    setSuccessMsg('Logged in as Citizen: Rajesh Sharma');
    setTimeout(() => navigate('/'), 600);
  };

  // 1-Click Demo Admin
  const handleDemoAdmin = () => {
    loginAsAdmin();
    setSuccessMsg('Logged in as Nagar Nigam Officer: Er. Vivek Verma');
    setTimeout(() => navigate('/admin'), 600);
  };

  // Handle Form Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await loginWithSupabase(email, password);

      if (error) {
        setErrorMsg(error.message || 'Login failed. Please check your credentials.');
        setLoading(false);
        return;
      }

      setSuccessMsg('Login successful! Redirecting...');
      setTimeout(() => {
        if (targetRole === 'admin' || email.toLowerCase().includes('admin') || email.toLowerCase().includes('nagarnigam.gov')) {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }, 700);
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred during authentication.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="container login-container-grid">
        {/* Left Branding & Highlights */}
        <div className="login-brand-panel">
          <div className="login-crest-box">
            <Building2 size={38} className="login-crest-icon" />
          </div>

          <span className="login-gov-tag">MUNICIPAL SERVICES PORTAL</span>
          <h1 className="login-heading">Welcome Back to NagarConnect</h1>
          <p className="login-lead-text">
            Log in to monitor the live status of your reported civic grievances, communicate with field engineers, and track municipal work orders.
          </p>

          {/* Supabase Status Pill */}
          <div className={`supabase-indicator ${isSupabaseConfigured ? 'connected' : 'demo-mode'}`}>
            <Database size={16} />
            <div>
              <strong>{isSupabaseConfigured ? 'Supabase Authentication Connected' : 'Demo State Authentication Active'}</strong>
              <span>
                {isSupabaseConfigured 
                  ? 'Real-time database and secure cloud session enabled' 
                  : 'Add VITE_SUPABASE_URL in .env to connect your free Supabase cloud instance'}
              </span>
            </div>
          </div>

          {/* Quick Demo Login Box */}
          <div className="login-demo-box card">
            <div className="ldb-head">
              <Sparkles size={16} className="text-amber" />
              <strong>Quick 1-Click Evaluation Login:</strong>
            </div>
            <p className="ldb-sub">Click either button to authenticate instantly with zero typing:</p>
            <div className="ldb-buttons">
              <button 
                type="button" 
                className="btn btn-primary btn-sm"
                onClick={handleDemoCitizen}
              >
                <User size={14} />
                <span>Demo as Citizen (Rajesh)</span>
              </button>
              <button 
                type="button" 
                className="btn btn-secondary btn-sm"
                onClick={handleDemoAdmin}
              >
                <ShieldCheck size={14} />
                <span>Demo as Admin (Er. Verma)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Login Card */}
        <div className="login-card-wrapper">
          <div className="login-card card">
            {/* Role Switcher Tabs */}
            <div className="login-role-tabs">
              <button
                type="button"
                className={`role-tab-btn ${targetRole === 'citizen' ? 'active' : ''}`}
                onClick={() => {
                  setTargetRole('citizen');
                  setErrorMsg('');
                }}
              >
                <User size={15} />
                <span>Citizen Login</span>
              </button>
              <button
                type="button"
                className={`role-tab-btn ${targetRole === 'admin' ? 'active admin' : ''}`}
                onClick={() => {
                  setTargetRole('admin');
                  setErrorMsg('');
                }}
              >
                <ShieldCheck size={15} />
                <span>Nagar Nigam Officer</span>
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="login-alert error fade-in">
                <AlertCircle size={17} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div className="login-alert success fade-in">
                <CheckCircle2 size={17} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Main Form */}
            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-head">
                <h2>{targetRole === 'admin' ? 'Municipal Officer Login' : 'Citizen Account Login'}</h2>
                <p>
                  {targetRole === 'admin' 
                    ? 'Enter your municipal government credentials' 
                    : 'Access your submitted tickets and local ward feed'}
                </p>
              </div>

              {/* If Admin, show Employee ID option */}
              {targetRole === 'admin' && (
                <div className="lform-group">
                  <label className="lform-label">Municipal Employee ID (Optional)</label>
                  <div className="linput-wrap">
                    <ShieldCheck size={16} className="linput-icon" />
                    <input
                      type="text"
                      placeholder="e.g. NN-EMP-4089"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="lform-input"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="lform-group">
                <label className="lform-label">
                  {targetRole === 'admin' ? 'Official Gov Email' : 'Email Address'}
                </label>
                <div className="linput-wrap">
                  <Mail size={16} className="linput-icon" />
                  <input
                    type="email"
                    placeholder={targetRole === 'admin' ? 'vivek.verma@nagarnigam.gov.in' : 'rajesh.sharma@example.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="lform-input"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="lform-group">
                <div className="label-with-link">
                  <label className="lform-label">Password</label>
                  <span className="demo-pass-hint">Demo Mode: any password works</span>
                </div>
                <div className="linput-wrap">
                  <Lock size={16} className="linput-icon" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="lform-input"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary btn-lg login-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In to {targetRole === 'admin' ? 'Officer Portal' : 'Citizen Account'}</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Footer Switch to Sign Up */}
              <div className="login-card-footer">
                <span>New to NagarConnect?</span>
                <Link to="/signup" className="signup-link">
                  Create a Citizen Account →
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
