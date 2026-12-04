import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  ListTodo, 
  MapPin, 
  Bell, 
  User, 
  ShieldCheck, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Menu,
  X,
  ArrowRightLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import './Sidebar.css';

export default function Sidebar({ mobileOpen, setMobileOpen, collapsed, setCollapsed }) {
  const { user, role, isAdmin, switchRole, logout } = useAuth();
  const { stats } = useComplaints();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleRole = () => {
    const nextRole = role === 'admin' ? 'citizen' : 'admin';
    switchRole(nextRole);
    if (nextRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const navItems = [
    {
      to: isAdmin ? '/admin' : '/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      badge: null
    },
    {
      to: '/feed',
      icon: FileText,
      label: 'Home Feed',
      badge: stats.total > 0 ? stats.total : null
    },
    {
      to: '/register',
      icon: PlusCircle,
      label: 'Report an Issue',
      highlight: true
    },
    {
      to: '/my-complaints',
      icon: ListTodo,
      label: 'My Complaints',
      badge: stats.pending > 0 ? stats.pending : null
    },
    {
      to: '/map',
      icon: MapPin,
      label: 'Ward Map',
      badge: 'Pune'
    },
    {
      to: '/notifications',
      icon: Bell,
      label: 'Notifications',
      badge: '3'
    },
    {
      to: '/profile',
      icon: User,
      label: 'Profile / Settings'
    }
  ];

  // If citizen, allow navigating to Admin Portal preview; if admin, highlight it
  const adminNavItem = {
    to: '/admin',
    icon: ShieldCheck,
    label: 'Admin Portal',
    badge: isAdmin ? 'Active' : 'Officer'
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="sidebar-mobile-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand-container">
          <div className="sidebar-brand-link" onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')}>
            <div className="brand-logo-cube">
              <Building2 size={24} color="#FFFFFF" />
            </div>
            {!collapsed && (
              <div className="brand-text-block">
                <span className="brand-name">NagarConnect</span>
                <span className="brand-sub">Pune Municipal Corp</span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            type="button"
            className="sidebar-collapse-btn desktop-only"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            className="sidebar-close-btn mobile-only"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Quick Location Badge */}
        {!collapsed && (
          <div className="sidebar-location-pill">
            <MapPin size={14} className="pill-icon" />
            <span>Pune, Maharashtra</span>
          </div>
        )}

        {/* Main Navigation Menu */}
        <nav className="sidebar-nav-scroll">
          <div className="nav-group-label">{!collapsed && 'MAIN MENU'}</div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => 
                  `sidebar-nav-item ${isActive ? 'active' : ''} ${item.highlight ? 'item-highlight' : ''}`
                }
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
              >
                <div className="nav-item-icon-wrap">
                  <Icon size={20} />
                </div>
                {!collapsed && (
                  <>
                    <span className="nav-item-label">{item.label}</span>
                    {item.badge && <span className="nav-item-badge">{item.badge}</span>}
                  </>
                )}
              </NavLink>
            );
          })}

          <div className="nav-group-label">{!collapsed && 'ADMINISTRATION'}</div>

          <NavLink
            to={adminNavItem.to}
            className={({ isActive }) => 
              `sidebar-nav-item admin-item ${isActive ? 'active' : ''}`
            }
            onClick={() => setMobileOpen(false)}
            title={collapsed ? adminNavItem.label : undefined}
          >
            <div className="nav-item-icon-wrap">
              <ShieldCheck size={20} />
            </div>
            {!collapsed && (
              <>
                <span className="nav-item-label">{adminNavItem.label}</span>
                <span className="nav-item-badge badge-admin">{adminNavItem.badge}</span>
              </>
            )}
          </NavLink>
        </nav>

        {/* Bottom User Area & Logout */}
        <div className="sidebar-bottom-container">
          {/* Role Switcher Button */}
          {!collapsed && (
            <button
              type="button"
              className="role-toggle-btn"
              onClick={toggleRole}
              title="Switch demo identity"
            >
              <ArrowRightLeft size={14} />
              <span>Switch to {isAdmin ? 'Citizen View' : 'Officer View'}</span>
            </button>
          )}

          {/* User Profile Summary */}
          <div className="sidebar-user-card" onClick={() => navigate('/profile')}>
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
              alt={user?.name}
              className="user-avatar-img"
            />
            {!collapsed && (
              <div className="user-details-text">
                <span className="user-full-name">{user?.name || 'Citizen User'}</span>
                <div className="user-role-badge">
                  <span className={`role-dot ${isAdmin ? 'admin-dot' : 'citizen-dot'}`} />
                  <span>{isAdmin ? 'PMC Officer' : 'Pune Citizen'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Logout Action */}
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleLogout}
            title="Log Out of NagarConnect"
          >
            <LogOut size={18} />
            {!collapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
