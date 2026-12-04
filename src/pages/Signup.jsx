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
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WARDS, PUNE_LOCALITIES } from '../data/categories';
import './Signup.css';

export default function Signup() {
  const { loginDemo } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('Baner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      loginDemo('citizen', {
        name: name.trim() || 'Aditya Patil',
        email: email.trim() || 'aditya.patil@example.com',
        phone: phone.trim() || '+91 98220-43210'
      });

      setLoading(false);
      setSuccessMsg('Account registered successfully! Redirecting to Pune Citizen Dashboard...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 700);
    }, 500);
  };

  return (
    <div className="signup-page-container">
      <div className="signup-card card">
        <div className="signup-header">
          <div className="signup-badge">
            <Building2 size={18} />
            <span>Pune Municipal Corporation • Citizen Registration</span>
          </div>
          <h1>Create Citizen Account</h1>
          <p>Register to report grievances, track road repairs, and receive ward notifications in Pune.</p>
        </div>

        {successMsg && (
          <div className="alert-success-box" style={{ marginBottom: '1.25rem' }}>
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Aditya Patil"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Mobile Contact</label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. +91 98220-43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Primary Pune Locality</label>
              <div className="input-with-icon">
                <MapPin size={18} className="input-icon" />
                <select
                  className="form-select"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                >
                  {PUNE_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input
                type="text"
                className="form-control"
                placeholder="e.g. aditya.patil@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Create Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input
                type="password"
                className="form-control"
                placeholder="Enter password (any value accepted)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
            {loading ? (
              <span>Creating Account...</span>
            ) : (
              <>
                <span>Register & Enter Dashboard</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="signup-footer-row">
          <span>Already registered? </span>
          <Link to="/login" className="login-link">
            Sign In to Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
