
import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  LayoutDashboard,
  ListFilter,
  AlertTriangle,
  BarChart3,
  Search,
  CheckCircle2,
  Building2,
  Save,
  X,
  FileSpreadsheet,
  Bell,
  Send
} from 'lucide-react';

import StatusBadge from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../../supabase/supabase';
import { CATEGORIES, DEPARTMENTS } from '../data/categories';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const {
    complaints = [],
    stats = {},
    updateComplaintStatus,
    assignDepartment,
    escalatedComplaints = [],
    loading = false,
    complaintError = ''
  } = useComplaints();

  const { user } = useAuth();

  const [currentTab, setCurrentTab] = useState('overview');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [actionStatus, setActionStatus] = useState('');
  const [actionDept, setActionDept] = useState('');
  const [actionRemarks, setActionRemarks] = useState('');
  const [actionResolutionPhoto, setActionResolutionPhoto] = useState('');
  const [actionSaveSuccess, setActionSaveSuccess] = useState(false);
  const [actionSaving, setActionSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  // Notification form state
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState('info');
  const [notificationTarget, setNotificationTarget] = useState('all');
  const [notificationWardId, setNotificationWardId] = useState('');
  const [notificationUserId, setNotificationUserId] = useState('');
  const [notificationSaving, setNotificationSaving] = useState(false);
  const [notificationSuccess, setNotificationSuccess] = useState('');
  const [notificationError, setNotificationError] = useState('');

  // Real complaint statistics
  const total = complaints.length;

  const pending = complaints.filter(
    (item) => item.status === 'Pending'
  ).length;

  const inProgress = complaints.filter(
    (item) => item.status === 'In Progress'
  ).length;

  const resolved = complaints.filter(
    (item) => item.status === 'Resolved'
  ).length;

  const resolutionRate = total > 0
    ? Math.round((resolved / total) * 100)
    : 0;

  const escalatedCount = escalatedComplaints.length;

  // Filter and sort complaint records
  const filteredTableList = useMemo(() => {
    return complaints
      .filter((item) => {
        if (statusFilter !== 'all' && item.status !== statusFilter) {
          return false;
        }

        if (categoryFilter !== 'all' && item.category !== categoryFilter) {
          return false;
        }

        if (
          departmentFilter !== 'all' &&
          item.department !== departmentFilter
        ) {
          return false;
        }

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();

          const mId = String(item.id || '').toLowerCase().includes(q);
          const mTitle = String(item.title || '').toLowerCase().includes(q);
          const mAuthor = String(item.author?.name || '').toLowerCase().includes(q);
          const mLoc = String(item.location || '').toLowerCase().includes(q);
          const mDept = String(item.department || '').toLowerCase().includes(q);

          if (!mId && !mTitle && !mAuthor && !mLoc && !mDept) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortField === 'createdAt') {
          const dateA = new Date(a.createdAt || 0).getTime();
          const dateB = new Date(b.createdAt || 0).getTime();

          return sortOrder === 'asc'
            ? dateA - dateB
            : dateB - dateA;
        }

        if (sortField === 'urgency') {
          const urgencyWeight = {
            High: 3,
            Medium: 2,
            Low: 1
          };

          const diff =
            (urgencyWeight[b.urgency] || 1) -
            (urgencyWeight[a.urgency] || 1);

          return sortOrder === 'asc' ? -diff : diff;
        }

        if (sortField === 'status') {
          const diff = String(a.status || '').localeCompare(
            String(b.status || '')
          );

          return sortOrder === 'asc' ? diff : -diff;
        }

        return 0;
      });
  }, [
    complaints,
    statusFilter,
    categoryFilter,
    departmentFilter,
    searchQuery,
    sortField,
    sortOrder
  ]);

  // Open complaint management modal
  const openActionModal = (complaint) => {
    setSelectedComplaint(complaint);
    setActionStatus(complaint.status || 'Pending');
    setActionDept(complaint.department || DEPARTMENTS[0]?.name || '');
    setActionRemarks(complaint.officialRemarks || '');
    setActionResolutionPhoto(complaint.resolutionPhoto || '');
    setActionSaveSuccess(false);
    setActionError('');
  };

  const closeActionModal = () => {
    if (actionSaving) return;

    setSelectedComplaint(null);
    setActionError('');
    setActionSaveSuccess(false);
  };

  // Save complaint status
  const handleSaveAction = async (e) => {
    e.preventDefault();

    if (!selectedComplaint || actionSaving) return;

    setActionSaving(true);
    setActionError('');
    setActionSaveSuccess(false);

    try {
      if (actionDept !== selectedComplaint.department) {
        const deptObj = DEPARTMENTS.find(
          (dept) => dept.name === actionDept
        );

        await assignDepartment(
          selectedComplaint.id,
          actionDept,
          deptObj?.officer || 'Unassigned'
        );
      }

      // Database trigger automatically creates citizen notification.
      await updateComplaintStatus(
        selectedComplaint.id,
        actionStatus,
        actionRemarks,
        actionStatus === 'Resolved'
          ? actionResolutionPhoto || null
          : null
      );

      setActionSaveSuccess(true);

      setTimeout(() => {
        setSelectedComplaint(null);
        setActionSaveSuccess(false);
      }, 1200);
    } catch (error) {
      console.error('Complaint update failed:', error);
      setActionError(
        error?.message || 'Unable to update complaint. Please try again.'
      );
    } finally {
      setActionSaving(false);
    }
  };

  // Create notification in Supabase
  const handleCreateNotification = async (e) => {
    e.preventDefault();

    if (notificationSaving) return;

    setNotificationError('');
    setNotificationSuccess('');

    if (!user?.id) {
      setNotificationError('Admin session not found. Please login again.');
      return;
    }

    if (!notificationTitle.trim() || !notificationMessage.trim()) {
      setNotificationError('Please enter notification title and message.');
      return;
    }

    if (
      notificationTarget === 'ward' &&
      !notificationWardId.trim()
    ) {
      setNotificationError('Please enter the target Ward ID.');
      return;
    }

    if (
      notificationTarget === 'citizen' &&
      !notificationUserId.trim()
    ) {
      setNotificationError('Please enter the citizen Profile UUID.');
      return;
    }

    const notificationData = {
      title: notificationTitle.trim(),
      message: notificationMessage.trim(),
      type: notificationType,
      target_type: notificationTarget,
      target_ward_id:
        notificationTarget === 'ward'
          ? notificationWardId.trim()
          : null,
      target_user_id:
        notificationTarget === 'citizen'
          ? notificationUserId.trim()
          : null,
      created_by: user.id
    };

    setNotificationSaving(true);

    try {
      const { error } = await supabase
        .from('notifications')
        .insert([notificationData]);

      if (error) {
        throw error;
      }

      setNotificationSuccess(
        'Notification published successfully!'
      );

      setNotificationTitle('');
      setNotificationMessage('');
      setNotificationType('info');
      setNotificationTarget('all');
      setNotificationWardId('');
      setNotificationUserId('');
    } catch (error) {
      console.error('Notification creation failed:', error);

      setNotificationError(
        error?.message || 'Unable to publish notification.'
      );
    } finally {
      setNotificationSaving(false);
    }
  };

  // Category distribution using actual complaints
  const categoryStats = useMemo(() => {
    const counts = {};

    complaints.forEach((complaint) => {
      counts[complaint.category] =
        (counts[complaint.category] || 0) + 1;
    });

    return CATEGORIES
      .filter((category) => category.id !== 'all')
      .map((category) => {
        const count = counts[category.id] || 0;

        return {
          ...category,
          count,
          percentage: total > 0
            ? Math.round((count / total) * 100)
            : 0
        };
      });
  }, [complaints, total]);

  // Export actual complaint records
  const handleExportCSV = () => {
    if (complaints.length === 0) {
      alert('No complaint records available to export.');
      return;
    }

    const escapeCSV = (value) => {
      return `"${String(value ?? '').replace(/"/g, '""')}"`;
    };

    const headers = [
      'ID',
      'Title',
      'Category',
      'Status',
      'Location',
      'Date'
    ];

    const rows = complaints.map((complaint) => [
      complaint.id,
      complaint.title,
      complaint.categoryLabel,
      complaint.status,
      complaint.location,
      complaint.createdAt
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map((row) => row.map(escapeCSV).join(','))
    ].join('\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `CiviTrack_Complaints_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-dashboard-container">

      {/* HEADER */}
      <div className="admin-header-card card">
        <div className="admin-header-main">

          <div className="admin-officer-info">
            <div className="admin-badge-cube">
              <ShieldCheck size={26} color="#FFFFFF" />
            </div>

            <div>
              <div className="admin-title-row">
                <h1>CiviTrack Admin Dashboard</h1>
                <span className="officer-tag">Admin Portal</span>
              </div>

              <p className="admin-subtitle">
                Logged in as{' '}
                <strong>
                  {user?.name || user?.email || 'Admin'}
                </strong>
                {' '}• Administrator
              </p>
            </div>
          </div>

          <div className="admin-header-right">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleExportCSV}
              title="Export complaint records"
            >
              <FileSpreadsheet size={15} />
              <span>Export CSV</span>
            </button>
          </div>

        </div>

        {/* NAVIGATION */}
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
            <span>Complaint Records ({total})</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'escalations' ? 'active' : ''}`}
            onClick={() => setCurrentTab('escalations')}
          >
            <AlertTriangle size={16} />
            <span>Escalation Matrix ({escalatedCount})</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'departments' ? 'active' : ''}`}
            onClick={() => setCurrentTab('departments')}
          >
            <Building2 size={16} />
            <span>Department Workloads</span>
          </button>

          <button
            type="button"
            className={`subtab-btn ${currentTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setCurrentTab('notifications')}
          >
            <Bell size={16} />
            <span>Notifications</span>
          </button>

        </div>
      </div>

      {/* LOADING / ERROR */}
      {loading && (
        <div className="card" style={{ padding: 20 }}>
          Loading complaint records...
        </div>
      )}

      {complaintError && (
        <div className="card" style={{ padding: 20, color: '#DC2626' }}>
          Unable to load complaints: {complaintError}
        </div>
      )}

      {/* OVERVIEW */}
      {currentTab === 'overview' && (
        <div className="admin-view-body fade-in">

          <div className="admin-kpi-grid">

            <div className="admin-kpi-card card">
              <span className="kpi-label">TOTAL REGISTERED</span>
              <div className="kpi-value-row">
                <span className="kpi-val">{total}</span>
              </div>
              <span className="kpi-sub">Total complaints registered</span>
            </div>

            <div className="admin-kpi-card card border-amber">
              <span className="kpi-label">PENDING REVIEW</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-amber">{pending}</span>
                <span className="kpi-badge bg-amber">
                  {pending > 0 ? 'Awaiting Action' : 'No Pending'}
                </span>
              </div>
              <span className="kpi-sub">Complaints awaiting action</span>
            </div>

            <div className="admin-kpi-card card border-blue">
              <span className="kpi-label">IN PROGRESS</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-blue">{inProgress}</span>
                <span className="kpi-badge bg-blue">
                  {inProgress > 0 ? 'In Progress' : 'No Active Work'}
                </span>
              </div>
              <span className="kpi-sub">Currently being addressed</span>
            </div>

            <div className="admin-kpi-card card border-green">
              <span className="kpi-label">RESOLVED</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-green">{resolved}</span>
                <span className="kpi-badge bg-green">
                  {resolutionRate}% Rate
                </span>
              </div>
              <span className="kpi-sub">Actual complaint resolution rate</span>
            </div>

            <div className="admin-kpi-card card border-red">
              <span className="kpi-label">ESCALATED</span>
              <div className="kpi-value-row">
                <span className="kpi-val text-red">{escalatedCount}</span>
                <span className="kpi-badge bg-red">
                  {escalatedCount > 0 ? 'Requires Review' : 'None'}
                </span>
              </div>
              <span className="kpi-sub">Complaints marked for escalation</span>
            </div>

          </div>

          {escalatedCount > 0 && (
            <div className="escalation-alert-banner card">
              <div className="eab-left">
                <AlertTriangle size={24} className="text-red" />
                <div>
                  <strong>
                    {escalatedCount} complaints require attention
                  </strong>
                  <p>
                    Review the escalated complaint records and take appropriate action.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCurrentTab('escalations')}
              >
                Review Escalations →
              </button>
            </div>
          )}

          <div className="admin-analytics-grid">

            <div className="analytics-card card">
              <div className="card-top">
                <div>
                  <h3>Complaints by Civic Category</h3>
                  <span className="card-sub">
                    Distribution of registered complaints
                  </span>
                </div>
                <BarChart3 size={18} color="#2563EB" />
              </div>

              <div className="category-bars-list">
                {categoryStats.map((cat) => (
                  <div key={cat.id} className="cat-bar-item">
                    <div className="cat-bar-meta">
                      <span className="cbm-name">{cat.label}</span>
                      <span className="cbm-count">
                        {cat.count} issues ({cat.percentage}%)
                      </span>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${cat.percentage}%`,
                          backgroundColor: cat.color || '#2563EB'
                        }}
                      />
                    </div>
                  </div>
                ))}

                {categoryStats.length === 0 && (
                  <p>No category data available.</p>
                )}
              </div>
            </div>

            <div className="analytics-card card">
              <div className="card-top">
                <div>
                  <h3>Department Assignment Status</h3>
                  <span className="card-sub">
                    Complaint distribution by department
                  </span>
                </div>
                <Building2 size={18} color="#10B981" />
              </div>

              <div className="dept-quick-list">
                {DEPARTMENTS.slice(0, 5).map((dept) => {
                  const deptCount = complaints.filter(
                    (complaint) => complaint.department === dept.name
                  ).length;

                  return (
                    <div key={dept.id} className="dept-mini-row">
                      <div className="dmr-left">
                        <strong>{dept.name}</strong>
                        <span className="dmr-officer">{dept.officer}</span>
                      </div>
                      <div className="dmr-right">
                        <span className="dmr-count">
                          {deptCount} Complaints
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* COMPLAINT RECORDS */}
      {currentTab === 'complaints' && (
        <div className="admin-view-body fade-in">

          <div className="table-filters-card card">
            <div className="tfc-search">
              <Search size={18} className="search-icon" />

              <input
                type="text"
                className="tfc-input"
                placeholder="Search by ID, citizen name, locality, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              {searchQuery && (
                <button
                  type="button"
                  className="tfc-clear"
                  onClick={() => setSearchQuery('')}
                >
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
                <option value="Escalated">Escalated</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="tfc-select"
              >
                <option value="all">All Categories</option>
                {CATEGORIES
                  .filter((category) => category.id !== 'all')
                  .map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
              </select>

              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="tfc-select"
              >
                <option value="all">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.name}>
                    {dept.name}
                  </option>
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
                  {filteredTableList.map((complaint) => (
                    <tr key={complaint.id}>
                      <td>
                        <span className="table-token">{complaint.id}</span>
                      </td>

                      <td>
                        <div className="table-issue-meta">
                          {complaint.imageUrl ? (
                            <img
                              src={complaint.imageUrl}
                              alt=""
                              className="table-thumb"
                            />
                          ) : (
                            <div className="table-thumb" />
                          )}

                          <div>
                            <strong>{complaint.title}</strong>
                            <span className="table-citizen-sub">
                              Lodged by {complaint.author?.name || 'Citizen'}
                              {' '}on{' '}
                              {complaint.createdAt
                                ? new Date(complaint.createdAt).toLocaleDateString('en-GB')
                                : 'Date unavailable'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="table-loc">
                          {complaint.location || 'Not provided'}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`urgency-badge ${
                            complaint.urgency?.toLowerCase() || 'medium'
                          }`}
                        >
                          {complaint.urgency || 'Medium'}
                        </span>
                      </td>

                      <td>
                        <div className="table-dept-meta">
                          <strong>
                            {complaint.department || 'Not assigned'}
                          </strong>
                          <span>
                            {complaint.assignedOfficer || 'Unassigned'}
                          </span>
                        </div>
                      </td>

                      <td>
                        <StatusBadge status={complaint.status} size="small" />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm action-manage-btn"
                          onClick={() => openActionModal(complaint)}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!loading && filteredTableList.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: 30 }}>
                        No complaint records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ESCALATIONS */}
      {currentTab === 'escalations' && (
        <div className="admin-view-body fade-in">

          <div className="escalation-header-box card">
            <div className="ehb-icon">
              <AlertTriangle size={32} className="text-red" />
            </div>
            <div>
              <h2>Escalated Complaints</h2>
              <p>
                Complaints marked as escalated and requiring administrative review.
              </p>
            </div>
          </div>

          <div className="escalation-cards-grid">
            {escalatedComplaints.map((item) => (
              <div key={item.id} className="escalation-card card">
                <div className="esc-header">
                  <span className="esc-token">#{item.id}</span>
                  <span className="esc-tier-tag">ESCALATED</span>
                </div>

                <h3 className="esc-title">{item.title}</h3>
                <p className="esc-desc">{item.description}</p>

                <div className="esc-details-box">
                  <div className="edb-item">
                    <span>Location:</span>
                    <strong>{item.location || 'Not provided'}</strong>
                  </div>

                  <div className="edb-item">
                    <span>Department:</span>
                    <strong>{item.department || 'Not assigned'}</strong>
                  </div>

                  <div className="edb-item">
                    <span>Assigned Officer:</span>
                    <strong>{item.assignedOfficer || 'Unassigned'}</strong>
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
                    Manage Complaint
                  </button>
                </div>
              </div>
            ))}

            {escalatedComplaints.length === 0 && (
              <div className="card" style={{ padding: 24 }}>
                No escalated complaints available.
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEPARTMENT WORKLOADS */}
      {currentTab === 'departments' && (
        <div className="admin-view-body fade-in">
          <div className="departments-grid">
            {DEPARTMENTS.map((dept) => {
              const deptComplaints = complaints.filter(
                (complaint) => complaint.department === dept.name
              );

              const resolvedCount = deptComplaints.filter(
                (complaint) => complaint.status === 'Resolved'
              ).length;

              const pendingCount = deptComplaints.filter(
                (complaint) => complaint.status === 'Pending'
              ).length;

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
                      <strong style={{ color: '#D97706' }}>
                        {pendingCount}
                      </strong>
                    </div>

                    <div className="dwc-stat">
                      <span className="lbl">Resolved</span>
                      <strong style={{ color: '#059669' }}>
                        {resolvedCount}
                      </strong>
                    </div>
                  </div>

                  <div className="dwc-contact">
                    <span>
                      {dept.contact
                        ? `Contact: ${dept.contact}`
                        : 'Contact information not available'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ADMIN NOTIFICATION MANAGEMENT */}
      {currentTab === 'notifications' && (
        <div className="admin-view-body fade-in">

          <div className="card" style={{ padding: 24, marginBottom: 20 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 8
            }}>
              <Bell size={24} color="#2563EB" />
              <h2 style={{ margin: 0 }}>Civic Notifications</h2>
            </div>

            <p style={{ color: 'var(--text-secondary, #64748b)', marginTop: 8 }}>
              Publish municipal announcements, public alerts and civic updates
              for citizens.
            </p>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginTop: 0, marginBottom: 20 }}>
              Create New Notification
            </h3>

            {notificationSuccess && (
              <div
                style={{
                  padding: 14,
                  marginBottom: 18,
                  borderRadius: 8,
                  background: '#DCFCE7',
                  color: '#166534'
                }}
              >
                <CheckCircle2 size={17} style={{ verticalAlign: 'middle' }} />
                {' '}{notificationSuccess}
              </div>
            )}

            {notificationError && (
              <div
                style={{
                  padding: 14,
                  marginBottom: 18,
                  borderRadius: 8,
                  background: '#FEE2E2',
                  color: '#991B1B'
                }}
              >
                {notificationError}
              </div>
            )}

            <form onSubmit={handleCreateNotification}>

              <div className="form-group" style={{ marginBottom: 18 }}>
                <label className="form-label">
                  Notification Title
                </label>

                <input
                      type="text"
                       className="form-input notification-title-input"
                             placeholder="e.g. Water Supply Interruption"
                             value={notificationTitle}
                               onChange={(e) => setNotificationTitle(e.target.value)}
                             maxLength={150}
                             required
                     />
              </div>

              <div className="form-group" style={{ marginBottom: 18 }}>
                <label className="form-label">
                  Notification Message
                </label>

                <textarea
                  className="form-textarea"
                  rows={4}
                  placeholder="Write the complete announcement or update..."
                  value={notificationMessage}
                  onChange={(e) => setNotificationMessage(e.target.value)}
                  maxLength={2000}
                  required
                />
              </div>

              <div
                className="aam-form-grid"
                style={{ marginBottom: 18 }}
              >
                <div className="form-group">
                  <label className="form-label">
                    Notification Type
                  </label>

                  <select
                    className="form-select"
                    value={notificationType}
                    onChange={(e) => setNotificationType(e.target.value)}
                  >
                    <option value="info">General Information</option>
                    <option value="alert">Important Alert</option>
                    <option value="survey">Citizen Survey</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Send Notification To
                  </label>

                  <select
                    className="form-select"
                    value={notificationTarget}
                    onChange={(e) => {
                      setNotificationTarget(e.target.value);
                      setNotificationError('');
                    }}
                  >
                    <option value="all">All Citizens</option>
                    <option value="ward">Specific Ward</option>
                    <option value="citizen">Individual Citizen</option>
                  </select>
                </div>
              </div>

              {notificationTarget === 'ward' && (
                <div className="form-group" style={{ marginBottom: 18 }}>
                  <label className="form-label">
                    Target Ward ID
                  </label>

                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter exact Ward ID from citizen profiles"
                    value={notificationWardId}
                    onChange={(e) => setNotificationWardId(e.target.value)}
                    required
                  />

                  <small style={{ color: '#64748b' }}>
                    Only citizens whose profile ward_id matches this value
                    will receive this notification.
                  </small>
                </div>
              )}

              {notificationTarget === 'citizen' && (
                <div className="form-group" style={{ marginBottom: 18 }}>
                  <label className="form-label">
                    Citizen Profile UUID
                  </label>

                  <input
                    type="text"
                    className="form-input"
                    placeholder="Paste citizen's Supabase profile UUID"
                    value={notificationUserId}
                    onChange={(e) => setNotificationUserId(e.target.value)}
                    required
                  />

                  <small style={{ color: '#64748b' }}>
                    Enter the citizen's exact profiles.id value. This is not
                    their phone number or email address.
                  </small>
                </div>
              )}

              <div
                style={{
                  padding: 14,
                  background: 'var(--bg-secondary, #F8FAFC)',
                  borderRadius: 8,
                  marginBottom: 20,
                  fontSize: 13,
                  color: 'var(--text-secondary, #64748b)'
                }}
              >
                <strong>Delivery target:</strong>{' '}
                {notificationTarget === 'all' && 'All authenticated citizens'}
                {notificationTarget === 'ward' && (
                  `Citizens belonging to Ward ${notificationWardId || '(not selected)'}`
                )}
                {notificationTarget === 'citizen' && 'One selected citizen'}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={notificationSaving}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <Send size={16} />
                {notificationSaving
                  ? 'Publishing...'
                  : 'Publish Notification'}
              </button>

            </form>
          </div>

          <div className="card" style={{ padding: 20, marginTop: 20 }}>
            <h3 style={{ marginTop: 0 }}>Automatic Complaint Notifications</h3>
            <p style={{ color: 'var(--text-secondary, #64748b)', marginBottom: 0 }}>
              When an admin changes a complaint's status, CiviTrack
              automatically creates a notification for the citizen who
              submitted that complaint. You do not need to send that
              notification manually.
            </p>
          </div>

        </div>
      )}

      {/* COMPLAINT MANAGEMENT MODAL */}
      {selectedComplaint && (
        <div className="modal-backdrop" onClick={closeActionModal}>

          <div
            className="admin-action-modal card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aam-header">
              <div>
                <span className="aam-token">
                  Complaint: #{selectedComplaint.id}
                </span>
                <h2>{selectedComplaint.title}</h2>
              </div>

              <button
                type="button"
                className="aam-close"
                onClick={closeActionModal}
                disabled={actionSaving}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAction} className="aam-form">

              {actionSaveSuccess && (
                <div className="alert-success-box">
                  <CheckCircle2 size={18} />
                  <span>Complaint status updated successfully.</span>
                </div>
              )}

              {actionError && (
                <div
                  className="alert-error-box"
                  style={{ color: '#DC2626', marginBottom: 12 }}
                >
                  {actionError}
                </div>
              )}

              <div className="aam-form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Update Complaint Status
                  </label>

                  <select
                    className="form-select"
                    value={actionStatus}
                    onChange={(e) => setActionStatus(e.target.value)}
                    disabled={actionSaving}
                  >
                    <option value="Pending">Pending Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Escalated">Escalated</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Assign Department
                  </label>

                  <select
                    className="form-select"
                    value={actionDept}
                    onChange={(e) => setActionDept(e.target.value)}
                    disabled={actionSaving}
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Official Remarks
                </label>

                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Enter remarks..."
                  value={actionRemarks}
                  onChange={(e) => setActionRemarks(e.target.value)}
                  disabled={actionSaving}
                />

                <small>
                  Remarks are not yet stored permanently in the database.
                </small>
              </div>

              <div className="aam-actions-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={closeActionModal}
                  disabled={actionSaving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={actionSaving}
                >
                  <Save size={16} />
                  <span>
                    {actionSaving ? 'Saving...' : 'Save Status'}
                  </span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
