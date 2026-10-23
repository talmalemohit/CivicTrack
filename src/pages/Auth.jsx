import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { 
  Building2, 
  User, 
  ShieldCheck, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  BadgeCheck, 
  Sparkles 
} from 'lucide-react';
import { useAuth, CITIZEN_USER, ADMIN_USER } from '../context/AuthContext';
import { WARDS } from '../data/categories';
import './Auth.css';

export default function Auth() {
  const { loginAsCitizen, loginAsAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Mode: 'citizen-login' | 'citizen-register' | 'admin-login'
  const getInitialMode = () => {
    let mode = searchParams.get('mode');
    if (!mode) {
      try {
        const decoded = decodeURIComponent(window.location.search || '');
        const match = decoded.match(/[?&]mode=([a-zA-Z-]+)/i);
        if (match) mode = match[1];
      } catch (e) {}
    }
    if (mode === 'admin') return 'admin-login';
    if (mode === 'register') return 'citizen-register';
    return 'citizen-login';
  };

  const [authMode, setAuthMode] = useState(getInitialMode);

  useEffect(() => {
    setAuthMode(getInitialMode());
  }, [searchParams]);

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState('Ward 12 – Civil Lines');
  const [empId, setEmpId] = useState('');

  const [successMsg, setSuccessMsg] = useState('');

  // Quick 1-click Demo Helpers
  const handleQuickCitizenDemo = () => {
    loginAsCitizen();
    setSuccessMsg('Logged in as Citizen: Rajesh Sharma');
    setTimeout(() => {
      navigate('/');
    }, 600);
  };

  const handleQuickAdminDemo = () => {
    loginAsAdmin();
    setSuccessMsg('Logged in as Official: Er. Vivek Verma');
    setTimeout(() => {
      navigate('/admin');
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (authMode === 'admin-login') {
      loginAsAdmin({
        email: email || ADMIN_USER.email,
        employeeId: empId || ADMIN_USER.employeeId
      });
      setSuccessMsg('Authenticated as Nagar Nigam Officer!');
      setTimeout(() => navigate('/admin'), 700);
    } else if (authMode === 'citizen-register') {
      loginAsCitizen({
        name: name || 'Sunita Agrawal',
        email: email || 'sunita.ag@example.com',
        phone: phone || '+91 98201-99887',
        ward: ward
      });
      setSuccessMsg('Citizen Account Created & Logged In!');
      setTimeout(() => navigate('/'), 700);
    } else {
      // Citizen Login
      loginAsCitizen({
        email: email || CITIZEN_USER.email
      });
      setSuccessMsg('Welcome back to NagarConnect!');
      setTimeout(() => navigate('/'), 700);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="container auth-content-grid">
        {/* Left Branding Showcase */}
        <div className="auth-brand-side">
          <div className="auth-crest">
            <Building2 size={36} />
          </div>
          <span className="auth-portal-badge">NAGAR NIGAM CIVIC PORTAL</span>
          <h1 className="auth-main-heading">
            Direct Bridge Between Citizens & Municipal Authorities
          </h1>
          <p className="auth-main-desc">
            Experience transparent, accountable civic grievance resolution. Report road potholes, sanitation issues, and streetlight defects directly to Nagar Nigam engineers.
          </p>

          <div className="auth-features-list">
            <div className="afl-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Live SLA Tracking</strong>
                <span>Real-time work order progress from inspection to verification</span>
              </div>
            </div>
            <div className="afl-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Photographic Evidence Verification</strong>
                <span>Before and after repair photo verification for public transparency</span>
              </div>
            </div>
            <div className="afl-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Role-Based Municipal Governance</strong>
                <span>Seamless switching between citizen grievance filing and officer workflow</span>
              </div>
            </div>
          </div>

          {/* Quick Demo Evaluation Buttons */}
          <div className="auth-quick-demo-box card">
            <div className="demo-box-head">
              <Sparkles size={16} className="text-amber" />
              <strong>Quick 1-Click Evaluation Login (MCA Demo):</strong>
            </div>
            <div className="demo-btns-row">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleQuickCitizenDemo}
              >
                <User size={14} />
                <span>Demo as Citizen (Rajesh)</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleQuickAdminDemo}
              >
                <ShieldCheck size={14} />
                <span>Demo as Admin (Er. Verma)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="auth-form-side">
          <div className="auth-form-card card">
            {/* Mode Switcher Tabs */}
            <div className="auth-tabs-row">
              <button
                type="button"
                className={`auth-tab-btn ${authMode === 'citizen-login' ? 'active' : ''}`}
                onClick={() => setAuthMode('citizen-login')}
              >
                Citizen Login
              </button>
              <button
                type="button"
                className={`auth-tab-btn ${authMode === 'citizen-register' ? 'active' : ''}`}
                onClick={() => setAuthMode('citizen-register')}
              >
                Citizen Register
              </button>
              <button
                type="button"
                className={`auth-tab-btn ${authMode === 'admin-login' ? 'active admin' : ''}`}
                onClick={() => setAuthMode('admin-login')}
              >
                Officer / Admin
              </button>
            </div>

            {/* Success Feedback Alert */}
            {successMsg && (
              <div className="auth-success-alert fade-in">
                <CheckCircle2 size={18} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="auth-form">
              {/* Form Title */}
              <div className="form-intro">
                <h3>
                  {authMode === 'citizen-login' && 'Citizen Portal Login'}
                  {authMode === 'citizen-register' && 'New Citizen Registration'}
                  {authMode === 'admin-login' && 'Nagar Nigam Official Portal'}
                </h3>
                <p>
                  {authMode === 'admin-login'
                    ? 'Enter your municipal government credentials'
                    : 'Access grievance tracking and civic public feed'}
                </p>
              </div>

              {/* Citizen Register extra fields */}
              {authMode === 'citizen-register' && (
                <>
                  <div className="aform-group">
                    <label className="aform-label">Full Name</label>
                    <div className="ainput-wrap">
                      <User size={16} className="ainput-icon" />
                      <input
                        type="text"
                        placeholder="e.g. Sunita Agrawal"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="aform-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="aform-group">
                    <label className="aform-label">Mobile Number</label>
                    <div className="ainput-wrap">
                      <Phone size={16} className="ainput-icon" />
                      <input
                        type="tel"
                        placeholder="+91 98765-43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="aform-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="aform-group">
                    <label className="aform-label">Residential Ward</label>
                    <div className="ainput-wrap">
                      <MapPin size={16} className="ainput-icon" />
                      <select
                        value={ward}
                        onChange={(e) => setWard(e.target.value)}
                        className="aform-input"
                      >
                        {WARDS.filter((w) => w.id !== 'all').map((w) => (
                          <option key={w.id} value={w.name}>{w.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* Admin Login Employee ID */}
              {authMode === 'admin-login' && (
                <div className="aform-group">
                  <label className="aform-label">Municipal Employee ID</label>
                  <div className="ainput-wrap">
                    <ShieldCheck size={16} className="ainput-icon" />
                    <input
                      type="text"
                      placeholder="e.g. NN-EMP-4089"
                      value={empId}
                      onChange={(e) => setEmpId(e.target.value)}
                      className="aform-input"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="aform-group">
                <label className="aform-label">
                  {authMode === 'admin-login' ? 'Official Gov Email' : 'Email Address'}
                </label>
                <div className="ainput-wrap">
                  <Mail size={16} className="ainput-icon" />
                  <input
                    type="email"
                    placeholder={authMode === 'admin-login' ? 'vivek.verma@nagarnigam.gov.in' : 'rajesh.sharma@example.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="aform-input"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="aform-group">
                <label className="aform-label">Password</label>
                <div className="ainput-wrap">
                  <Lock size={16} className="ainput-icon" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="aform-input"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-primary btn-lg auth-submit-btn">
                <span>
                  {authMode === 'citizen-login' && 'Sign In to Citizen Portal'}
                  {authMode === 'citizen-register' && 'Complete Registration'}
                  {authMode === 'admin-login' && 'Sign In as Nagar Nigam Officer'}
                </span>
                <ArrowRight size={16} />
              </button>

              <div className="auth-footer-notes">
                <span>Demo Mode: Any credentials will authenticate successfully.</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
