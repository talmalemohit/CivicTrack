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
    link.setAttribute("download", `NagarNigam_Grievance_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-portal-layout">
      {/* Admin Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand-box">
          <div className="admin-badge-icon">
            <ShieldCheck size={22} />
          </div>
          <div className="admin-brand-info">
            <span className="abi-portal">NAGAR NIGAM PORTAL</span>
            <strong className="abi-name">Central Grievance Cell</strong>
          </div>
        </div>

        {/* Officer Profile Strip */}
        <div className="officer-profile-strip">
          <img src={user.avatar} alt={user.name} className="ops-avatar" />
          <div className="ops-details">
            <strong className="ops-name">{user.name}</strong>
            <span className="ops-role">Zonal Executive Officer</span>
            <span className="ops-dept">Zone 2 Jurisdiction</span>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="sidebar-nav">
          <button
            type="button"
            className={`snav-btn ${currentTab === 'overview' ? 'active' : ''}`}
            onClick={() => setCurrentTab('overview')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard Overview</span>
          </button>

          <button
            type="button"
            className={`snav-btn ${currentTab === 'complaints' ? 'active' : ''}`}
            onClick={() => setCurrentTab('complaints')}
          >
            <ListFilter size={18} />
            <span>Complaint Records</span>
            <span className="snav-badge">{complaints.length}</span>
          </button>

          <button
            type="button"
            className={`snav-btn ${currentTab === 'escalations' ? 'active' : ''}`}
            onClick={() => setCurrentTab('escalations')}
          >
            <AlertTriangle size={18} className="text-amber" />
            <span>Escalation Matrix</span>
            {escalatedComplaints.length > 0 && (
              <span className="snav-badge alert-red">{escalatedComplaints.length}</span>
            )}
          </button>

          <button
            type="button"
            className={`snav-btn ${currentTab === 'departments' ? 'active' : ''}`}
            onClick={() => setCurrentTab('departments')}
          >
            <Building2 size={18} />
            <span>Department Workloads</span>
          </button>
        </nav>

        {/* Sidebar Footer System Status */}
        <div className="sidebar-system-footer">
          <div className="sys-status-indicator">
            <span className="sys-dot-live" />
            <span>SLA Monitoring Engine Active</span>
          </div>
          <span className="sys-version">NagarConnect v2.4 • Admin Console</span>
        </div>
      </aside>

      {/* Main Admin Content View */}
      <main className="admin-main-viewport">
        {/* Top Header Controls */}
        <header className="admin-top-header">
          <div>
            <h1 className="admin-page-title">
              {currentTab === 'overview' && 'Municipal Grievance Command Center'}
              {currentTab === 'complaints' && 'Grievance Management Registry'}
              {currentTab === 'escalations' && 'High-Priority SLA Escalations'}
              {currentTab === 'departments' && 'Engineering Department Workloads'}
            </h1>
            <span className="admin-subtext">
              Municipal Corporation of Zone 2 • Real-time Redressal Dashboard
            </span>
          </div>

          <div className="admin-header-actions">
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={handleExportCSV}
              title="Download CSV spreadsheet of grievances"
            >
              <FileSpreadsheet size={15} />
              <span>Export CSV</span>
            </button>
          </div>
        </header>

        {/* VIEW 1: DASHBOARD OVERVIEW */}
        {currentTab === 'overview' && (
          <div className="admin-view-container fade-in">
            {/* Top KPI Metrics */}
            <div className="admin-kpi-grid">
              <div className="admin-kpi-card card">
                <span className="kpi-label">TOTAL REGISTERED</span>
                <div className="kpi-value-row">
                  <span className="kpi-val">{stats.total}</span>
                  <span className="kpi-badge">100%</span>
                </div>
                <span className="kpi-sub">Across 8 municipal wards</span>
              </div>

              <div className="admin-kpi-card card border-amber">
                <span className="kpi-label">PENDING REVIEW</span>
                <div className="kpi-value-row">
                  <span className="kpi-val text-amber">{stats.pending}</span>
                  <span className="kpi-badge bg-amber">Needs Routing</span>
                </div>
                <span className="kpi-sub">Awaiting division signoff</span>
              </div>

              <div className="admin-kpi-card card border-cyan">
                <span className="kpi-label">IN PROGRESS (ACTIVE)</span>
                <div className="kpi-value-row">
                  <span className="kpi-val text-cyan">{stats.inProgress}</span>
                  <span className="kpi-badge bg-cyan">On Field</span>
                </div>
                <span className="kpi-sub">Work orders underway</span>
              </div>

              <div className="admin-kpi-card card border-green">
                <span className="kpi-label">RESOLVED & VERIFIED</span>
                <div className="kpi-value-row">
                  <span className="kpi-val text-green">{stats.resolved}</span>
                  <span className="kpi-badge bg-green">{stats.resolutionRate}% Rate</span>
                </div>
                <span className="kpi-sub">Citizen satisfaction 94%</span>
              </div>

              <div className="admin-kpi-card card border-red">
                <span className="kpi-label">SLA ESCALATED</span>
                <div className="kpi-value-row">
                  <span className="kpi-val text-red">{escalatedComplaints.length}</span>
                  <span className="kpi-badge bg-red">Critical</span>
                </div>
                <span className="kpi-sub">&gt; 48h or High Priority</span>
              </div>
            </div>

            {/* Escalation Alert Notice if any */}
            {escalatedComplaints.length > 0 && (
              <div className="escalation-alert-banner card">
                <div className="eab-left">
                  <AlertTriangle size={24} className="text-red" />
                  <div>
                    <strong>{escalatedComplaints.length} Complaints Require Urgent Zonal Officer Action</strong>
                    <p>These issues exceed the 48-hour SLA threshold or involve high-risk pipeline/pothole hazards.</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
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
                    <h3 className="card-heading">Grievances by Category</h3>
                    <span className="card-subheading">Breakdown across municipal civic divisions</span>
                  </div>
                  <BarChart3 size={18} className="text-muted" />
                </div>

                <div className="category-bars-list">
                  {categoryStats.map((item) => (
                    <div key={item.id} className="cat-bar-item">
                      <div className="cbi-header">
                        <span className="cbi-name">{item.label}</span>
                        <span className="cbi-count">{item.count} issues ({item.percentage}%)</span>
                      </div>
                      <div className="cbi-progress-track">
                        <div
                          className="cbi-progress-fill"
                          style={{
                            width: `${Math.max(item.percentage, 4)}%`,
                            backgroundColor: item.color
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Breakdown & SLA Performance Donut Representation */}
              <div className="analytics-card card">
                <div className="card-top">
                  <div>
                    <h3 className="card-heading">Resolution Status Efficiency</h3>
                    <span className="card-subheading">Citizen Charter compliance metrics</span>
                  </div>
                  <TrendingUp size={18} className="text-green" />
                </div>

                <div className="efficiency-metrics-wrap">
                  <div className="efficiency-meter-circle">
                    <span className="meter-percentage">{stats.resolutionRate}%</span>
                    <span className="meter-caption">Resolution Rate</span>
                  </div>

                  <div className="efficiency-stats-list">
                    <div className="esl-item">
                      <div className="esl-dot dot-green" />
                      <div className="esl-text">
                        <strong>Resolved & Closed</strong>
                        <span>{stats.resolved} of {stats.total} grievances</span>
                      </div>
                    </div>
                    <div className="esl-item">
                      <div className="esl-dot dot-cyan" />
                      <div className="esl-text">
                        <strong>Under Repair (In Progress)</strong>
                        <span>{stats.inProgress} active work orders</span>
                      </div>
                    </div>
                    <div className="esl-item">
                      <div className="esl-dot dot-amber" />
                      <div className="esl-text">
                        <strong>Pending Initial Review</strong>
                        <span>{stats.pending} tickets in backlog</span>
                      </div>
                    </div>
                    <div className="esl-item">
                      <div className="esl-dot dot-red" />
                      <div className="esl-text">
                        <strong>Rejected / Private Land</strong>
                        <span>{stats.rejected} rejected with remarks</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sla-benchmark-box">
                  <strong>Municipal Target Benchmark: 85% Resolution</strong>
                  <p>Current zone performance is exceeding state citizen charter targets by 9%.</p>
                </div>
              </div>
            </div>

            {/* Recent Submissions Quick Action Table preview */}
            <div className="recent-table-section card">
              <div className="section-head-row">
                <div>
                  <h3 className="card-heading">Active Complaints Queue</h3>
                  <span className="card-subheading">Click "Manage" on any row to assign officer or update status</span>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setCurrentTab('complaints')}
                >
                  View All Records ({complaints.length}) →
                </button>
              </div>

              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Token ID</th>
                      <th>Civic Issue</th>
                      <th>Ward Locality</th>
                      <th>Priority</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.slice(0, 5).map((comp) => (
                      <tr key={comp.id}>
                        <td>
                          <span className="table-token">{comp.id}</span>
                        </td>
                        <td>
                          <div className="table-title-cell">
                            <strong>{comp.title}</strong>
                            <span>{comp.author?.name} • {new Date(comp.createdAt).toLocaleDateString('en-GB')}</span>
                          </div>
                        </td>
                        <td>
                          <span className="table-loc">{comp.location}</span>
                        </td>
                        <td>
                          <span className={`urgency-badge ${comp.urgency.toLowerCase()}`}>
                            {comp.urgency}
                          </span>
                        </td>
                        <td>
                          <span className="table-dept">{comp.department}</span>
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

        {/* VIEW 2: COMPLAINT REGISTRY & TABLE VIEW */}
        {currentTab === 'complaints' && (
          <div className="admin-view-container fade-in">
            {/* Filter Toolbar */}
            <div className="table-filter-bar card">
              <div className="tfb-search">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by ID, citizen name, locality, title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="tfb-search-input"
                />
              </div>

              <div className="tfb-selects">
                <div className="tfb-select-wrap">
                  <span className="tfb-label">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="tfb-select"
                  >
                    <option value="all">All</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="tfb-select-wrap">
                  <span className="tfb-label">Category:</span>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="tfb-select"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div className="tfb-select-wrap">
                  <span className="tfb-label">Sort:</span>
                  <select
                    value={sortField}
                    onChange={(e) => setSortField(e.target.value)}
                    className="tfb-select"
                  >
                    <option value="createdAt">Date Lodged</option>
                    <option value="urgency">Urgency / Priority</option>
                    <option value="status">Status</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Full Complaint Management Table */}
            <div className="table-card card">
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Token ID</th>
                      <th>Civic Issue & Citizen</th>
                      <th>Location</th>
                      <th>Priority</th>
                      <th>Assigned Department & Officer</th>
                      <th>Status</th>
                      <th>Actions</th>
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
                          <span className={`urgency-badge ${comp.urgency.toLowerCase()}`}>
                            {comp.urgency}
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
                            Update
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
          <div className="admin-view-container fade-in">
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
              {escalatedComplaints.map((item) => (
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
                      className="btn btn-primary btn-sm"
                      onClick={() => openActionModal(item)}
                    >
                      Intervene & Resolve
                    </button>
                    <span className="sla-breach-text">SLA Breached: Overdue by 18 hours</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: DEPARTMENT WORKLOADS */}
        {currentTab === 'departments' && (
          <div className="admin-view-container fade-in">
            <div className="dept-grid">
              {DEPARTMENTS.map((dept) => {
                const deptComplaints = complaints.filter((c) => c.department === dept.name);
                const deptResolved = deptComplaints.filter((c) => c.status === 'Resolved').length;
                const deptPending = deptComplaints.filter((c) => c.status === 'Pending').length;
                const deptInProgress = deptComplaints.filter((c) => c.status === 'In Progress').length;
                const rate = deptComplaints.length > 0 ? Math.round((deptResolved / deptComplaints.length) * 100) : 100;

                return (
                  <div key={dept.id} className="dept-card card">
                    <div className="dept-card-header">
                      <Building2 size={20} className="text-primary" />
                      <div>
                        <h3>{dept.name}</h3>
                        <span className="dept-officer-title">Incharge: {dept.officer}</span>
                      </div>
                    </div>

                    <div className="dept-kpis">
                      <div className="dkpi-item">
                        <span className="dkpi-val">{deptComplaints.length}</span>
                        <span className="dkpi-lbl">Total Tasks</span>
                      </div>
                      <div className="dkpi-item">
                        <span className="dkpi-val text-amber">{deptPending}</span>
                        <span className="dkpi-lbl">Pending</span>
                      </div>
                      <div className="dkpi-item">
                        <span className="dkpi-val text-cyan">{deptInProgress}</span>
                        <span className="dkpi-lbl">In Progress</span>
                      </div>
                      <div className="dkpi-item">
                        <span className="dkpi-val text-green">{deptResolved}</span>
                        <span className="dkpi-lbl">Resolved</span>
                      </div>
                    </div>

                    <div className="dept-progress-wrap">
                      <div className="dpw-head">
                        <span>Resolution Efficiency</span>
                        <strong>{rate}%</strong>
                      </div>
                      <div className="dpw-bar">
                        <div className="dpw-fill" style={{ width: `${rate}%` }} />
                      </div>
                    </div>

                    <div className="dept-card-footer">
                      <span>Official Contact: <strong>{dept.contact}</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ACTION & STATUS UPDATE MODAL */}
      {selectedComplaint && (
        <div className="admin-modal-backdrop" onClick={closeActionModal}>
          <div className="admin-modal-content card fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-ticket-id">MANAGE TICKET #{selectedComplaint.id}</span>
                <h3 className="modal-title">{selectedComplaint.title}</h3>
              </div>
              <button 
                type="button" 
                className="modal-close-btn"
                onClick={closeActionModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAction} className="modal-form-body">
              {/* Evidence & Details Header */}
              <div className="modal-complaint-preview">
                <img 
                  src={selectedComplaint.imageUrl} 
                  alt={selectedComplaint.title} 
                  className="mcp-image"
                />
                <div className="mcp-details">
                  <p><strong>Citizen Description:</strong> {selectedComplaint.description}</p>
                  <p><MapPin size={13} className="loc-red" /> <strong>Location:</strong> {selectedComplaint.location}</p>
                  <p><User size={13} /> <strong>Reported By:</strong> {selectedComplaint.author?.name} ({selectedComplaint.author?.ward})</p>
                  <p><Calendar size={13} /> <strong>Date Lodged:</strong> {new Date(selectedComplaint.createdAt).toLocaleString('en-GB')}</p>
                </div>
              </div>

              {/* Status Selector */}
              <div className="mform-group">
                <label className="mform-label">Update Grievance Status:</label>
                <div className="status-radio-options">
                  {['Pending', 'In Progress', 'Resolved', 'Rejected'].map((st) => (
                    <label key={st} className={`status-radio-pill ${actionStatus === st ? 'active ' + st.toLowerCase().replace(' ', '-') : ''}`}>
                      <input
                        type="radio"
                        name="actionStatus"
                        value={st}
                        checked={actionStatus === st}
                        onChange={(e) => setActionStatus(e.target.value)}
                      />
                      <span>{st}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Assign Department */}
              <div className="mform-group">
                <label className="mform-label">Assign Responsible Department:</label>
                <select
                  value={actionDept}
                  onChange={(e) => setActionDept(e.target.value)}
                  className="mform-select"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.name}>
                      {dept.name} – {dept.officer}
                    </option>
                  ))}
                </select>
              </div>

              {/* Official Comments / Resolution Note */}
              <div className="mform-group">
                <label className="mform-label">
                  Official Nagar Nigam Remarks / Ground Action Taken:
                </label>
                <textarea
                  rows={3}
                  className="mform-textarea"
                  placeholder="e.g. Field inspection completed. Cold mix asphalt resurfacing dispatched under work order #8492. Bleaching powder sprayed."
                  value={actionRemarks}
                  onChange={(e) => setActionRemarks(e.target.value)}
                />
              </div>

              {/* Resolution Photo Upload / Demo Presets (Visible if marking Resolved) */}
              {actionStatus === 'Resolved' && (
                <div className="mform-group resolution-photo-group">
                  <label className="mform-label">
                    <CheckCircle2 size={15} className="text-green" />
                    Attach Resolution Photographic Proof:
                  </label>
                  
                  <div className="res-presets-row">
                    <span className="res-presets-hint">Quick Demo Resolution Photos:</span>
                    {RESOLUTION_PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`res-preset-chip ${actionResolutionPhoto === preset.url ? 'active' : ''}`}
                        onClick={() => setActionResolutionPhoto(preset.url)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {actionResolutionPhoto && (
                    <div className="res-proof-preview">
                      <img src={actionResolutionPhoto} alt="Proof" className="res-proof-img" />
                      <span className="res-proof-tag">Resolution Evidence Attached</span>
                    </div>
                  )}
                </div>
              )}

              {/* Success Notification Banner */}
              {actionSaveSuccess && (
                <div className="modal-save-toast">
                  <CheckCircle2 size={18} />
                  <span>Complaint ticket successfully updated and synced across portal!</span>
                </div>
              )}

              {/* Modal Footer */}
              <div className="modal-footer-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeActionModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-save"
                >
                  <Save size={16} />
                  <span>Save Official Updates</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
