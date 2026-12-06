import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  MapPin, 
  SlidersHorizontal, 
  Clock, 
  CheckCircle2, 
  FileText, 
  AlertCircle,
  Building2,
  TrendingUp,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import ComplaintCard from '../components/ComplaintCard';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, WARDS, PUNE_LOCALITIES } from '../data/categories';
import './Home.css';


export default function Home() {
  const { complaints, stats, resetToSampleData } = useComplaints();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocality, setSelectedLocality] = useState('all');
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
      // Locality filter
      if (selectedLocality !== 'all') {
        const itemLoc = (item.locality || item.location || '').toLowerCase();
        if (!itemLoc.includes(selectedLocality.toLowerCase())) {
          return false;
        }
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
  }, [complaints, selectedCategory, selectedLocality, selectedStatus, searchQuery, sortBy]);

  const handleSelectOnMap = (complaint) => {
    navigate(`/map?id=${complaint.id}`);
  };

  return (
    <div className="public-feed-page">
      {/* Top Header & Search Bar */}
      <div className="feed-header-section">
        <div className="feed-header-content">
          <div>
            <h1 className="feed-title">Pune Civic Issues Feed</h1>
            <p className="feed-subtitle">
              Public timeline of civic grievances reported across Pune Municipal Corporation zones.
            </p>
          </div>

          <Link to="/register" className="btn btn-primary feed-report-btn">
            <PlusCircle size={18} />
            <span>Report Civic Issue</span>
          </Link>
        </div>

        {/* Search & Main Filter Controls */}
        <div className="feed-controls-card">
          <div className="search-bar-wrap">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search by Pune locality, complaint ID, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
          </div>

          <div className="filter-dropdowns-row">
            {/* Locality Selector */}
            <div className="dropdown-field">
              <MapPin size={15} className="field-icon" />
              <select
                value={selectedLocality}
                onChange={(e) => setSelectedLocality(e.target.value)}
                className="control-select"
              >
                <option value="all">All Pune Localities</option>
                {PUNE_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Status Selector */}
            <div className="dropdown-field">
              <Clock size={15} className="field-icon" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="control-select"
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div className="dropdown-field">
              <SlidersHorizontal size={15} className="field-icon" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="control-select"
              >
                <option value="recent">Most Recent</option>
                <option value="upvoted">Most Upvoted</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="category-pills-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Complaint Cards Stream */}
      <div className="feed-stream-layout">
        <div className="feed-main-stream">
          {/* Active Filter Counter */}
          <div className="stream-info-bar">
            <span className="results-count">
              Showing <strong>{filteredComplaints.length}</strong> complaints
              {selectedLocality !== 'all' && ` in ${selectedLocality}`}
              {selectedCategory !== 'all' && ` • Category: ${selectedCategory}`}
            </span>

            {(selectedCategory !== 'all' || selectedLocality !== 'all' || selectedStatus !== 'all' || searchQuery) && (
              <button
                type="button"
                className="reset-filters-btn"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLocality('all');
                  setSelectedStatus('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Complaints Feed List */}
          {filteredComplaints.length > 0 ? (
            <div className="cards-feed-list">
              {filteredComplaints.map((item) => (
                <ComplaintCard
                  key={item.id}
                  complaint={item}
                  onSelectOnMap={handleSelectOnMap}
                />
              ))}
            </div>
          ) : (
            <div className="empty-feed-card card">
              <AlertCircle size={44} color="#94A3B8" />
              <h3>No matching complaints found</h3>
              <p>Try adjusting your category, locality, or search filter.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLocality('all');
                  setSelectedStatus('all');
                  setSearchQuery('');
                }}
              >
                Show All Pune Complaints
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Info Widget on Desktop */}
        <aside className="feed-side-widget">
          <div className="widget-card card">
            <div className="widget-header">
              <ShieldCheck size={18} color="#2563EB" />
              <h3>Pune Municipal Zones</h3>
            </div>
            <p className="widget-desc">
              Grievances are automatically dispatched to the relevant Ward Office under PMC SLA norms.
            </p>
            <div className="ward-list-mini">
              <div className="ward-mini-item">
                <strong>Zone 1 (Central Pune)</strong>
                <span>Shivajinagar, Swargate, Deccan</span>
              </div>
              <div className="ward-mini-item">
                <strong>Zone 2 (South-West)</strong>
                <span>Kothrud, Karve Nagar</span>
              </div>
              <div className="ward-mini-item">
                <strong>Zone 3 (West Pune)</strong>
                <span>Baner, Balewadi, Aundh</span>
              </div>
              <div className="ward-mini-item">
                <strong>Zone 4 (North-East)</strong>
                <span>Viman Nagar, Kharadi</span>
              </div>
              <div className="ward-mini-item">
                <strong>Zone 5 (East Pune)</strong>
                <span>Hadapsar, Magarpatta</span>
              </div>
              <div className="ward-mini-item">
                <strong>Zone 6 (North-West)</strong>
                <span>Wakad, Hinjawadi IT Corridor</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-light btn-block"
              style={{ marginTop: '1rem' }}
              onClick={resetToSampleData}
              title="Reset sample Pune grievances"
            >
              <RotateCcw size={14} />
              <span>Reset Sample Pune Data</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
