import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  MapPin, 
  SlidersHorizontal, 
  Clock, 
  RefreshCw, 
  CheckCircle2, 
  FileText, 
  AlertCircle,
  Megaphone,
  UserCheck,
  PhoneCall,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  RotateCcw,
  LogIn
} from 'lucide-react';
import ComplaintCard from '../components/ComplaintCard';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, WARDS } from '../data/categories';
import './Home.css';

export default function Home() {
  const { complaints, stats, resetToSampleData } = useComplaints();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedWard, setSelectedWard] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent'); // 'recent' | 'upvoted'

  // Filter complaints
  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Ward filter
      if (selectedWard !== 'all' && item.wardId !== selectedWard) {
        return false;
      }
      // Status filter
      if (selectedStatus !== 'all' && item.status !== selectedStatus) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesLoc = item.location.toLowerCase().includes(query);
        const matchesId = item.id.toLowerCase().includes(query);
        const matchesCat = item.categoryLabel?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesLoc && !matchesId && !matchesCat) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'upvoted') {
        return (b.likesCount || 0) - (a.likesCount || 0);
      }
      // default: most recent
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [complaints, selectedCategory, selectedWard, selectedStatus, searchQuery, sortBy]);

  const handleSelectOnMap = (complaint) => {
    navigate(`/map?id=${complaint.id}`);
  };

  return (
    <div className="citizen-home-page">
      {/* 1. Welcome & Civic Banner Section */}
      <section className="civic-hero-banner">
        <div className="container hero-content">
          <div className="hero-text-side">
            <div className="hero-pill-badge">
              <span className="dot-live" />
              <span>Nagar Nigam Citizen Redressal Portal 2026</span>
            </div>
            <h1 className="hero-heading">
              Namaste, <span className="highlight-name">{user.name.split(' ')[0]}</span>!
            </h1>
            <p className="hero-subtitle">
              Empowering citizens to report civic grievances, track ward infrastructure repairs, and hold municipal departments accountable in real time.
            </p>
            <div className="hero-cta-group">
              <Link to="/register" className="btn btn-accent btn-lg">
                <PlusCircle size={18} />
                <span>Report a Civic Issue</span>
              </Link>
              <Link to="/map" className="btn btn-secondary btn-lg hero-outline-btn">
                <MapPin size={18} />
                <span>Explore Ward GIS Map</span>
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg hero-outline-btn">
                <LogIn size={18} />
                <span>Login / Switch Role</span>
              </Link>
            </div>
          </div>

          <div className="hero-card-side">
            <div className="ward-info-card card">
              <div className="wic-header">
                <div className="wic-badge">YOUR JURISDICTION</div>
                <span className="wic-zone">Central Zone 2</span>
              </div>
              <h3 className="wic-ward-name">{user.ward || 'Ward 12 – Civil Lines'}</h3>
              <p className="wic-officer">
                Assigned Zonal Nodal Officer: <strong>Er. Sandeep Joshi (AE)</strong>
              </p>
              <div className="wic-stats-row">
                <div className="wic-stat">
                  <span className="stat-label">Active in Ward</span>
                  <span className="stat-value">14 Issues</span>
                </div>
                <div className="wic-stat">
                  <span className="stat-label">Avg. Resolution</span>
                  <span className="stat-value text-green">36 Hours</span>
                </div>
              </div>
              <div className="wic-footer">
                <PhoneCall size={14} className="wic-call-icon" />
                <span>Ward Control Desk: 0731-2549801</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Statistics Bar */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {/* Total Complaints */}
            <div className="stat-card card">
              <div className="stat-icon-wrap bg-blue-subtle">
                <FileText size={22} className="text-primary" />
              </div>
              <div className="stat-meta">
                <span className="stat-title">Total Lodged</span>
                <div className="stat-number-row">
                  <span className="stat-number">{stats.total}</span>
                  <span className="stat-trend positive">
                    <TrendingUp size={12} /> Live
                  </span>
                </div>
                <span className="stat-subtext">Across all municipal zones</span>
              </div>
            </div>

            {/* Pending Review */}
            <div className="stat-card card">
              <div className="stat-icon-wrap bg-amber-subtle">
                <Clock size={22} className="text-amber" />
              </div>
              <div className="stat-meta">
                <span className="stat-title">Under Review</span>
                <div className="stat-number-row">
                  <span className="stat-number text-amber">{stats.pending}</span>
                  <span className="stat-sub-badge">In Queue</span>
                </div>
                <span className="stat-subtext">Awaiting division routing</span>
              </div>
            </div>

            {/* In Progress */}
            <div className="stat-card card">
              <div className="stat-icon-wrap bg-cyan-subtle">
                <RefreshCw size={22} className="text-cyan" />
              </div>
              <div className="stat-meta">
                <span className="stat-title">In Progress</span>
                <div className="stat-number-row">
                  <span className="stat-number text-cyan">{stats.inProgress}</span>
                  <span className="stat-sub-badge bg-blue">Field Crew Deployed</span>
                </div>
                <span className="stat-subtext">Work order active on ground</span>
              </div>
            </div>

            {/* Resolved */}
            <div className="stat-card card">
              <div className="stat-icon-wrap bg-green-subtle">
                <CheckCircle2 size={22} className="text-green" />
              </div>
              <div className="stat-meta">
                <span className="stat-title">Redressed / Closed</span>
                <div className="stat-number-row">
                  <span className="stat-number text-green">{stats.resolved}</span>
                  <span className="stat-trend-percent">{stats.resolutionRate}% Rate</span>
                </div>
                <span className="stat-subtext">Photographic proof verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Filter Chips (Horizontal Scrolling / Bar) */}
      <section className="category-chips-section">
        <div className="container">
          <div className="category-chips-header">
            <h2 className="section-title">Civic Issue Categories</h2>
            <span className="category-count-hint">Click to filter public grievance feed</span>
          </div>
          <div className="chips-scroll-container">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-chip ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span className="chip-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Main Feed Section with Search, Locality Filters, and Public Complaints */}
      <section className="feed-main-section">
        <div className="container feed-container-layout">
          {/* Left Column: Complaint Stream */}
          <div className="feed-stream-column">
            {/* Filter & Search Toolbar */}
            <div className="feed-toolbar card">
              {/* Search Bar */}
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search complaints by title, ward, landmark, ticket #..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="feed-search-input"
                />
                {searchQuery && (
                  <button 
                    type="button" 
                    className="clear-search-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Dropdowns Row: Ward, Status, Sort */}
              <div className="toolbar-controls-row">
                <div className="filter-group">
                  <MapPin size={15} className="control-icon" />
                  <select
                    value={selectedWard}
                    onChange={(e) => setSelectedWard(e.target.value)}
                    className="filter-select"
                  >
                    {WARDS.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <Filter size={15} className="control-icon" />
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="filter-group">
                  <SlidersHorizontal size={15} className="control-icon" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="filter-select"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="upvoted">Most Upvoted / Supported</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filters Summary Pill */}
            {(selectedCategory !== 'all' || selectedWard !== 'all' || selectedStatus !== 'all' || searchQuery) && (
              <div className="active-filters-bar">
                <span>
                  Showing <strong>{filteredComplaints.length}</strong> grievance{filteredComplaints.length !== 1 ? 's' : ''}
                </span>
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedWard('all');
                    setSelectedStatus('all');
                    setSearchQuery('');
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Complaints List (Instagram Feed) */}
            <div className="complaint-feed-list">
              {filteredComplaints.length > 0 ? (
                filteredComplaints.map((item) => (
                  <ComplaintCard
                    key={item.id}
                    complaint={item}
                    onSelectOnMap={handleSelectOnMap}
                  />
                ))
              ) : (
                <div className="empty-feed-card card">
                  <div className="empty-icon-circle">
                    <Search size={32} />
                  </div>
                  <h3>No Complaints Found</h3>
                  <p>
                    No civic grievances matched your active filters. Try clearing your search keywords or switching category/ward filters.
                  </p>
                  <div className="empty-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedWard('all');
                        setSelectedStatus('all');
                        setSearchQuery('');
                      }}
                    >
                      Reset Filters
                    </button>
                    <Link to="/register" className="btn btn-primary">
                      <PlusCircle size={15} />
                      <span>Lodge New Complaint</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Civic Sidebar Widgets */}
          <aside className="feed-sidebar-column">
            {/* Quick Action Box */}
            <div className="sidebar-widget action-box-widget card">
              <div className="widget-header">
                <Sparkles size={18} className="text-primary" />
                <h3>Notice an Issue?</h3>
              </div>
              <p className="widget-desc">
                Potholes, broken streetlights, or waste accumulation? Submit geo-tagged evidence in 60 seconds.
              </p>
              <Link to="/register" className="btn btn-accent btn-block">
                <PlusCircle size={16} />
                <span>Submit Grievance</span>
              </Link>
            </div>

            {/* Nagar Nigam Public Announcements */}
            <div className="sidebar-widget announcements-widget card">
              <div className="widget-header">
                <Megaphone size={18} className="text-amber" />
                <h3>Municipal Notices</h3>
              </div>
              <div className="announcement-items">
                <div className="announcement-item">
                  <span className="item-badge high">URGENT</span>
                  <h4>Monsoon Drain De-silting Drive</h4>
                  <p>Special de-silting super-suckers operational in Ward 03 & 12 today.</p>
                  <span className="ann-date">10 Oct 2026</span>
                </div>
                <div className="announcement-item">
                  <span className="item-badge">NOTICE</span>
                  <h4>E-Waste Collection Mobile Van</h4>
                  <p>Mobile collection van at Gandhi Chowk Market from 10 AM to 4 PM.</p>
                  <span className="ann-date">12 Oct 2026</span>
                </div>
              </div>
            </div>

            {/* Citizen Charter Redressal Guarantee */}
            <div className="sidebar-widget charter-widget card">
              <div className="widget-header">
                <ShieldCheck size={18} className="text-green" />
                <h3>Redressal Guarantee</h3>
              </div>
              <ul className="charter-sla-list">
                <li>
                  <strong>24 Hours:</strong> Water contamination & fallen trees
                </li>
                <li>
                  <strong>48 Hours:</strong> Garbage pile-up & pothole repairs
                </li>
                <li>
                  <strong>72 Hours:</strong> Streetlight darkness & sewage leaks
                </li>
              </ul>
              <div className="charter-escalation-note">
                Unresolved tickets auto-escalate to Zonal Commissioner after 72 hours.
              </div>
            </div>

            {/* Reset Demo Data Helper */}
            <div className="sidebar-widget reset-widget card">
              <div className="reset-widget-content">
                <div>
                  <strong>Demo State Reset</strong>
                  <p>Reset mock complaints to default state</p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={resetToSampleData}
                  title="Reload default demo complaints"
                >
                  <RotateCcw size={14} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
