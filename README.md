# NagarConnect – Nagar Nigam Civic Complaint Management System 🏛️

**MCA Web Development Mini-Project**  
A modern, professional civic-tech web portal enabling citizens to report urban grievances (potholes, garbage, water leaks, dark streetlights), track real-time resolution timelines, and empower Nagar Nigam municipal authorities with a dedicated administrative command center.

---

## 🚀 Key Features

### 1. Citizen Home Feed (Social Civic Feed)
- **Welcome & Ward Jurisdiction Card**: Personalized greeting, ward officer on duty, and ward resolution statistics.
- **Real-Time Civic KPI Bar**: Total lodged complaints, pending review, active field work orders, and resolution rate percentage.
- **Instagram-Style Public Complaint Feed**: High-resolution photos, issue title, category badges, GPS location pin, time ago, citizen info, and upvote/support counter.
- **Official Resolution Proof**: Displays before-and-after photo evidence and Junior Engineer verification remarks when a ticket is resolved.
- **Interactive Discussions**: Citizens and municipal control desks can comment directly on complaints.
- **Category & Locality Filters**: Filter by Roads & Potholes, Garbage & Sanitation, Drainage, Streetlights, Water Supply, Encroachment, etc., and filter by specific municipal wards.

### 2. Register a Civic Complaint
- **Interactive Leaflet & OpenStreetMap Picker**: Click anywhere on the map to accurately place the grievance marker and record coordinates.
- **Device Geolocation**: 1-click "Use Current Device Location" button.
- **Evidence Photo Upload**: Upload custom images or choose from 1-click realistic demo presets (*Pothole*, *Garbage Dump*, *Water Leak*, *Dark Streetlight*, *Choked Drain*).
- **Form Validation & Urgency Levels**: High, Medium, and Low priority classification.
- **Instant Token Generation Modal**: Generates official reference ticket (e.g. `NC-2026-8492`), displays estimated SLA timings, and links directly to tracker.

### 3. My Complaints (Citizen Tracking Portal)
- **Status Tabs**: Filter your grievances by *Pending Review*, *In Progress*, *Resolved*, or *Rejected*.
- **Live 5-Stage Audit Timeline**: Step-by-step progress tracking:
  1. Complaint Lodged
  2. Routed to Engineering Division
  3. Field Inspection Conducted
  4. Work Crew Deployed
  5. Resolution Verified & Closed
- **Official Department Notes & Resolution Proof**: Inspect field notes and post-repair photographs.

### 4. Interactive Ward GIS Map (Leaflet)
- **Color-Coded Status Markers**:
  - 🟡 **Pending**: Amber pin
  - 🔵 **In Progress**: Royal Blue pin
  - 🟢 **Resolved**: Emerald Green pin
  - 🔴 **Rejected**: Red pin
- **Interactive Popups**: Thumbnail, category badge, ticket ID, and direct link to feed.
- **Interactive Side Drawer**: Click any complaint to smoothly pan and zoom the map directly to that location.

### 5. Nagar Nigam Admin Command Center (`/admin`)
- **Executive KPI Cards**: Real-time totals, pending backlogs, active work orders, resolution efficiency rate, and SLA breach counters.
- **Visual Analytics**:
  - Category breakdown horizontal progress bars.
  - Citizen Charter resolution rate meter.
- **Automated Escalation Matrix**: Critical tickets exceeding 48h SLA flagged with Tier-2 Zonal Commissioner alerts.
- **Grievance Management Registry**: Sortable, filterable table with search by citizen, ward, or keyword.
- **Ticket Management Modal**:
  - Reassign responsible municipal department and Junior Engineer.
  - Update status (`Pending` -> `In Progress` -> `Resolved` -> `Rejected`).
  - Add official remarks / action taken.
  - Attach resolution proof photos (with 1-click presets).
  - Syncs changes live across the entire portal.
- **CSV Data Export**: 1-click export of grievance registry for municipal reporting.

### 6. User Authentication & 1-Click Role Switcher
- Dedicated Citizen Login, Citizen Registration, and Officer Admin Login.
- Prominent **Role Switcher Pill** in the top navigation bar to seamlessly toggle between:
  - **Citizen Mode**: Rajesh Sharma (Ward 12)
  - **Nagar Nigam Officer Mode**: Er. Vivek Verma (Zonal Executive Officer)

### 7. Future Scope & MCA Technical Innovations (`/future-scope`)
- **AI Computer Vision**: Automated pothole diameter & garbage severity indexing using YOLOv8 models.
- **3-Tier Automated Escalation Matrix**: Auto-escalation from Ward JE -> Zonal AE -> Municipal Commissioner.
- **Spam & Fake Complaint Detection**: EXIF GPS verification, perceptual image hashing, and citizen civic trust scores.
- **WhatsApp Bot Integration**: Zero-barrier reporting via WhatsApp Business API.
- **GIS Spatial Heatmaps**: DBSCAN spatial clustering for municipal annual budget planning.

---

## 🛠️ Technology Stack

- **Frontend Framework**: React.js (v18.3.1) with Vite bundler
- **Routing**: React Router DOM (v6.28.0)
- **Styling**: Pure Modular CSS (Zero Tailwind, clean CSS variables and custom design tokens)
- **Icons**: Lucide React
- **Mapping & GIS**: Leaflet (v1.9.4) & React Leaflet (v4.2.1)
- **State Management**: React Context API (`AuthContext` & `ComplaintContext`) with `localStorage` persistence

---

## 📂 Project Architecture

```
civitrack/
├── index.html                 # App shell with Google Fonts & Leaflet CSS
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration (port 3000)
├── src/
│   ├── main.jsx               # Entry point with BrowserRouter & Context Providers
│   ├── App.jsx                # Application routes
│   ├── index.css              # Design tokens, variables, badges & reset
│   │
│   ├── context/
│   │   ├── AuthContext.jsx       # Citizen & Admin persona state and role switcher
│   │   └── ComplaintContext.jsx  # Central grievance state, local storage, timeline & comments
│   │
│   ├── data/
│   │   ├── categories.js         # Categories, Wards, Departments, and Status definitions
│   │   └── initialComplaints.js  # Realistic Indian municipal mock complaints & demo images
│   │
│   ├── components/
│   │   ├── Navbar.jsx & .css     # Responsive navigation, notification dropdown & role switch
│   │   ├── Footer.jsx & .css     # Municipal citizen charter, SLAs, helplines & attribution
│   │   ├── ComplaintCard.jsx & .css # Instagram-style public feed card with likes/comments
│   │   ├── StatusBadge.jsx       # Color-coded status badge component with icons
│   │   └── Timeline.jsx & .css   # 5-stage vertical audit progress tracker
│   │
│   └── pages/
│       ├── Home.jsx & .css             # Citizen feed, stats bar & category chips
│       ├── RegisterComplaint.jsx & .css # Leaflet map picker & complaint filing form
│       ├── MyComplaints.jsx & .css     # Citizen grievance tracker & audit view
│       ├── MapView.jsx & .css          # Interactive full-page Leaflet GIS map
│       ├── AdminDashboard.jsx & .css   # Nagar Nigam command center & management modal
│       ├── Auth.jsx & .css             # Citizen & Admin authentication UI
│       └── FutureScope.jsx & .css      # MCA academic future scope & architecture roadmap
```

---

## 🏃‍♂️ How to Run the Project

1. Open a terminal in the project directory:
   ```bash
   cd "c:\Users\VICTUS\OneDrive\New folder\civitrack"
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 🎓 Academic Presentation Tips (For MCA Project Viva/Evaluation)

1. **Demonstrate 1-Click Role Switching**: Show the evaluator how clicking the user badge in the navbar immediately switches between Citizen view and Nagar Nigam Officer view without needing separate browser tabs.
2. **Lodge a Complaint Live**: Go to **Report Issue**, use the demo image presets (e.g., *Pothole*), click the Leaflet map to drop a pin, and click **Submit**. Show the auto-generated ticket ID (`NC-2026-XXXX`).
3. **Show Real-time State Sync**: Navigate to the **Home Feed**, **My Complaints**, and the **Ward Map** to show that the newly submitted complaint appears instantly everywhere!
4. **Officer Workflow**: Switch to the **Admin Portal**, find the new complaint in the table, click **Update**, change status to *In Progress* or *Resolved*, add official remarks, and save. Go back to Citizen view to demonstrate that the Citizen's timeline has updated in real time!
5. **Highlight Future Scope**: Navigate to `/future-scope` to walk through the technical architecture for AI Computer Vision, 3-tier SLA escalation, and GIS Heatmaps.
