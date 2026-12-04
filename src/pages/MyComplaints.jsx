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
  X,
  MessageSquare,
  Building2,
  ExternalLink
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
  const [selectedModalComplaint, setSelectedModalComplaint] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('me'); // 'me' | 'all'

  // Filter complaints
  const filteredList = useMemo(() => {
    return complaints.filter((item) => {
      // Scope filter: my grievances vs all
      if (scopeFilter === 'me') {
        const isMine = 
          item.author?.name === user?.name || 
          item.author?.name === 'Aditya Patil' ||
          item.author?.email === user?.email;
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
  }, [complaints, scopeFilter, activeTab, selectedCategory, searchQuery, user?.name, user?.email]);

  // Counts for tabs
  const tabCounts = useMemo(() => {
    const base = complaints.filter((c) => {
      if (scopeFilter === 'me') {
        return (
          c.author?.name === user?.name || 
          c.author?.name === 'Aditya Patil' ||
          c.author?.email === user?.email
        );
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
  }, [complaints, scopeFilter, user?.name, user?.email]);

  return (
    <div className="my-complaints-page">
      {/* Page Header */}
      <div className="complaints-header-row">
        <div>
          <div className="header-tag">
            <Building2 size={15} />
            <span>Pune Municipal Corporation Grievance Tracker</span>
          </div>
          <h1 className="page-title">My Registered Complaints</h1>
          <p className="page-sub">
            Track real-time status updates, field engineer actions, and official verification proofs.
          </p>
        </div>

        <Link to="/register" className="btn btn-primary">
          <PlusCircle size={18} />
          <span>Report New Grievance</span>
        </Link>
      </div>

      {/* Scope Selector: My Complaints vs All Wards */}
      <div className="scope-pills-bar">
        <button
          type="button"
          className={`scope-pill ${scopeFilter === 'me' ? 'active' : ''}`}
          onClick={() => setScopeFilter('me')}
        >
          <span>My Submissions ({tabCounts.all})</span>
        </button>

        <button
          type="button"
          className={`scope-pill ${scopeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setScopeFilter('all')}
        >
          <span>All Public Complaints ({complaints.length})</span>
        </button>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="complaints-filters-card card">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by Complaint ID (e.g. PMC-2026-0842), title, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => setSearchQuery('')}
            >
              Clear
            </button>
          )}
        </div>

        <div className="category-select-wrap">
          <Filter size={16} className="filter-icon" />
          <select
            className="form-select category-dropdown"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Status Tabs Bar */}
      <div className="status-tabs-row">
        {[
          { id: 'All', label: 'All Grievances', count: tabCounts.all },
          { id: 'Pending', label: 'Pending Review', count: tabCounts.pending },
          { id: 'In Progress', label: 'In Progress', count: tabCounts.inProgress },
          { id: 'Resolved', label: 'Resolved', count: tabCounts.resolved },
          { id: 'Rejected', label: 'Rejected', count: tabCounts.rejected }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`status-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
            <span className="tab-count-badge">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Complaints List / Table */}
      {filteredList.length > 0 ? (
        <div className="complaints-table-container card">
          <div className="complaints-table-header">
            <span className="col-id">Complaint ID</span>
            <span className="col-title">Issue Title & Description</span>
            <span className="col-cat">Category</span>
            <span className="col-loc">Location</span>
            <span className="col-date">Submitted</span>
            <span className="col-status">Status</span>
            <span className="col-action">Action</span>
          </div>

          <div className="complaints-table-body">
            {filteredList.map((item) => (
              <div key={item.id} className="complaint-table-row">
                <div className="col-id">
                  <span className="id-badge">{item.id}</span>
                </div>

                <div className="col-title">
                  <div className="row-title-text">{item.title}</div>
                  <div className="row-desc-preview">{item.description}</div>
                </div>

                <div className="col-cat">
                  <span className="category-tag">{item.categoryLabel}</span>
                </div>

                <div className="col-loc">
                  <span className="loc-text">
                    <MapPin size={13} /> {item.location}
                  </span>
                </div>

                <div className="col-date">
                  <span className="date-text">
                    <Calendar size={13} /> {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>

                <div className="col-status">
                  <StatusBadge status={item.status} />
                </div>

                <div className="col-action">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm view-details-btn"
                    onClick={() => setSelectedModalComplaint(item)}
                  >
                    <Eye size={14} />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state-card card">
          <AlertCircle size={44} color="#94A3B8" />
          <h3>No complaints match your criteria</h3>
          <p>You have no grievances under the selected status or category filters.</p>
          <div className="empty-actions">
            <Link to="/register" className="btn btn-primary">
              <PlusCircle size={16} />
              <span>Report an Issue</span>
            </Link>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setActiveTab('All');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Details Modal / Drawer */}
      {selectedModalComplaint && (
        <div className="modal-backdrop" onClick={() => setSelectedModalComplaint(null)}>
          <div className="complaint-details-modal card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-bar">
              <div className="modal-title-group">
                <span className="modal-token-id">{selectedModalComplaint.id}</span>
                <StatusBadge status={selectedModalComplaint.status} />
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedModalComplaint(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-scroll-content">
              {/* Title & Category */}
              <h2 className="modal-issue-title">{selectedModalComplaint.title}</h2>
              <div className="modal-tags-row">
                <span className="modal-badge-cat">{selectedModalComplaint.categoryLabel}</span>
                <span className="modal-badge-dept">{selectedModalComplaint.department}</span>
                <span className="modal-badge-loc">
                  <MapPin size={13} /> {selectedModalComplaint.location}
                </span>
              </div>

              {/* Description */}
              <div className="modal-section-block">
                <h4>Description of Grievance</h4>
                <p className="modal-desc-body">{selectedModalComplaint.description}</p>
              </div>

              {/* Photos: Evidence & Resolution */}
              <div className="modal-photos-grid">
                <div className="modal-photo-item">
                  <span className="photo-lbl">Original Citizen Photograph:</span>
                  <img src={selectedModalComplaint.imageUrl} alt="Grievance evidence" className="modal-img" />
                </div>

                {selectedModalComplaint.resolutionPhoto && (
                  <div className="modal-photo-item">
                    <span className="photo-lbl resolved-lbl">
                      <CheckCircle2 size={14} color="#059669" /> Post-Repair Resolution Photograph:
                    </span>
                    <img src={selectedModalComplaint.resolutionPhoto} alt="Resolution evidence" className="modal-img" />
                  </div>
                )}
              </div>

              {/* Official Remarks */}
              {selectedModalComplaint.officialRemarks && (
                <div className="modal-official-remarks-box">
                  <div className="or-header">
                    <ShieldCheck size={16} color="#059669" />
                    <strong>Pune Municipal Corporation Official Remarks:</strong>
                  </div>
                  <p className="or-text">"{selectedModalComplaint.officialRemarks}"</p>
                  <span className="or-officer">
                    Assigned Officer: <strong>{selectedModalComplaint.assignedOfficer}</strong>
                  </span>
                </div>
              )}

              {/* Step-by-Step Progress Timeline */}
              <div className="modal-section-block">
                <h4>Resolution Lifecycle Timeline</h4>
                <Timeline steps={selectedModalComplaint.timeline} />
              </div>
            </div>

            <div className="modal-footer-bar">
              <span className="sla-info-text">
                <Clock size={14} /> Maharashtra Public Services Act 48hr SLA Compliance
              </span>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedModalComplaint(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
