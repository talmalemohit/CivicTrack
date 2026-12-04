import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  ListFilter, 
  AlertTriangle, 
  BarChart3, 
  Search, 
  Filter, 
  ArrowUpDown, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  XCircle, 
  Eye, 
  User, 
  MapPin, 
  Calendar, 
  Building2, 
  Upload, 
  Sparkles, 
  Save, 
  X,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, DEPARTMENTS, WARDS } from '../data/categories';
import { RESOLUTION_PRESET_IMAGES } from '../data/initialComplaints';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { 
    complaints, 
    stats, 
    updateComplaintStatus, 
    assignDepartment,
    escalatedComplaints 
  } = useComplaints();
  const { user } = useAuth();

  // Navigation views inside admin portal: 'overview' | 'complaints' | 'escalations' | 'departments'
  const [currentTab, setCurrentTab] = useState('overview');

  // Search, Filter & Sort State for Table
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

  // Action / Detail Modal State
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [actionStatus, setActionStatus] = useState('');
  const [actionDept, setActionDept] = useState('');
  const [actionRemarks, setActionRemarks] = useState('');
  const [actionResolutionPhoto, setActionResolutionPhoto] = useState('');
  const [actionSaveSuccess, setActionSaveSuccess] = useState(false);

  // Filter complaints for Table
  const filteredTableList = useMemo(() => {
    return complaints.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (departmentFilter !== 'all' && item.department !== departmentFilter) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const mId = item.id.toLowerCase().includes(q);
        const mTitle = item.title.toLowerCase().includes(q);
        const mAuthor = item.author?.name?.toLowerCase().includes(q);
        const mLoc = item.location?.toLowerCase().includes(q);
        const mDept = item.department?.toLowerCase().includes(q);
        if (!mId && !mTitle && !mAuthor && !mLoc && !mDept) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortField === 'createdAt') {
        const diff = new Date(b.createdAt) - new Date(a.createdAt);
        return sortOrder === 'asc' ? -diff : diff;
      }
      if (sortField === 'urgency') {
        const urgencyWeight = { High: 3, Medium: 2, Low: 1 };
        const diff = (urgencyWeight[b.urgency] || 1) - (urgencyWeight[a.urgency] || 1);
        return sortOrder === 'asc' ? -diff : diff;
      }
      if (sortField === 'status') {
        const diff = a.status.localeCompare(b.status);
        return sortOrder === 'asc' ? diff : -diff;
      }
      return 0;
    });
  }, [complaints, statusFilter, categoryFilter, departmentFilter, searchQuery, sortField, sortOrder]);

  // Open Manage Modal
  const openActionModal = (complaint) => {
    setSelectedComplaint(complaint);
    setActionStatus(complaint.status);
    setActionDept(complaint.department || DEPARTMENTS[0].name);
    setActionRemarks(complaint.officialRemarks || '');
    setActionResolutionPhoto(complaint.resolutionPhoto || '');
    setActionSaveSuccess(false);
  };

  // Close Manage Modal
  const closeActionModal = () => {
    setSelectedComplaint(null);
  };

  // Handle Save in Modal
  const handleSaveAction = (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    // 1. Update department if changed
    if (actionDept !== selectedComplaint.department) {
      const deptObj = DEPARTMENTS.find((d) => d.name === actionDept);
      assignDepartment(selectedComplaint.id, actionDept, deptObj?.officer || 'Assigned Division JE');
    }

    // 2. Update status and remarks
    updateComplaintStatus(
      selectedComplaint.id,
      actionStatus,
      actionRemarks,
      actionStatus === 'Resolved' ? (actionResolutionPhoto || selectedComplaint.imageUrl) : null
    );

    setActionSaveSuccess(true);
    setTimeout(() => {
      setActionSaveSuccess(false);
      closeActionModal();
    }, 1200);
  };

  // Compute category distribution for charts
  const categoryStats = useMemo(() => {
    const counts = {};
    complaints.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
      ...cat,
      count: counts[cat.id] || 0,
      percentage: Math.round(((counts[cat.id] || 0) / (complaints.length || 1)) * 100)
    }));
  }, [complaints]);

  // Quick Export Simulation
  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["ID,Title,Category,Status,Location,Date"].join(",") + "\n"
      + complaints.map(c => `"${c.id}","${c.title}","${c.categoryLabel}","${c.status}","${c.location}","${c.createdAt}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `PMC_Grievance_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-dashboard-container">
      {/* Top Header Card */}
      <div className="admin-header-card card">
        <div className="admin-header-main">
          <div className="admin-officer-info">
            <div className="admin-badge-cube">
              <ShieldCheck size={26} color="#FFFFFF" />
            </div>
            <div>
              <div className="admin-title-row">
                <h1>Pune Municipal Corporation Command Center</h1>
                <span className="officer-tag">Executive Portal</span>
              </div>
              <p className="admin-subtitle">
                Logged in as <strong>{user?.name || 'Er. Rahul Deshmukh'}</strong> • {user?.designation || 'Executive Engineer (Zone 3 - West Pune)'}
              </p>
            </div>
          </div>

          <div className="admin-header-right">
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              onClick={handleExportCSV}
              title="Download CSV spreadsheet of grievances"
            >
              <FileSpreadsheet size={15} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="admin-subtabs-nav">
          <button
            type="button"
            className={`subtab-btn ${currentTab === 'overview' ? 'active' : ''}`}
            onClick={() => setCurrentTab('overview')}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard Overview</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'complaints' ? 'active' : ''}`}
            onClick={() => setCurrentTab('complaints')}
          >
            <ListFilter size={16} />
            <span>Complaint Records ({complaints.length})</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'escalations' ? 'active' : ''}`}
            onClick={() => setCurrentTab('escalations')}
          >
            <AlertTriangle size={16} />
            <span>Escalation Matrix ({escalatedComplaints?.length || 0})</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'departments' ? 'active' : ''}`}
            onClick={() => setCurrentTab('departments')}
          >
            <Building2 size={16} />
            <span>Department Workloads</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: DASHBOARD OVERVIEW */}
      {currentTab === 'overview' && (
        <div className="admin-view-body fade-in">
          {/* Top KPI Metrics */}
          <div className="admin-kpi-grid">
            <div className="admin-kpi-card card">
              <span className="kpi-label">TOTAL REGISTERED</span>
              <div className="kpi-value-row">
                <span className="kpi-val">{stats.total}</span>
                <span className="kpi-badge">100%</span>
              </div>
              <span className="kpi-sub">Across 10 Pune wards</span>
            </div>

            <div className="admin-kpi-card card border-amber">
              <span className="kpi-label">PENDING REVIEW</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-amber">{stats.pending}</span>
                <span className="kpi-badge bg-amber">Needs Routing</span>
              </div>
              <span className="kpi-sub">Awaiting division signoff</span>
            </div>

            <div className="admin-kpi-card card border-blue">
              <span className="kpi-label">IN PROGRESS (ACTIVE)</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-blue">{stats.inProgress}</span>
                <span className="kpi-badge bg-blue">On Field</span>
              </div>
              <span className="kpi-sub">Work orders underway</span>
            </div>

            <div className="admin-kpi-card card border-green">
              <span className="kpi-label">RESOLVED & VERIFIED</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-green">{stats.resolved}</span>
                <span className="kpi-badge bg-green">{stats.resolutionRate || 92}% Rate</span>
              </div>
              <span className="kpi-sub">Citizen satisfaction 94%</span>
            </div>

            <div className="admin-kpi-card card border-red">
              <span className="kpi-label">SLA ESCALATED</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-red">{escalatedComplaints?.length || 0}</span>
                <span className="kpi-badge bg-red">Critical</span>
              </div>
              <span className="kpi-sub">&gt; 48h or High Priority</span>
            </div>
          </div>

          {/* Escalation Alert Notice if any */}
          {escalatedComplaints && escalatedComplaints.length > 0 && (
            <div className="escalation-alert-banner card">
              <div className="eab-left">
                <AlertTriangle size={24} className="text-red" />
                <div>
                  <strong>{escalatedComplaints.length} Complaints Require Urgent Municipal Officer Action</strong>
                  <p>These issues exceed the 48-hour SLA threshold or involve high-risk pipeline/pothole hazards in Pune.</p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCurrentTab('escalations')}
              >
                Review Escalated Tickets →
              </button>
            </div>
          )}

          {/* Charts & Analytics Breakdown */}
          <div className="admin-analytics-grid">
            {/* Category Breakdown Bar Chart */}
            <div className="analytics-card card">
              <div className="card-top">
                <div>
                  <h3>Complaints by Civic Category</h3>
                  <span className="card-sub">Distribution of reported grievances across Pune</span>
                </div>
                <BarChart3 size={18} color="#2563EB" />
              </div>

              <div className="category-bars-list">
                {categoryStats.map((cat) => (
                  <div key={cat.id} className="cat-bar-item">
                    <div className="cat-bar-meta">
                      <span className="cbm-name">{cat.label}</span>
                      <span className="cbm-count">{cat.count} issues ({cat.percentage}%)</span>
                    </div>
                    <div className="progress-track">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${Math.max(8, cat.percentage)}%`,
                          backgroundColor: cat.color || '#2563EB'
                        }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Status & Workloads */}
            <div className="analytics-card card">
              <div className="card-top">
                <div>
                  <h3>Department Assignment Status</h3>
                  <span className="card-sub">Field crew readiness & incharge engineers</span>
                </div>
                <Building2 size={18} color="#10B981" />
              </div>

              <div className="dept-quick-list">
                {DEPARTMENTS.slice(0, 5).map((dept) => {
                  const deptCount = complaints.filter(c => c.department === dept.name).length;
                  return (
                    <div key={dept.id} className="dept-mini-row">
                      <div className="dmr-left">
                        <strong>{dept.name}</strong>
                        <span className="dmr-officer">{dept.officer}</span>
                      </div>
                      <div className="dmr-right">
                        <span className="dmr-count">{deptCount} Active</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: COMPLAINT REGISTRY TABLE */}
      {currentTab === 'complaints' && (
        <div className="admin-view-body fade-in">
          {/* Table Filters Strip */}
          <div className="table-filters-card card">
            <div className="tfc-search">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                className="tfc-input"
                placeholder="Search by Token ID, citizen name, locality, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button type="button" className="tfc-clear" onClick={() => setSearchQuery('')}>
                  Clear
                </button>
              )}
            </div>

            <div className="tfc-dropdowns">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="tfc-select"
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="tfc-select"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.filter(c => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>

              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="tfc-select"
              >
                <option value="all">All Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>

              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value)}
                className="tfc-select"
              >
                <option value="createdAt">Sort: Date</option>
                <option value="urgency">Sort: Priority</option>
                <option value="status">Sort: Status</option>
              </select>
            </div>
          </div>

          {/* Full Management Table */}
          <div className="table-card card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Token ID</th>
                    <th>Issue & Citizen</th>
                    <th>Location</th>
                    <th>Priority</th>
                    <th>Assigned Department & Officer</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTableList.map((comp) => (
                    <tr key={comp.id}>
                      <td>
                        <span className="table-token">{comp.id}</span>
                      </td>
                      <td>
                        <div className="table-issue-meta">
                          <img src={comp.imageUrl} alt="" className="table-thumb" />
                          <div>
                            <strong>{comp.title}</strong>
                            <span className="table-citizen-sub">
                              Lodged by {comp.author?.name} on {new Date(comp.createdAt).toLocaleDateString('en-GB')}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="table-loc">{comp.location}</span>
                      </td>
                      <td>
                        <span className={`urgency-badge ${comp.urgency?.toLowerCase() || 'medium'}`}>
                          {comp.urgency || 'Medium'}
                        </span>
                      </td>
                      <td>
                        <div className="table-dept-meta">
                          <strong>{comp.department}</strong>
                          <span>{comp.assignedOfficer || 'Unassigned'}</span>
                        </div>
                      </td>
                      <td>
                        <StatusBadge status={comp.status} size="small" />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm action-manage-btn"
                          onClick={() => openActionModal(comp)}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: ESCALATION MATRIX */}
      {currentTab === 'escalations' && (
        <div className="admin-view-body fade-in">
          <div className="escalation-header-box card">
            <div className="ehb-icon">
              <AlertTriangle size={32} className="text-red" />
            </div>
            <div>
              <h2>Automated Escalation Matrix & SLA Overdues</h2>
              <p>
                Grievances flagged here have crossed statutory 48-hour citizen charter limits or represent urgent public health and pipeline hazards requiring Zonal Commissioner intervention.
              </p>
            </div>
          </div>

          <div className="escalation-cards-grid">
            {escalatedComplaints?.map((item) => (
              <div key={item.id} className="escalation-card card">
                <div className="esc-header">
                  <span className="esc-token">#{item.id}</span>
                  <span className="esc-tier-tag">ESCALATION LEVEL 2 (ZONAL)</span>
                </div>

                <h3 className="esc-title">{item.title}</h3>
                <p className="esc-desc">{item.description}</p>

                <div className="esc-details-box">
                  <div className="edb-item">
                    <span>Location:</span>
                    <strong>{item.location}</strong>
                  </div>
                  <div className="edb-item">
                    <span>Department:</span>
                    <strong>{item.department}</strong>
                  </div>
                  <div className="edb-item">
                    <span>Assigned Officer:</span>
                    <strong>{item.assignedOfficer}</strong>
                  </div>
                  <div className="edb-item">
                    <span>Current Status:</span>
                    <StatusBadge status={item.status} size="small" />
                  </div>
                </div>

                <div className="esc-actions-row">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm btn-block"
                    onClick={() => openActionModal(item)}
                  >
                    Action & Resolve Immediately
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: DEPARTMENT WORKLOADS */}
      {currentTab === 'departments' && (
        <div className="admin-view-body fade-in">
          <div className="departments-grid">
            {DEPARTMENTS.map((dept) => {
              const deptComplaints = complaints.filter(c => c.department === dept.name);
              const resolvedCount = deptComplaints.filter(c => c.status === 'Resolved').length;
              const pendingCount = deptComplaints.filter(c => c.status === 'Pending').length;

              return (
                <div key={dept.id} className="dept-workload-card card">
                  <div className="dwc-header">
                    <Building2 size={24} color="#2563EB" />
                    <div>
                      <h3>{dept.name}</h3>
                      <span className="dwc-officer">{dept.officer}</span>
                    </div>
                  </div>

                  <div className="dwc-stats-row">
                    <div className="dwc-stat">
                      <span className="lbl">Total Assigned</span>
                      <strong>{deptComplaints.length}</strong>
                    </div>
                    <div className="dwc-stat">
                      <span className="lbl">Pending</span>
                      <strong style={{ color: '#D97706' }}>{pendingCount}</strong>
                    </div>
                    <div className="dwc-stat">
                      <span className="lbl">Resolved</span>
                      <strong style={{ color: '#059669' }}>{resolvedCount}</strong>
                    </div>
                  </div>

                  <div className="dwc-contact">
                    <span>Helpline: {dept.contact}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MANAGE / ACTION MODAL */}
      {selectedComplaint && (
        <div className="modal-backdrop" onClick={closeActionModal}>
          <div className="admin-action-modal card" onClick={(e) => e.stopPropagation()}>
            <div className="aam-header">
              <div>
                <span className="aam-token">Officer Action: #{selectedComplaint.id}</span>
                <h2>{selectedComplaint.title}</h2>
              </div>
              <button type="button" className="aam-close" onClick={closeActionModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAction} className="aam-form">
              {actionSaveSuccess && (
                <div className="alert-success-box">
                  <CheckCircle2 size={18} />
                  <span>Complaint status and official remarks updated in PMC database!</span>
                </div>
              )}

              <div className="aam-form-grid">
                {/* Status Update */}
                <div className="form-group">
                  <label className="form-label">Update Grievance Status</label>
                  <select
                    className="form-select"
                    value={actionStatus}
                    onChange={(e) => setActionStatus(e.target.value)}
                  >
                    <option value="Pending">Pending Review</option>
                    <option value="In Progress">In Progress (Field Action Deployed)</option>
                    <option value="Resolved">Resolved (Work Completed)</option>
                    <option value="Rejected">Rejected (Out of Jurisdiction / Invalid)</option>
                  </select>
                </div>

                {/* Department Assignment */}
                <div className="form-group">
                  <label className="form-label">Assign Municipal Department</label>
                  <select
                    className="form-select"
                    value={actionDept}
                    onChange={(e) => setActionDept(e.target.value)}
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name} ({dept.officer.split('(')[0]})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Official Comments */}
              <div className="form-group">
                <label className="form-label">Official Department Remarks & Work Notes</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Enter official remarks for the citizen (e.g., Road repair crew dispatched with asphalt compactor; work finished and verified)..."
                  value={actionRemarks}
                  onChange={(e) => setActionRemarks(e.target.value)}
                />
              </div>

              {/* Resolution Photo Upload / Select */}
              {actionStatus === 'Resolved' && (
                <div className="form-group">
                  <label className="form-label">Resolution Verification Photograph</label>
                  <p className="photo-help-text">Mandatory proof for closing grievance under PMC citizen charter:</p>
                  
                  <div className="res-presets-row">
                    {RESOLUTION_PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`res-preset-btn ${actionResolutionPhoto === preset.url ? 'active' : ''}`}
                        onClick={() => setActionResolutionPhoto(preset.url)}
                      >
                        <img src={preset.url} alt="" />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="aam-actions-footer">
                <button type="button" className="btn btn-outline" onClick={closeActionModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  <span>Save Status & Notify Citizen</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
