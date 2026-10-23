import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  User, 
  Phone, 
  MapPin, 
  Mail, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  BadgeCheck, 
  Database 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WARDS, DEPARTMENTS } from '../data/categories';
import './Signup.css';

export default function Signup() {
  const { signupWithSupabase, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();

  // Role: citizen or admin
  const [role, setRole] = useState('citizen');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState('Ward 12 – Civil Lines');
  const [department, setDepartment] = useState(DEPARTMENTS[0].name);
  const [employeeId, setEmployeeId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Validations
    if (!name.trim() || name.trim().length < 3) {
      setErrorMsg('Please enter your full name (at least 3 characters).');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter a valid mobile contact number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter.');
      return;
    }

    setLoading(true);

    try {
      const metadata = {
        name: name.trim(),
        phone: phone.trim(),
        ward: role === 'citizen' ? ward : 'Municipal Headquarters',
        role: role,
        department: role === 'admin' ? department : 'Citizen Services',
        employee_id: role === 'admin' ? employeeId : null
      };

      const { data, error } = await signupWithSupabase(email.trim(), password, metadata);

      if (error) {
        setErrorMsg(error.message || 'Signup failed. Please try again.');
        setLoading(false);
        return;
      }

      setSuccessMsg('Account registered successfully! Redirecting...');
      setTimeout(() => {
        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }, 900);
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred during account creation.');
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="container signup-container-grid">
        {/* Left Branding Panel */}
        <div className="signup-brand-panel">
          <div className="signup-crest-box">
            <Building2 size={38} />
          </div>
          <span className="signup-gov-tag">CITIZEN ENROLLMENT</span>
          <h1 className="signup-heading">Join NagarConnect Municipal Portal</h1>
          <p className="signup-lead-text">
            Register your profile to report civic hazards, receive SMS & WhatsApp status updates on road and water works, and make your municipal ward cleaner and smarter.
          </p>

          <div className="signup-perks-list">
            <div className="perk-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Direct Redressal SLA Guarantee</strong>
                <span>48-hour mandatory municipal turnaround on potholes and sanitation</span>
              </div>
            </div>
            <div className="perk-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Verified Resolution Evidence</strong>
                <span>Inspect before & after site photographs uploaded by Junior Engineers</span>
              </div>
            </div>
            <div className="perk-item">
              <BadgeCheck size={18} className="text-green" />
              <div>
                <strong>Ward Level Upvoting</strong>
                <span>Collaborate with neighbors to push urgent community issues to top priority</span>
              </div>
            </div>
          </div>

          <div className={`supabase-indicator ${isSupabaseConfigured ? 'connected' : 'demo-mode'}`}>
            <Database size={16} />
            <div>
              <strong>{isSupabaseConfigured ? 'Supabase Profiles Table Active' : 'Supabase Demo Integration'}</strong>
              <span>
                {isSupabaseConfigured
                  ? 'New signups are automatically written into PostgreSQL public.profiles table'
                  : 'Works out-of-the-box locally. Add your Supabase project keys in .env whenever ready.'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Signup Form Card */}
        <div className="signup-card-wrapper">
          <div className="signup-card card">
            {/* Account Type Toggle */}
            <div className="signup-role-tabs">
              <button
                type="button"
                className={`srole-btn ${role === 'citizen' ? 'active' : ''}`}
                onClick={() => setRole('citizen')}
              >
                <User size={15} />
                <span>Citizen Account</span>
              </button>
              <button
                type="button"
                className={`srole-btn ${role === 'admin' ? 'active admin' : ''}`}
                onClick={() => setRole('admin')}
              >
                <ShieldCheck size={15} />
                <span>Nagar Nigam Officer</span>
              </button>
            </div>

            {/* Error & Success Messages */}
            {errorMsg && (
              <div className="signup-alert error fade-in">
                <AlertCircle size={17} />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="signup-alert success fade-in">
                <CheckCircle2 size={17} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSignupSubmit} className="signup-form">
              <div className="sform-intro">
                <h2>{role === 'admin' ? 'Register as Municipal Officer' : 'Create New Citizen Account'}</h2>
                <p>Fill in your details to create a verified municipal grievance profile</p>
              </div>

              {/* Full Name */}
              <div className="sform-group">
                <label className="sform-label">Full Name</label>
                <div className="sinput-wrap">
                  <User size={16} className="sinput-icon" />
                  <input
                    type="text"
                    placeholder="e.g. Sunil Kulkarni"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="sform-input"
                    required
                  />
                </div>
              </div>

              {/* Mobile Phone */}
              <div className="sform-group">
                <label className="sform-label">Mobile Number</label>
                <div className="sinput-wrap">
                  <Phone size={16} className="sinput-icon" />
                  <input
                    type="tel"
                    placeholder="+91 98765-43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="sform-input"
                    required
                  />
                </div>
              </div>

              {/* If Citizen: Residential Ward */}
              {role === 'citizen' ? (
                <div className="sform-group">
                  <label className="sform-label">Residential Ward / Locality</label>
                  <div className="sinput-wrap">
                    <MapPin size={16} className="sinput-icon" />
                    <select
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="sform-input"
                    >
                      {WARDS.filter((w) => w.id !== 'all').map((w) => (
                        <option key={w.id} value={w.name}>{w.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                /* If Officer: Department & Employee ID */
                <>
                  <div className="sform-group">
                    <label className="sform-label">Engineering Department</label>
                    <div className="sinput-wrap">
                      <Building2 size={16} className="sinput-icon" />
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="sform-input"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.name}>{dept.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sform-group">
                    <label className="sform-label">Official Employee ID</label>
                    <div className="sinput-wrap">
                      <ShieldCheck size={16} className="sinput-icon" />
                      <input
                        type="text"
                        placeholder="e.g. NN-EMP-8841"
                        value={employeeId}
                        onChange={(e) => setEmployeeId(e.target.value)}
                        className="sform-input"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Email */}
              <div className="sform-group">
                <label className="sform-label">
                  {role === 'admin' ? 'Official Gov Email' : 'Email Address'}
                </label>
                <div className="sinput-wrap">
                  <Mail size={16} className="sinput-icon" />
                  <input
                    type="email"
                    placeholder={role === 'admin' ? 'officer@nagarnigam.gov.in' : 'citizen@example.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="sform-input"
                    required
                  />
                </div>
              </div>

              {/* Password & Confirm */}
              <div className="spassword-grid">
                <div className="sform-group">
                  <label className="sform-label">Create Password</label>
                  <div className="sinput-wrap">
                    <Lock size={16} className="sinput-icon" />
                    <input
                      type="password"
                      placeholder="Min 6 chars"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="sform-input"
                      required
                    />
                  </div>
                </div>

                <div className="sform-group">
                  <label className="sform-label">Confirm Password</label>
                  <div className="sinput-wrap">
                    <Lock size={16} className="sinput-icon" />
                    <input
                      type="password"
                      placeholder="Repeat password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="sform-input"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button 
                type="submit" 
                className="btn btn-primary btn-lg signup-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <span>Creating Account...</span>
                ) : (
                  <>
                    <span>Create {role === 'admin' ? 'Officer' : 'Citizen'} Account</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Footer Switch to Login */}
              <div className="signup-card-footer">
                <span>Already have an account?</span>
                <Link to="/login" className="login-link">
                  Sign In Here →
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
