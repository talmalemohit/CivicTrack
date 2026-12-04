export const INITIAL_COMPLAINTS = [
  {
    id: 'PMC-2026-0842',
    title: 'Hazardous deep pothole on Baner-Pashan Link Road near Balewadi High Street',
    category: 'roads',
    categoryLabel: 'Road Damage & Potholes',
    department: 'Roads & Traffic Infrastructure (PMC)',
    assignedOfficer: 'Er. Satish Patil (Assistant Engineer)',
    description: 'A deep crater of roughly 1.5 ft diameter has formed near the Balewadi High Street turn. Two commuters on scooters skidded during rain yesterday evening. Water accumulates inside making it dangerous at night.',
    location: 'Baner-Pashan Link Road, Near Balewadi High Street, Baner',
    locality: 'Baner',
    wardId: 'ward-baner',
    lat: 18.5590,
    lng: 73.7868,
    status: 'In Progress',
    urgency: 'High',
    createdAt: '2026-10-07T09:30:00Z',
    updatedAt: '2026-10-08T14:20:00Z',
    author: {
      name: 'Aditya Patil',
      email: 'aditya.patil@example.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 14 – Baner & Balewadi'
    },
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
    likesCount: 28,
    likedByMe: true,
    comments: [
      {
        id: 'c1',
        author: 'Nikhil Deshpande',
        text: 'Very dangerous spot for two-wheelers during office rush hours! Please repair urgently.',
        timestamp: '2026-10-07T11:15:00Z'
      },
      {
        id: 'c2',
        author: 'Pune Municipal Corporation Helpline',
        isOfficial: true,
        text: 'Work order #PMC-RD-9142 issued to Quick Road Patching Unit. Bitumen cold-mix asphalt repair scheduled tonight.',
        timestamp: '2026-10-08T10:00:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '07 Oct 2026, 09:30 AM', note: 'Grievance ticket generated with geotagged coordinates.', done: true },
      { step: 'Assigned to Ward Engineer', date: '07 Oct 2026, 12:15 PM', note: 'Assigned to Zone 3 Road Division – Er. Satish Patil.', done: true },
      { step: 'Site Inspection Conducted', date: '08 Oct 2026, 10:45 AM', note: 'Field J.E. verified crater depth; classified as high priority.', done: true },
      { step: 'Repair Crew Deployed', date: '08 Oct 2026, 02:20 PM', note: 'Cold mix & asphalt vehicle dispatched for night shift.', done: true },
      { step: 'Quality Verification & Closure', date: 'Pending', note: 'Awaiting site supervisor verification photograph.', done: false }
    ],
    officialRemarks: 'Site inspection completed. Road maintenance unit has barricaded the spot temporarily and cold mix asphalt resurfacing will be concluded within 24 hours.',
    resolutionPhoto: null
  },
  {
    id: 'PMC-2026-0839',
    title: 'Overflowing community garbage container causing foul odor near Hadapsar Market',
    category: 'garbage',
    categoryLabel: 'Garbage Collection & Sanitation',
    department: 'Solid Waste Management (PMC)',
    assignedOfficer: 'Dr. Ketan Shinde (Chief Sanitary Inspector)',
    description: 'The green municipal garbage bin has not been cleared for 3 days near the vegetable mandi. Stray animals are scattering waste across the road, causing severe hygiene risks to shoppers and vendors.',
    location: 'Hadapsar Main Vegetable Market, Near Gadital, Hadapsar',
    locality: 'Hadapsar',
    wardId: 'ward-hadapsar',
    lat: 18.5089,
    lng: 73.9259,
    status: 'Resolved',
    urgency: 'Medium',
    createdAt: '2026-10-05T08:10:00Z',
    updatedAt: '2026-10-06T16:45:00Z',
    author: {
      name: 'Pooja Kulkarni',
      email: 'pooja.k@example.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 21 – Hadapsar'
    },
    imageUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80',
    likesCount: 45,
    likedByMe: false,
    comments: [
      {
        id: 'c3',
        author: 'Mahesh Jadhav',
        text: 'The compactor truck arrived this afternoon and cleared the entire spot. Great response by PMC!',
        timestamp: '2026-10-06T17:10:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '05 Oct 2026, 08:10 AM', note: 'Ticket lodged with geotagged photograph by citizen.', done: true },
      { step: 'Assigned to Sanitary Inspector', date: '05 Oct 2026, 09:40 AM', note: 'Routed to Zone 5 Sanitation Division – Dr. Ketan Shinde.', done: true },
      { step: 'Compactor Vehicle Dispatched', date: '06 Oct 2026, 07:30 AM', note: 'Hydraulic tipper truck MH-12-QZ-4812 cleared the garbage.', done: true },
      { step: 'Disinfection & Lime Powder Spray', date: '06 Oct 2026, 02:00 PM', note: 'Area bleached and washed to eliminate foul odor.', done: true },
      { step: 'Resolution Verified & Closed', date: '06 Oct 2026, 04:45 PM', note: 'Closed with post-cleanup photographic evidence.', done: true }
    ],
    officialRemarks: 'Solid Waste compactor truck emptied bin and 2 extra auxiliary mobile bins have been deployed to manage festival rush. Bleaching powder sprayed on pedestrian footpath.',
    resolutionPhoto: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'PMC-2026-0835',
    title: 'Severe drinking water pipeline rupture flooding street on Karve Road',
    category: 'water',
    categoryLabel: 'Water Supply & Pipelines',
    department: 'Water Supply & Pumping (PMC)',
    assignedOfficer: 'Er. Rahul Deshmukh (Executive Engineer)',
    description: 'Major underground pipeline burst on Karve Road near Kothrud bus stand. Potable drinking water is gushing out on the road at high pressure. Nearby residential societies are experiencing total water loss.',
    location: 'Karve Road, Near Kothrud Bus Stand, Kothrud',
    locality: 'Kothrud',
    wardId: 'ward-kothrud',
    lat: 18.5074,
    lng: 73.8077,
    status: 'In Progress',
    urgency: 'High',
    createdAt: '2026-10-08T06:15:00Z',
    updatedAt: '2026-10-08T11:30:00Z',
    author: {
      name: 'Sunil Joshi',
      email: 'sunil.j@example.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 12 – Kothrud'
    },
    imageUrl: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=800&auto=format&fit=crop&q=80',
    likesCount: 39,
    likedByMe: true,
    comments: [
      {
        id: 'c4',
        author: 'Anjali Bhave',
        text: 'Clean drinking water is being wasted in thousands of liters! Please turn off the main valve.',
        timestamp: '2026-10-08T08:00:00Z'
      },
      {
        id: 'c5',
        author: 'PMC Water Works Wing',
        isOfficial: true,
        text: 'Feeder isolation valve turned off at 07:15 AM. Excavation machinery deployed for pipe collar replacement.',
        timestamp: '2026-10-08T09:45:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '08 Oct 2026, 06:15 AM', note: 'Emergency ticket flagged with high urgency rating.', done: true },
      { step: 'Feeder Valve Isolated', date: '08 Oct 2026, 07:15 AM', note: 'Main transmission line valve isolated to conserve water.', done: true },
      { step: 'Excavation & Splicing', date: '08 Oct 2026, 11:30 AM', note: 'Backhoe loader at site; damaged 300mm collar being replaced.', done: true },
      { step: 'Pressure Testing & Supply Restoration', date: 'Pending', note: 'Scheduled pressure test before evening supply.', done: false }
    ],
    officialRemarks: '300mm cast iron main feeder line collar failure. Replacement collar sleeve being fitted. Water supply scheduled for restoration by 6:00 PM.',
    resolutionPhoto: null
  },
  {
    id: 'PMC-2026-0828',
    title: 'Cluster of dark LED streetlights on Wakad-Hinjawadi IT Corridor Flyover',
    category: 'streetlights',
    categoryLabel: 'Streetlights & Lighting',
    department: 'Electrical & Street Lighting (PMC)',
    assignedOfficer: 'Er. Amit Kulkarni (AE Electrical)',
    description: 'Six consecutive LED streetlight poles are dark between Wakad Bridge and Hinjawadi Phase 1 entry. The pitch-black stretch poses safety concerns for night shift IT employees and two-wheeler commuters.',
    location: 'Wakad Bridge to Hinjawadi Phase 1, Wakad',
    locality: 'Wakad',
    wardId: 'ward-wakad',
    lat: 18.5987,
    lng: 73.7660,
    status: 'Pending',
    urgency: 'Medium',
    createdAt: '2026-10-08T19:45:00Z',
    updatedAt: '2026-10-08T19:45:00Z',
    author: {
      name: 'Rohan Shinde',
      email: 'rohan.s@example.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 18 – Wakad & Hinjawadi'
    },
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80',
    likesCount: 19,
    likedByMe: false,
    comments: [
      {
        id: 'c6',
        author: 'Sneha More',
        text: 'Very dark stretch after 8:30 PM. Women commuters feel unsafe walking to the bus station.',
        timestamp: '2026-10-08T20:15:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '08 Oct 2026, 07:45 PM', note: 'Ticket lodged via citizen mobile portal.', done: true },
      { step: 'Dispatched to Zone 6 Electrical', date: '08 Oct 2026, 08:30 PM', note: 'Auto-assigned to Electrical Supervisor Er. Amit Kulkarni.', done: true },
      { step: 'Feeder Pillar Inspection', date: 'Pending', note: 'Circuit breaker & underground cable testing scheduled.', done: false },
      { step: 'LED Driver Replacement', date: 'Pending', note: 'Replacement lamps allotted from central depot.', done: false }
    ],
    officialRemarks: null,
    resolutionPhoto: null
  },
  {
    id: 'PMC-2026-0821',
    title: 'Clogged stormwater culvert causing severe waterlogging on FC Road near Goodluck Chowk',
    category: 'drainage',
    categoryLabel: 'Drainage & Sewage',
    department: 'Drainage & Sewage Treatment (PMC)',
    assignedOfficer: 'Er. Nilesh Gaikwad (Sub-Divisional Officer)',
    description: 'Stormwater culvert is completely jammed with tree branches, plastic cups and silt. Rainwater is backing up on Fergusson College Road, flooding shop entrances and pedestrian walkways.',
    location: 'Goodluck Chowk, Fergusson College Road, Shivajinagar',
    locality: 'Shivajinagar',
    wardId: 'ward-shivaji',
    lat: 18.5314,
    lng: 73.8446,
    status: 'In Progress',
    urgency: 'High',
    createdAt: '2026-10-07T14:00:00Z',
    updatedAt: '2026-10-08T09:15:00Z',
    author: {
      name: 'Tanvi Chitnis',
      email: 'tanvi.c@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 08 – Shivajinagar'
    },
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=800&auto=format&fit=crop&q=80',
    likesCount: 31,
    likedByMe: true,
    comments: [
      {
        id: 'c7',
        author: 'Sagar Gokhale',
        text: 'Water entered 3 retail shops today. Desilting must happen immediately.',
        timestamp: '2026-10-07T16:20:00Z'
      },
      {
        id: 'c8',
        author: 'PMC Drainage Wing',
        isOfficial: true,
        text: 'Super-sucker suction machine dispatched to Goodluck Chowk. Silt clearing underway.',
        timestamp: '2026-10-08T09:15:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '07 Oct 2026, 02:00 PM', note: 'Priority civic ticket registered with location proof.', done: true },
      { step: 'Super Sucker Machine Allotted', date: '07 Oct 2026, 04:30 PM', note: 'Vehicle allotted for emergency night operations.', done: true },
      { step: 'Silt Extraction & Desilting', date: '08 Oct 2026, 08:00 AM', note: 'Jetting crew extracted 1.2 tons of plastic & silt debris.', done: true },
      { step: 'Flow Verification & Grating Replacement', date: 'Pending', note: 'Awaiting water flow test and new storm grate install.', done: false }
    ],
    officialRemarks: 'Drainage crew deployed with high-pressure water jetting unit. Over 1 ton of silt cleared. New heavy-duty iron storm grate installation scheduled.',
    resolutionPhoto: null
  },
  {
    id: 'PMC-2026-0814',
    title: 'Exposed live electrical cable near Phoenix Marketcity lane, Viman Nagar',
    category: 'electricity',
    categoryLabel: 'Electricity Infrastructure',
    department: 'Electrical Engineering Wing (PMC)',
    assignedOfficer: 'Er. Amit Kulkarni (AE Electrical)',
    description: 'An open distribution box with exposed wires is located adjacent to a pedestrian crossing on Airport Road near Phoenix Marketcity. Dangerous for schoolchildren and pedestrians during wet weather.',
    location: 'Airport Road near Phoenix Marketcity, Viman Nagar',
    locality: 'Viman Nagar',
    wardId: 'ward-viman',
    lat: 18.5679,
    lng: 73.9143,
    status: 'Resolved',
    urgency: 'High',
    createdAt: '2026-10-04T10:15:00Z',
    updatedAt: '2026-10-05T15:20:00Z',
    author: {
      name: 'Kavita Salunke',
      email: 'kavita.s@example.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      ward: 'Ward 04 – Viman Nagar'
    },
    imageUrl: 'https://images.unsplash.com/photo-1558441719-7550186938a1?w=800&auto=format&fit=crop&q=80',
    likesCount: 52,
    likedByMe: false,
    comments: [
      {
        id: 'c9',
        author: 'Sameer Merchant',
        text: 'Saw the PMC lineman secure and lock the box. Thank you for prompt action!',
        timestamp: '2026-10-05T16:00:00Z'
      }
    ],
    timeline: [
      { step: 'Complaint Registered', date: '04 Oct 2026, 10:15 AM', note: 'High urgency public safety hazard reported.', done: true },
      { step: 'Emergency Lineman Dispatched', date: '04 Oct 2026, 11:00 AM', note: 'Lineman unit isolated live terminal temporarily.', done: true },
      { step: 'Junction Box Enclosure Fitted', date: '05 Oct 2026, 01:30 PM', note: 'Installed fiber reinforced plastic weatherproof cover.', done: true },
      { step: 'Inspected and Sealed', date: '05 Oct 2026, 03:20 PM', note: 'Hazard cleared with safety certificate.', done: true }
    ],
    officialRemarks: 'Exposed distribution terminal completely rewired, insulated and encased in a new lockable IP65 weatherproof junction enclosure.',
    resolutionPhoto: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&auto=format&fit=crop&q=80'
  }
];

export const DEMO_PRESET_IMAGES = [
  {
    id: 'p1',
    category: 'roads',
    label: 'Road Potholes & Cracks',
    url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'p2',
    category: 'garbage',
    label: 'Overflowing Garbage Bin',
    url: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'p3',
    category: 'water',
    label: 'Burst Water Pipe',
    url: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'p4',
    category: 'drainage',
    label: 'Clogged Storm Drain',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861564?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'p5',
    category: 'streetlights',
    label: 'Dark Streetlight Pole',
    url: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'p6',
    category: 'electricity',
    label: 'Open Electrical Box',
    url: 'https://images.unsplash.com/photo-1558441719-7550186938a1?w=800&auto=format&fit=crop&q=80'
  }
];

export const RESOLUTION_PRESET_IMAGES = [
  {
    id: 'res-1',
    label: 'Road Asphalt Repaved',
    url: 'https://images.unsplash.com/photo-1578961952438-0402b852a3a5?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'res-2',
    label: 'Sanitized Clean Pavement',
    url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'res-3',
    label: 'Repaired Water Pipeline',
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'res-4',
    label: 'Functional LED Light Pole',
    url: 'https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&auto=format&fit=crop&q=80'
  }
];
