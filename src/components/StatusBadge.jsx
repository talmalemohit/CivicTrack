import React from 'react';
import { Clock, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';

export default function StatusBadge({ status, size = 'normal' }) {
  const normalized = (status || 'Pending').toLowerCase().replace(' ', '-');

  let icon = <Clock size={size === 'small' ? 12 : 14} />;
  let label = status || 'Pending';

  if (normalized === 'in-progress') {
    icon = <RefreshCw size={size === 'small' ? 12 : 14} className="spin-slow" />;
    label = 'In Progress';
  } else if (normalized === 'resolved') {
    icon = <CheckCircle2 size={size === 'small' ? 12 : 14} />;
    label = 'Resolved';
  } else if (normalized === 'rejected') {
    icon = <XCircle size={size === 'small' ? 12 : 14} />;
    label = 'Rejected';
  }

  return (
    <span className={`status-badge ${normalized} ${size === 'small' ? 'status-badge-sm' : ''}`}>
      {icon}
      <span>{label}</span>
    </span>
  );
}
