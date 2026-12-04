import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  MapPin, 
  FileText, 
  TrendingUp, 
  ShieldCheck, 
  PhoneCall, 
  Calendar, 
  Car, 
  Trash2, 
  Droplets, 
  Lightbulb, 
  Activity,
  Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import StatusBadge from '../components/StatusBadge';
import './CitizenDashboard.css';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const { complaints, stats } = useComplaints();
  const navigate = useNavigate();

  // Get recent 4 complaints
  const recentComplaints = complaints.slice(0, 4);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'roads': return <Car size={18} color="#EA580C" />;
      case 'garbage': return <Trash2 size={18} color="#10B981" />;
      case 'water': return <Activity size={18} color="#0891B2" />;
      case 'drainage': return <Droplets size={18} color="#0284C7" />;
      case 'streetlights': return <Lightbulb size={18} color="#D97706" />;
      case 'electricity': return <Zap size={18} color="#F59E0B" />;
      default: return <FileText size={18} color="#64748B" />;
    }
  };

  return (
    <div className="citizen-dashboard-container">
      {/* Welcome Hero Card */}
      <div className="dashboard-hero-card">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={16} />
            <span>Pune Municipal Corporation (PMC) • Citizen Service Desk</span>
          </div>

          <h1 className="hero-greeting">
            Welcome back, {user?.name || 'Citizen'}!
          </h1>
          <p className="hero-subtext">
            Track civic grievances, report neighborhood infrastructure issues, and monitor real-time municipal resolutions in Pune.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary hero-btn-primary">
              <PlusCircle size={18} />
              <span>Report a New Issue</span>
            </Link>

            <Link to="/my-complaints" className="btn btn-outline hero-btn-secondary">
              <FileText size={18} />
              <span>Track My Complaints</span>
            </Link>

            <Link to="/map" className="btn btn-outline hero-btn-secondary">
              <MapPin size={18} />
              <span>Pune Ward Map</span>
            </Link>
          </div>
        </div>

        <div className="hero-quick-info">
          <div className="info-box">
            <span className="info-label">Current Locality</span>
            <span className="info-value">Baner, Pune</span>
          </div>
          <div className="info-box">
            <span className="info-label">Assigned Ward</span>
            <span className="info-value">Ward 14 (Zone 3)</span>
          </div>
          <div className="info-box">
            <span className="info-label">PMC Helpline</span>
            <span className="info-value hotline">
              <PhoneCall size={14} /> 1800-103-0222
            </span>
          </div>
        </div>
      </div>

      {/* 4 Key Statistics Cards */}
      <div className="stats-cards-grid">
        <div className="metric-card metric-total" onClick={() => navigate('/feed')}>
          <div className="metric-header">
            <span className="metric-title">Total Registered</span>
            <div className="metric-icon-box total-box">
              <FileText size={20} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-number">{stats.total}</span>
            <span className="metric-sub">Across Pune wards</span>
          </div>
          <div className="metric-footer">
            <span className="trend-text positive">
              <TrendingUp size={14} /> Active public grievances
            </span>
          </div>
        </div>

        <div className="metric-card metric-pending" onClick={() => navigate('/my-complaints')}>
          <div className="metric-header">
            <span className="metric-title">Pending Review</span>
            <div className="metric-icon-box pending-box">
              <Clock size={20} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-number">{stats.pending}</span>
            <span className="metric-sub">Awaiting division triage</span>
          </div>
          <div className="metric-footer">
            <span className="metric-note">Under 48hr SLA</span>
          </div>
        </div>

        <div className="metric-card metric-progress" onClick={() => navigate('/my-complaints')}>
          <div className="metric-header">
            <span className="metric-title">In Progress</span>
            <div className="metric-icon-box progress-box">
              <AlertCircle size={20} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-number">{stats.inProgress}</span>
            <span className="metric-sub">Field engineers assigned</span>
          </div>
          <div className="metric-footer">
            <span className="metric-note">On-site work underway</span>
          </div>
        </div>

        <div className="metric-card metric-resolved" onClick={() => navigate('/feed')}>
          <div className="metric-header">
            <span className="metric-title">Resolved</span>
            <div className="metric-icon-box resolved-box">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-number">{stats.resolved}</span>
            <span className="metric-sub">Verified with photos</span>
          </div>
          <div className="metric-footer">
            <span className="trend-text resolved-trend">
              <CheckCircle2 size={14} /> 94% satisfaction
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Activity & PMC Advisory */}
      <div className="dashboard-content-split">
        {/* Left: Recent Activity Feed */}
        <div className="recent-activity-panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Recent Complaint Activity</h2>
              <p className="panel-sub">Latest civic reports submitted in Pune</p>
            </div>
            <Link to="/feed" className="btn btn-outline btn-sm">
              <span>View All Feed</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="recent-list">
            {recentComplaints.map((item) => (
              <div key={item.id} className="recent-item-card" onClick={() => navigate('/feed')}>
                <div className="item-thumbnail">
                  <img src={item.imageUrl} alt={item.title} />
                  <div className="category-pill-overlay">
                    {getCategoryIcon(item.category)}
                  </div>
                </div>

                <div className="item-details">
                  <div className="item-top-row">
                    <span className="item-id-tag">{item.id}</span>
                    <StatusBadge status={item.status} />
                  </div>

                  <h3 className="item-title">{item.title}</h3>

                  <div className="item-meta-row">
                    <span className="meta-loc">
                      <MapPin size={13} /> {item.location}
                    </span>
                    <span className="meta-time">
                      <Calendar size={13} /> {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>

                  {item.officialRemarks && (
                    <div className="item-official-snippet">
                      <strong>PMC Official:</strong> {item.officialRemarks}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick Action & PMC Civic Announcements */}
        <div className="dashboard-side-panel">
          {/* Quick Report Issue Card */}
          <div className="quick-report-widget">
            <h3>Notice a Civic Issue?</h3>
            <p>Upload a photo with geolocation and PMC field officers will be dispatched immediately.</p>
            <button 
              type="button" 
              className="btn btn-primary btn-block"
              onClick={() => navigate('/register')}
            >
              <PlusCircle size={18} />
              <span>Report Civic Issue Now</span>
            </button>
          </div>

          {/* Pune Municipal Announcements */}
          <div className="pmc-announcements-card">
            <div className="announcement-header">
              <ShieldCheck size={18} color="#2563EB" />
              <h4>PMC Public Advisories</h4>
            </div>

            <div className="announcement-list">
              <div className="announcement-item">
                <span className="announcement-date">26 Nov 2026</span>
                <h5>Pre-Monsoon Culvert Desilting Drive</h5>
                <p>Zone 3 (Baner & Kothrud) drainage teams are conducting super-sucker cleanups along major arterial avenues.</p>
              </div>

              <div className="announcement-item">
                <span className="announcement-date">25 Nov 2026</span>
                <h5>Karve Road Water Feeder Maintenance</h5>
                <p>Restoration of 300mm pipeline collar completed near Kothrud stand; normal pressure restored.</p>
              </div>

              <div className="announcement-item">
                <span className="announcement-date">24 Nov 2026</span>
                <h5>Swachh Pune 2026 Feedback Open</h5>
                <p>Citizens are invited to rate sanitation cleanliness across their respective municipal wards.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
