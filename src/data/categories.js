export const CATEGORIES = [
  { id: 'all', label: 'All Categories', icon: 'LayoutGrid', color: '#1E3A8A' },
  { id: 'roads', label: 'Roads & Potholes', icon: 'Car', color: '#EA580C', department: 'Roads & Infrastructure' },
  { id: 'garbage', label: 'Garbage & Sanitation', icon: 'Trash2', color: '#16A34A', department: 'Solid Waste Management' },
  { id: 'drainage', label: 'Drainage & Sewage', icon: 'Droplets', color: '#0284C7', department: 'Water Supply & Sewerage' },
  { id: 'streetlights', label: 'Street Lighting', icon: 'Lightbulb', color: '#D97706', department: 'Electrical & Lighting' },
  { id: 'water', label: 'Water Supply', icon: 'Activity', color: '#0891B2', department: 'Water Works Division' },
  { id: 'encroachment', label: 'Illegal Encroachment', icon: 'AlertTriangle', color: '#DC2626', department: 'Town Planning & Anti-Encroachment' },
  { id: 'parks', label: 'Parks & Trees', icon: 'Trees', color: '#059669', department: 'Horticulture Department' },
  { id: 'other', label: 'Other Civic Issues', icon: 'HelpCircle', color: '#64748B', department: 'General Municipal Administration' }
];

export const WARDS = [
  { id: 'all', name: 'All Wards & Localities' },
  { id: 'ward-03', name: 'Ward 03 – Shivaji Nagar', zone: 'Zone 1 (North)' },
  { id: 'ward-07', name: 'Ward 07 – Model Town', zone: 'Zone 2 (Central)' },
  { id: 'ward-12', name: 'Ward 12 – Civil Lines', zone: 'Zone 2 (Central)' },
  { id: 'ward-15', name: 'Ward 15 – Shastri Nagar', zone: 'Zone 3 (East)' },
  { id: 'ward-18', name: 'Ward 18 – Indira Nagar', zone: 'Zone 3 (East)' },
  { id: 'ward-22', name: 'Ward 22 – Rajendra Nagar', zone: 'Zone 4 (South)' },
  { id: 'ward-24', name: 'Ward 24 – Gandhi Chowk Market', zone: 'Zone 1 (North)' },
  { id: 'ward-31', name: 'Ward 31 – Vijay Nagar Extension', zone: 'Zone 4 (South)' }
];

export const DEPARTMENTS = [
  { id: 'dept-roads', name: 'Roads & Infrastructure', officer: 'Er. Sandeep Joshi (AE)', contact: '+91 98201-12345' },
  { id: 'dept-waste', name: 'Solid Waste Management', officer: 'Dr. Anita Verma (Chief Health Officer)', contact: '+91 98201-23456' },
  { id: 'dept-water', name: 'Water Works & Sewerage', officer: 'Er. Manoj Bajpai (Executive Engineer)', contact: '+91 98201-34567' },
  { id: 'dept-electric', name: 'Electrical & Street Lighting', officer: 'Er. R.K. Mishra (AE Electrical)', contact: '+91 98201-45678' },
  { id: 'dept-planning', name: 'Town Planning & Anti-Encroachment', officer: 'Shri Vikram Rathore (Zonal Officer)', contact: '+91 98201-56789' },
  { id: 'dept-parks', name: 'Horticulture & Parks', officer: 'Smt. Preeti Saxena (Superintendent)', contact: '+91 98201-67890' },
  { id: 'dept-general', name: 'General Municipal Administration', officer: 'Shri Alok Tiwari (PRO)', contact: '+91 98201-78901' }
];

export const STATUS_OPTIONS = [
  { id: 'Pending', label: 'Pending Review', color: '#D97706', bg: '#FEF3C7', border: '#FDE68A' },
  { id: 'In Progress', label: 'In Progress', color: '#2563EB', bg: '#DBEAFE', border: '#BFDBFE' },
  { id: 'Resolved', label: 'Resolved', color: '#16A34A', bg: '#DCFCE7', border: '#BBF7D0' },
  { id: 'Rejected', label: 'Rejected', color: '#DC2626', bg: '#FEE2E2', border: '#FECACA' }
];
