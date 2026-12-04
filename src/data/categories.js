export const PUNE_LOCALITIES = [
  'Baner',
  'Kothrud',
  'Shivajinagar',
  'Hinjawadi',
  'Wakad',
  'Hadapsar',
  'Kharadi',
  'Viman Nagar',
  'Aundh',
  'Deccan Gymkhana',
  'Kalyani Nagar',
  'Swargate'
];

export const CATEGORIES = [
  { id: 'all', label: 'All Categories', icon: 'LayoutGrid', color: '#2563EB' },
  { id: 'roads', label: 'Road Damage & Potholes', icon: 'Car', color: '#EA580C', department: 'Roads & Traffic Infrastructure (PMC)' },
  { id: 'water', label: 'Water Supply & Pipelines', icon: 'Activity', color: '#0891B2', department: 'Water Supply & Pumping (PMC)' },
  { id: 'drainage', label: 'Drainage & Sewage', icon: 'Droplets', color: '#0284C7', department: 'Drainage & Sewage Treatment (PMC)' },
  { id: 'garbage', label: 'Garbage Collection & Sanitation', icon: 'Trash2', color: '#10B981', department: 'Solid Waste Management (PMC)' },
  { id: 'streetlights', label: 'Streetlights & Lighting', icon: 'Lightbulb', color: '#D97706', department: 'Electrical & Street Lighting (PMC)' },
  { id: 'electricity', label: 'Electricity Infrastructure', icon: 'Zap', color: '#F59E0B', department: 'Electrical Engineering Wing (PMC)' },
  { id: 'sanitation', label: 'Public Sanitation & Hygiene', icon: 'ShieldCheck', color: '#059669', department: 'Health & Sanitation Division (PMC)' },
  { id: 'other', label: 'Other Civic Issues', icon: 'HelpCircle', color: '#64748B', department: 'General Municipal Administration (PMC)' }
];

export const WARDS = [
  { id: 'all', name: 'All Wards & Zones (Pune)', zone: 'PMC Overall' },
  { id: 'ward-baner', name: 'Ward 14 – Baner & Balewadi', zone: 'Zone 3 (West Pune)', locality: 'Baner', lat: 18.5590, lng: 73.7868 },
  { id: 'ward-kothrud', name: 'Ward 12 – Kothrud & Karve Nagar', zone: 'Zone 2 (South-West)', locality: 'Kothrud', lat: 18.5074, lng: 73.8077 },
  { id: 'ward-shivaji', name: 'Ward 08 – Shivajinagar & FC Road', zone: 'Zone 1 (Central Pune)', locality: 'Shivajinagar', lat: 18.5314, lng: 73.8446 },
  { id: 'ward-wakad', name: 'Ward 18 – Wakad & Hinjawadi IT Hub', zone: 'Zone 6 (North-West)', locality: 'Wakad', lat: 18.5987, lng: 73.7660 },
  { id: 'ward-hadapsar', name: 'Ward 21 – Hadapsar & Magarpatta', zone: 'Zone 5 (East Pune)', locality: 'Hadapsar', lat: 18.5089, lng: 73.9259 },
  { id: 'ward-viman', name: 'Ward 04 – Viman Nagar & Airport Road', zone: 'Zone 4 (North-East)', locality: 'Viman Nagar', lat: 18.5679, lng: 73.9143 },
  { id: 'ward-kharadi', name: 'Ward 25 – Kharadi & EON IT Park', zone: 'Zone 4 (North-East)', locality: 'Kharadi', lat: 18.5515, lng: 73.9349 },
  { id: 'ward-aundh', name: 'Ward 06 – Aundh & Bremen Chowk', zone: 'Zone 3 (West Pune)', locality: 'Aundh', lat: 18.5602, lng: 73.8031 },
  { id: 'ward-deccan', name: 'Ward 10 – Deccan Gymkhana & JM Road', zone: 'Zone 2 (Central)', locality: 'Deccan Gymkhana', lat: 18.5173, lng: 73.8415 },
  { id: 'ward-swargate', name: 'Ward 15 – Swargate & Sarasbaug', zone: 'Zone 1 (South Pune)', locality: 'Swargate', lat: 18.5018, lng: 73.8586 }
];

export const DEPARTMENTS = [
  { id: 'dept-roads', name: 'Roads & Traffic Infrastructure (PMC)', officer: 'Er. Satish Patil (Assistant Engineer)', contact: '+91 20 2550-1101' },
  { id: 'dept-waste', name: 'Solid Waste Management (PMC)', officer: 'Dr. Ketan Shinde (Chief Sanitary Inspector)', contact: '+91 20 2550-1102' },
  { id: 'dept-water', name: 'Water Supply & Pumping (PMC)', officer: 'Er. Rahul Deshmukh (Executive Engineer)', contact: '+91 20 2550-1103' },
  { id: 'dept-drainage', name: 'Drainage & Sewage Treatment (PMC)', officer: 'Er. Nilesh Gaikwad (Sub-Divisional Officer)', contact: '+91 20 2550-1104' },
  { id: 'dept-electric', name: 'Electrical & Street Lighting (PMC)', officer: 'Er. Amit Kulkarni (AE Electrical)', contact: '+91 20 2550-1105' },
  { id: 'dept-sanitation', name: 'Health & Sanitation Division (PMC)', officer: 'Dr. Sunita Jagtap (Zonal Medical Officer)', contact: '+91 20 2550-1106' },
  { id: 'dept-general', name: 'General Municipal Administration (PMC)', officer: 'Shri Anand Joshi (Public Grievance Officer)', contact: '+91 20 2550-1100' }
];

export const STATUS_OPTIONS = [
  { id: 'Pending', label: 'Pending Review', color: '#D97706', bg: '#FEF3C7', border: '#FDE68A' },
  { id: 'In Progress', label: 'In Progress', color: '#2563EB', bg: '#DBEAFE', border: '#BFDBFE' },
  { id: 'Resolved', label: 'Resolved', color: '#10B981', bg: '#DCFCE7', border: '#BBF7D0' },
  { id: 'Rejected', label: 'Rejected', color: '#EF4444', bg: '#FEE2E2', border: '#FECACA' }
];
