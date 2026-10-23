import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  PlusCircle, 
  FileText, 
  MapPin, 
  ShieldCheck, 
  Bell, 
  Menu, 
  X, 
  User, 
  Sparkles,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  LogIn
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import './Navbar.css';

export default function Navbar() {
  const { user, role, isAdmin, switchRole } = useAuth();
  const { stats } = useComplaints();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const notifRef = useRef(null);
  const roleRef = useRef(null);
  const navigate = useNavigate();

  // Close popups on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (roleRef.current && !roleRef.current.contains(e.target)) {
        setShowRoleMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRoleToggle = (targetRole) => {
    switchRole(targetRole);
    setShowRoleMenu(false);
    setMobileMenuOpen(false);
    if (targetRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  const notifications = [
    {
      id: 1,
      title: 'Road Bitumen Patching Complete',
      desc: 'Complaint #NC-2026-0839 marked Resolved by Solid Waste Division.',
      time: '15m ago',
      unread: true
    },
    {
      id: 2,
      title: 'Water Supply Schedule Notice',
      desc: 'Pipeline maintenance scheduled in Ward 18 on Sunday 11 Oct.',
      time: '2h ago',
      unread: true
    },
    {
      id: 3,
      title: 'Swachh Survekshan 2026 Alert',
      desc: 'Rate your ward sanitation quality on the Swachhata feedback desk.',
      time: '1d ago',
      unread: false
    }
  ];

  return (
    <header className="civic-header">
      {/* Indian National Tricolor Accent Bar */}
      <div className="civic-tricolor-strip" />

      {/* Top Municipal Helpline Bar */}
      <div className="top-civic-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <span className="gov-badge">GOVERNMENT CIVIC PORTAL</span>
            <span className="helpline-text">
              Nagar Nigam 24x7 Toll-Free Helpline: <strong>1800-180-2026</strong> | Emergency Control Room: <strong>101 / 102</strong>
            </span>
          </div>
          <div className="top-bar-right">
            <span className="swachh-motto">Clean City • Green City • Smart Governance</span>
            <Link to="/future-scope" className="scope-link">
              <Sparkles size={13} />
              <span>MCA Roadmap & AI Scope</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="main-navbar">
        <div className="container nav-content">
          {/* Logo & Civic Branding */}
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <div className="logo-crest">
              <Building2 size={24} className="crest-icon" />
              <div className="crest-pin" />
            </div>
            <div className="brand-text">
              <div className="brand-title">
                <span className="title-nagar">Nagar</span>
                <span className="title-connect">Connect</span>
                <span className="state-tag">MP / UP</span>
              </div>
              <span className="brand-sub">Nagar Nigam Civic Complaint Redressal System</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="desktop-links">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
              Home Feed
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <PlusCircle size={15} />
              <span>Report Issue</span>
            </NavLink>
            <NavLink to="/my-complaints" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <FileText size={15} />
              <span>My Complaints</span>
              {stats.pending > 0 && <span className="nav-badge-pill">{stats.pending}</span>}
            </NavLink>
            <NavLink to="/map" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <MapPin size={15} />
              <span>Ward Map</span>
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => `nav-item admin-link ${isActive ? 'active' : ''}`}>
              <ShieldCheck size={16} />
              <span>Admin Portal</span>
              {stats.escalatedCount > 0 && <span className="nav-alert-dot" title="Escalations pending" />}
            </NavLink>
            <NavLink to="/login" className={({ isActive }) => `nav-item login-nav-link ${isActive ? 'active' : ''}`}>
              <LogIn size={15} />
              <span>Login</span>
            </NavLink>
          </nav>

          {/* Nav Right Actions (Notification + Role Switcher) */}
          <div className="nav-actions">
            {/* Notification Bell */}
            <div className="action-dropdown-wrapper" ref={notifRef}>
              <button 
                type="button" 
                className={`action-icon-btn ${showNotifications ? 'active' : ''}`}
                onClick={() => setShowNotifications(!showNotifications)}
                title="Civic Notifications"
              >
                <Bell size={18} />
                <span className="notif-badge">2</span>
              </button>

              {showNotifications && (
                <div className="dropdown-panel notif-dropdown card">
                  <div className="dropdown-header">
                    <div className="dh-left">
                      <Bell size={16} />
                      <strong>Municipal Notifications</strong>
                    </div>
                    <span className="unread-count">2 New</span>
                  </div>
                  <div className="dropdown-list">
                    {notifications.map((n) => (
                      <div key={n.id} className={`dropdown-item ${n.unread ? 'unread' : ''}`}>
                        <div className="item-dot" />
                        <div className="item-text">
                          <p className="item-title">{n.title}</p>
                          <p className="item-desc">{n.desc}</p>
                          <span className="item-time">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="dropdown-footer">
                    <Link to="/my-complaints" onClick={() => setShowNotifications(false)}>
                      View Grievance Status Updates →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Login / Switch Account Button */}
            <NavLink 
              to="/login" 
              className={({ isActive }) => `nav-login-btn ${isActive ? 'active' : ''}`}
              title="Citizen & Officer Authentication Portal"
            >
              <LogIn size={15} />
              <span>Login / Sign In</span>
            </NavLink>

            {/* Quick Role Switcher Pill */}
            <div className="role-switch-container" ref={roleRef}>
              <button 
                type="button" 
                className={`role-pill ${isAdmin ? 'role-admin' : 'role-citizen'}`}
                onClick={() => setShowRoleMenu(!showRoleMenu)}
              >
                <div className="role-avatar-wrapper">
                  <img src={user.avatar} alt={user.name} className="role-avatar-img" />
                </div>
                <div className="role-text-meta">
                  <span className="role-badge-title">
                    {isAdmin ? 'OFFICIAL / ADMIN' : 'CITIZEN'}
                  </span>
                  <span className="role-user-name">{user.name.split(' ')[0]}</span>
                </div>
                <ArrowRightLeft size={13} className="switch-icon" />
              </button>

              {showRoleMenu && (
                <div className="dropdown-panel role-dropdown card">
                  <div className="role-info-header">
                    <img src={user.avatar} alt={user.name} className="role-dropdown-avatar" />
                    <div>
                      <p className="role-dropdown-name">{user.name}</p>
                      <p className="role-dropdown-role">
                        {isAdmin ? user.designation : `${user.ward} • ${user.phone}`}
                      </p>
                    </div>
                  </div>
                  <div className="role-menu-options">
                    <div className="role-switch-tip">
                      Switch Role for Demo / MCA Evaluation:
                    </div>
                    <button 
                      type="button" 
                      className={`role-select-item ${!isAdmin ? 'selected' : ''}`}
                      onClick={() => handleRoleToggle('citizen')}
                    >
                      <User size={16} />
                      <div>
                        <strong>Citizen Mode</strong>
                        <span>Browse feed, lodge complaint & track tickets</span>
                      </div>
                    </button>
                    <button 
                      type="button" 
                      className={`role-select-item ${isAdmin ? 'selected' : ''}`}
                      onClick={() => handleRoleToggle('admin')}
                    >
                      <ShieldCheck size={16} />
                      <div>
                        <strong>Nagar Nigam Admin Mode</strong>
                        <span>Dispatch work orders, update status & SLA</span>
                      </div>
                    </button>
                  </div>
                  <div className="role-dropdown-footer">
                    <Link to="/login" onClick={() => setShowRoleMenu(false)} className="login-switch-link">
                      <ExternalLink size={13} />
                      <span>Switch Account / Sign In</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button 
              type="button" 
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-user">
            <img src={user.avatar} alt={user.name} className="mobile-user-avatar" />
            <div>
              <p className="mobile-user-name">{user.name}</p>
              <span className={`mobile-user-role ${isAdmin ? 'admin' : 'citizen'}`}>
                {isAdmin ? 'Nagar Nigam Officer' : 'Verified Citizen'}
              </span>
            </div>
          </div>
          <nav className="mobile-nav-list">
            <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              Home Feed
            </NavLink>
            <NavLink to="/register" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <PlusCircle size={16} /> Report Complaint
            </NavLink>
            <NavLink to="/my-complaints" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <FileText size={16} /> My Complaints ({stats.total})
            </NavLink>
            <NavLink to="/map" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <MapPin size={16} /> Interactive Map
            </NavLink>
            <NavLink to="/admin" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item mobile-admin">
              <ShieldCheck size={16} /> Nagar Nigam Admin Portal
            </NavLink>
            <NavLink to="/future-scope" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <Sparkles size={16} /> Future Scope & MCA Features
            </NavLink>
            <NavLink to="/login" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <LogIn size={16} /> Sign In
            </NavLink>
            <NavLink to="/signup" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-item">
              <User size={16} /> Sign Up / Register
            </NavLink>
          </nav>
          <div className="mobile-drawer-role-switch">
            <span className="role-switch-label">Switch Persona:</span>
            <div className="mobile-role-btns">
              <button 
                type="button" 
                className={`btn btn-sm ${!isAdmin ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleRoleToggle('citizen')}
              >
                Citizen (Rajesh)
              </button>
              <button 
                type="button" 
                className={`btn btn-sm ${isAdmin ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleRoleToggle('admin')}
              >
                Admin (Er. Verma)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
