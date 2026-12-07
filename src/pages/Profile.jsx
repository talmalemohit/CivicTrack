
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Building2,
  LogOut,
  CheckCircle2,
  Save,
  AlertCircle,
  Loader2
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { PUNE_LOCALITIES } from '../data/categories';
import './Profile.css';

export default function Profile() {
  const { user, isAdmin, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Load actual user details
  useEffect(() => {
    setName(user?.name || '');
    setPhone(user?.phone || '');
    setLocality(user?.locality || '');
  }, [user]);

  // Save profile to Supabase
  const handleSave = async (e) => {
    e.preventDefault();

    setSavedSuccess(false);
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!locality) {
      setErrorMessage('Please select your locality.');
      return;
    }

    setIsSaving(true);

    try {
      const result = await updateProfile({
        name: name.trim(),
        phone: phone.trim(),
        locality: locality
      });

      if (!result?.success) {
        throw new Error(
          result?.message || 'Unable to update profile.'
        );
      }

      setSavedSuccess(true);

    } catch (error) {
      console.error('Profile update error:', error);
      setErrorMessage(
        error.message || 'Something went wrong while saving your profile.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const userInitial = (user?.name || 'U')
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <div className="profile-page-container">

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-badge">
          <Building2 size={15} />
          <span>Pune Municipal Corporation • User Account</span>
        </div>

        <h1>Profile & Preferences</h1>

        <p>
          Manage your account information and contact details.
        </p>
      </div>

      <div className="profile-content-grid">

        {/* Left Column: User Information */}
        <div className="profile-sidebar-card card">

          <div className="avatar-section">

            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user?.name || 'User'}
                className="large-avatar"
              />
            ) : (
              <div className="large-avatar profile-avatar-placeholder">
                {userInitial}
              </div>
            )}

            <h2>{user?.name || 'User'}</h2>

            <span className="role-pill">
              {isAdmin
                ? 'Pune Municipal Officer'
                : 'Verified Pune Citizen'}
            </span>

          </div>

          <div className="trust-stats-box">

            <div className="ts-row">
              <span className="ts-lbl">Account Role</span>
              <strong>
                {isAdmin ? 'Administrator' : 'Citizen'}
              </strong>
            </div>

            <div className="ts-row">
              <span className="ts-lbl">Jurisdiction</span>
              <strong>PMC Pune</strong>
            </div>

            <div className="ts-row">
              <span className="ts-lbl">Account Status</span>
              <strong className="ts-val text-green">
                Active
              </strong>
            </div>

          </div>

          {/* Logout */}
          <div className="profile-actions-stack">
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

          <p className="card-subtext">
            Update your contact information for official grievance notices.
          </p>

          {/* Success Message */}
          {savedSuccess && (
            <div
              className="alert-success-box"
              style={{ margin: '1rem 0' }}
            >
              <CheckCircle2 size={18} />
              <span>
                Profile details updated successfully!
              </span>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div
              className="alert-error-box"
              style={{ margin: '1rem 0' }}
            >
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="profile-form">

            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">
                Full Name
              </label>

              <div className="input-with-icon">
                <User size={18} className="input-icon" />

                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSavedSuccess(false);
                  }}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="form-grid-2">

              <div className="form-group">
                <label className="form-label">
                  Email Address
                </label>

                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />

                  <input
                    type="email"
                    className="form-control"
                    value={user?.email || ''}
                    readOnly
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      cursor: 'not-allowed'
                    }}
                  />
                </div>

                <small className="profile-field-note">
                  Email is managed through your login account.
                </small>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Contact Mobile
                </label>

                <div className="input-with-icon">
                  <Phone size={18} className="input-icon" />

                  <input
                    type="tel"
                    className="form-control"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSavedSuccess(false);
                    }}
                    placeholder="Enter mobile number"
                  />
                </div>
              </div>

            </div>

            {/* City and Locality */}
            <div className="form-grid-2">

              <div className="form-group">
                <label className="form-label">
                  City
                </label>

                <input
                  type="text"
                  className="form-control"
                  value="Pune, Maharashtra"
                  readOnly
                  style={{
                    backgroundColor: 'var(--bg-subtle)'
                  }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Primary Locality
                </label>

                <select
                  className="form-select"
                  value={locality}
                  onChange={(e) => {
                    setLocality(e.target.value);
                    setSavedSuccess(false);
                  }}
                  required
                >
                  <option value="" disabled>
                    Select your locality
                  </option>

                  {PUNE_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Save Button */}
            <div className="form-submit-footer">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    <span>Save Profile Changes</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
