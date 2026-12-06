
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
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PUNE_LOCALITIES } from '../data/categories';
import './Signup.css';

export default function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('Baner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMsg('');
    setErrorMsg('');

    if (!name.trim() || !phone.trim() || !locality || !email.trim() || !password) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must contain at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const result = await signUp({
        name: name.trim(),
        phone: phone.trim(),
        locality,
        email: email.trim().toLowerCase(),
        password
      });

      if (!result.success) {
        setErrorMsg(result.message || 'Account registration failed.');
        return;
      }

      setSuccessMsg(result.message);

      if (result.needsEmailConfirmation) {
        return;
      }

      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);

    } catch (error) {
      setErrorMsg(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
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

          <p>
            Register to report grievances, track road repairs, and receive ward notifications in Pune.
          </p>
        </div>

        {successMsg && (
          <div className="alert-success-box" style={{ marginBottom: '1.25rem' }}>
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="alert-error-box" style={{ marginBottom: '1.25rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">

          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">Full Name</label>

            <div className="input-with-icon">
              <User size={18} className="input-icon" />

              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Phone and Locality */}
          <div className="form-grid-2">

            <div className="form-group">
              <label className="form-label">Mobile Contact</label>

              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />

                <input
                  type="tel"
                  className="form-control"
                  placeholder="Enter mobile number"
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
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>

            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Create Password</label>

            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />

              <input
                type="password"
                className="form-control"
                placeholder="Create password (minimum 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-submit"
            disabled={loading}
          >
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
