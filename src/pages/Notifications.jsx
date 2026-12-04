import React, { useState } from 'react';
import { 
  Bell, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Info, 
  ShieldCheck, 
  CheckCheck,
  Building2,
  Trash2
} from 'lucide-react';
import './Notifications.css';

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    type: 'resolution',
    title: 'Grievance PMC-2026-0839 Resolved & Verified',
    message: 'Solid Waste Management Division emptied the community container near Hadapsar Market. Disinfection powder applied.',
    time: '25 minutes ago',
    unread: true
  },
  {
    id: 2,
    type: 'alert',
    title: 'Pre-Monsoon Culvert Desilting Drive in Baner',
    message: 'PMC Zone 3 drainage crews are operating high-pressure suction vehicles on Baner-Pashan Link Road tonight between 10 PM and 4 AM.',
    time: '2 hours ago',
    unread: true
  },
  {
    id: 3,
    type: 'info',
    title: 'Karve Road Water Pipeline Repaired',
    message: 'Emergency collar replacement on the 300mm drinking water feeder completed by PMC Water Works wing. Normal pressure restored in Kothrud.',
    time: '1 day ago',
    unread: false
  },
  {
    id: 4,
    type: 'survey',
    title: 'Swachh Pune 2026 Citizen Feedback Active',
    message: 'Rate your municipal ward sanitation cleanliness and garbage collection frequency to help Pune maintain top national cleanliness rankings.',
    time: '2 days ago',
    unread: false
  }
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'resolution': return <CheckCircle2 size={20} color="#059669" />;
      case 'alert': return <AlertTriangle size={20} color="#D97706" />;
      case 'survey': return <ShieldCheck size={20} color="#2563EB" />;
      default: return <Info size={20} color="#0284C7" />;
    }
  };

  return (
    <div className="notifications-page">
      <div className="notif-page-header">
        <div>
          <div className="notif-tag">
            <Building2 size={15} />
            <span>Pune Municipal Corporation Notifications</span>
          </div>
          <h1>Civic Alerts & Grievance Updates</h1>
          <p>Real-time notifications regarding your registered issues and ward municipal advisories.</p>
        </div>

        <div className="notif-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={markAllRead}>
            <CheckCheck size={16} />
            <span>Mark All as Read</span>
          </button>
          <button type="button" className="btn btn-light btn-sm" onClick={clearAll}>
            <Trash2 size={16} />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="notifications-card card">
        {notifications.length > 0 ? (
          <div className="notifications-list">
            {notifications.map((item) => (
              <div key={item.id} className={`notif-item ${item.unread ? 'unread' : ''}`}>
                <div className="notif-icon-box">
                  {getIcon(item.type)}
                </div>

                <div className="notif-content">
                  <div className="notif-title-row">
                    <h3>{item.title}</h3>
                    <span className="notif-time">{item.time}</span>
                  </div>
                  <p className="notif-desc">{item.message}</p>
                </div>

                {item.unread && <span className="notif-dot" />}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-notif-box">
            <Bell size={40} color="#94A3B8" />
            <h3>No notifications at this time</h3>
            <p>You are all caught up with your civic alerts and complaint updates.</p>
          </div>
        )}
      </div>
    </div>
  );
}
