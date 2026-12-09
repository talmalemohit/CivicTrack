
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  MapPin,
  Bell,
  Sun,
  Moon
} from 'lucide-react';

import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Sidebar.css';

export default function MainLayout({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const location = useLocation();
  const navigate = useNavigate();

  // Determine current page title
  const getPageInfo = () => {
    const path = location.pathname;

    if (path === '/dashboard') {
      return {
        title: 'Citizen Dashboard',
        breadcrumb: 'Pune Portal / Overview'
      };
    }

    if (path === '/feed') {
      return {
        title: 'Civic Issues Feed',
        breadcrumb: 'Pune Portal / Public Feed'
      };
    }

    if (path === '/register') {
      return {
        title: 'Report an Issue',
        breadcrumb: 'Pune Portal / New Grievance'
      };
    }

    if (path === '/my-complaints') {
      return {
        title: 'My Complaints',
        breadcrumb: 'Pune Portal / Grievance Tracker'
      };
    }

    if (path === '/map') {
      return {
        title: 'Pune Ward Map View',
        breadcrumb: 'Pune Portal / GIS Map'
      };
    }

    if (path === '/admin') {
      return {
        title: 'Municipal Officer Dashboard',
        breadcrumb: 'PMC Operations / Zonal Administration'
      };
    }

    if (path === '/notifications') {
      return {
        title: 'Notifications & Alerts',
        breadcrumb: 'Pune Portal / Civic Updates'
      };
    }

    if (path === '/profile') {
      return {
        title: 'Citizen Profile & Settings',
        breadcrumb: 'Pune Portal / Account'
      };
    }

    return {
      title: 'CiviTrack Portal',
      breadcrumb: 'Pune Municipal Corporation'
    };
  };

  const pageInfo = getPageInfo();

  return (
    <div className="app-layout">

      {/* Vertical Sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">

        {/* Topbar */}
        <header className="app-topbar">

          <div className="topbar-left">
            <button
              type="button"
              className="topbar-menu-trigger mobile-only"
              onClick={() => setMobileSidebarOpen(true)}
              title="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>

            <div className="topbar-page-info">
              <span className="topbar-page-title">
                {pageInfo.title}
              </span>

              <span className="topbar-breadcrumb">
                {pageInfo.breadcrumb}
              </span>
            </div>
          </div>

          <div className="topbar-right">

            <div className="topbar-location-tag">
              <MapPin size={14} />
              <span>Pune Municipal Corporation</span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              className="topbar-theme-btn"
              onClick={toggleTheme}
              title={
                theme === 'light'
                  ? 'Switch to Dark Mode'
                  : 'Switch to Light Mode'
              }
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <Moon size={19} />
              ) : (
                <Sun size={19} />
              )}
            </button>

            {/* Notifications */}
            <button
              type="button"
              className="topbar-notif-btn"
              onClick={() => navigate('/notifications')}
              title="Notifications"
            >
              <Bell size={18} />
              <span className="notif-unread-dot" />
            </button>

            {/* User Profile */}
            <div
              className="topbar-user-pill"
              onClick={() => navigate('/profile')}
              title="View Profile"
            >
              <img
                src={
                  user?.avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
                }
                alt={user?.name || 'User'}
                className="topbar-avatar"
              />

              <span className="topbar-username desktop-only">
                {user?.name?.split(' ')[0] || 'User'}
              </span>
            </div>

          </div>
        </header>

        {/* Content Outlet */}
        <main className="content-outlet">
          {children}
        </main>

      </div>
    </div>
  );
}
