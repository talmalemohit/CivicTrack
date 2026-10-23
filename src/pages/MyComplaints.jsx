import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Search, 
  Filter, 
  PlusCircle, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  User, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import Timeline from '../components/Timeline';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/categories';
import './MyComplaints.css';

export default function MyComplaints() {
  const { complaints } = useComplaints();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState('All'); // 'All' | 'Pending' | 'In Progress' | 'Resolved' | 'Rejected'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('me'); // 'me' (Rajesh Sharma) | 'all'

  // Filter complaints
  const filteredList = useMemo(() => {
    return complaints.filter((item) => {
      // Scope filter: Rajesh Sharma vs all
      if (scopeFilter === 'me') {
        const isMine = item.author?.name === user.name || item.author?.name === 'Rajesh Sharma';
        if (!isMine) return false;
      }

      // Status tab
      if (activeTab !== 'All' && item.status !== activeTab) {
        return false;
      }

      // Category
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesId = item.id.toLowerCase().includes(q);
        const matchesLoc = item.location.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesId && !matchesLoc) return false;
      }

      return true;
    });
  }, [complaints, scopeFilter, activeTab, selectedCategory, searchQuery, user.name]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Counts for tabs
  const tabCounts = useMemo(() => {
    const base = complaints.filter((c) => {
      if (scopeFilter === 'me') {
        return c.author?.name === user.name || c.author?.name === 'Rajesh Sharma';
      }
      return true;
    });
    return {
      all: base.length,
      pending: base.filter((c) => c.status === 'Pending').length,
      inProgress: base.filter((c) => c.status === 'In Progress').length,
      resolved: base.filter((c) => c.status === 'Resolved').length,
      rejected: base.filter((c) => c.status === 'Rejected').length
    };
  }, [complaints, scopeFilter, user.name]);

  return (
    <div className="my-complaints-page">
      {/* Header Banner */}
      <div className="my-complaints-header">
        <div className="container">
          <div className="mch-row">
            <div>
              <span className="mch-tag">CITIZEN GRIEVANCE TRACKER</span>
              <h1>My Registered Complaints</h1>
              <p>
                Track live department progress, field inspection notes, and official redressal timelines for your logged issues.
              </p>
            </div>
            <Link to="/register" className="btn btn-accent btn-lg mch-lodge-btn">
              <PlusCircle size={18} />
              <span>Lodge New Grievance</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mc-content-wrap">
        {/* Scope Toggle & Stats Bar */}
        <div className="mc-top-bar card">
          <div className="scope-switch-group">
            <button
              type="button"
              className={`scope-btn ${scopeFilter === 'me' ? 'active' : ''}`}
              onClick={() => setScopeFilter('me')}
            >
              <User size={15} />
              <span>Submitted by Me ({user.name.split(' ')[0]})</span>
            </button>
            <button
              type="button"
              className={`scope-btn ${scopeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setScopeFilter('all')}
            >
              <span>All Civic Complaints ({complaints.length})</span>
            </button>
          </div>

          <div className="mc-quick-stats">
            <div className="mqs-item">
              <span className="mqs-num">{tabCounts.all}</span>
              <span className="mqs-lbl">Total</span>
            </div>
            <div className="mqs-item">
              <span className="mqs-num text-amber">{tabCounts.pending}</span>
              <span className="mqs-lbl">Pending</span>
            </div>
            <div className="mqs-item">
              <span className="mqs-num text-cyan">{tabCounts.inProgress}</span>
              <span className="mqs-lbl">In Progress</span>
            </div>
            <div className="mqs-item">
              <span className="mqs-num text-green">{tabCounts.resolved}</span>
              <span className="mqs-lbl">Resolved</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs & Search Controls */}
        <div className="mc-controls-card card">
          {/* Status Tabs */}
          <div className="status-tabs-row">
            {[
              { id: 'All', label: 'All Issues', count: tabCounts.all },
              { id: 'Pending', label: 'Pending Review', count: tabCounts.pending },
              { id: 'In Progress', label: 'In Progress', count: tabCounts.inProgress },
              { id: 'Resolved', label: 'Resolved', count: tabCounts.resolved },
              { id: 'Rejected', label: 'Rejected', count: tabCounts.rejected }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="tab-pill">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Secondary Controls (Search + Category) */}
          <div className="mc-search-filter-row">
            <div className="mc-search-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search ticket ID, title, landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mc-search-input"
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

            <div className="mc-cat-wrap">
              <Filter size={15} className="filter-icon" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="mc-select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Listing */}
        <div className="mc-list-container">
          {filteredList.length > 0 ? (
            filteredList.map((item) => {
              const isExpanded = expandedId === item.id;
              const formattedDate = new Date(item.createdAt).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              });

              return (
                <div key={item.id} className={`mc-ticket-card card ${isExpanded ? 'expanded' : ''}`}>
                  {/* Card Main Summary Header */}
                  <div className="ticket-summary-header" onClick={() => toggleExpand(item.id)}>
                    <div className="tsh-left">
                      <div className="tsh-thumb-wrap">
                        <img src={item.imageUrl} alt={item.title} className="tsh-thumb" />
                      </div>
                      <div className="tsh-info">
                        <div className="tsh-badge-row">
                          <span className="tsh-id">{item.id}</span>
                          <span className="tsh-cat">{item.categoryLabel}</span>
                          <span className="tsh-date">
                            <Calendar size={12} /> {formattedDate}
                          </span>
                        </div>
                        <h3 className="tsh-title">{item.title}</h3>
                        <div className="tsh-location">
                          <MapPin size={13} className="loc-pin" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="tsh-right">
                      <StatusBadge status={item.status} />
                      <button 
                        type="button" 
                        className="expand-toggle-btn"
                        aria-label="Toggle details"
                      >
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details & Timeline */}
                  {isExpanded && (
                    <div className="ticket-expanded-details fade-in">
                      <div className="details-grid">
                        {/* Left Sub-column: Description & Evidence */}
                        <div className="details-main-subcol">
                          <div className="expanded-section">
                            <h4 className="detail-subheading">Citizen Grievance Description</h4>
                            <p className="detail-desc-text">{item.description}</p>
                          </div>

                          {/* Official Remarks / Resolution Details */}
                          {item.officialRemarks && (
                            <div className="expanded-official-remarks">
                              <div className="eor-header">
                                <ShieldCheck size={18} className="text-green" />
                                <strong>Official Nagar Nigam Department Note</strong>
                              </div>
                              <p className="eor-text">"{item.officialRemarks}"</p>
                              <div className="eor-footer">
                                <span>Department: <strong>{item.department}</strong></span>
                                <span>Designated Officer: <strong>{item.assignedOfficer || 'Junior Engineer'}</strong></span>
                              </div>

                              {item.resolutionPhoto && (
                                <div className="resolution-photo-preview">
                                  <span className="rpp-label">Redressal Verification Photograph:</span>
                                  <img 
                                    src={item.resolutionPhoto} 
                                    alt="Resolution Evidence" 
                                    className="rpp-img" 
                                  />
                                </div>
                              )}
                            </div>
                          )}

                          {/* Quick Discussion comments count */}
                          <div className="expanded-comments-summary">
                            <MessageSquare size={15} />
                            <span>{item.comments?.length || 0} discussion message(s) recorded</span>
                            <Link to={`/#${item.id}`} className="view-in-feed-link">
                              Open in Feed to Comment <ExternalLink size={12} />
                            </Link>
                          </div>
                        </div>

                        {/* Right Sub-column: Progression Timeline */}
                        <div className="details-timeline-subcol">
                          <div className="timeline-card-header">
                            <Clock size={16} className="text-primary" />
                            <h4>Grievance Audit Progression</h4>
                          </div>
                          <Timeline timeline={item.timeline} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="empty-mc-card card">
              <div className="empty-mc-icon">
                <FileText size={38} className="text-muted" />
              </div>
              <h3>No Grievances Found</h3>
              <p>
                No complaints matched your filter criteria. You can lodge a new complaint or switch to "All Civic Complaints" to see complaints submitted across all municipal wards.
              </p>
              <div className="empty-mc-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setActiveTab('All');
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                >
                  Clear Filters
                </button>
                <Link to="/register" className="btn btn-primary">
                  <PlusCircle size={16} />
                  <span>Lodge New Complaint</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
