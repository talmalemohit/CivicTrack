# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## For NagarConnect – Nagar Nigam Civic Complaint Management System
### Prepared in accordance with IEEE Std 830-1998 / ISO/IEC/IEEE 29148:2018 Standards

---

**Project Title:** NagarConnect – Nagar Nigam Civic Complaint Management & Redressal System  
**Academic Level:** Master of Computer Applications (MCA) – Web Development Mini-Project  
**Domain:** e-Governance / Civic Technology / Smart Municipal Infrastructure  
**Author / Candidate:** MCA Final Year Student  
**Institution:** Department of Computer Applications  
**Date of Release:** Academic Year 2026  
**Document Status:** Approved & Baseline (Version 1.0)  

---

## TABLE OF CONTENTS

1. **INTRODUCTION**
   - 1.1 Purpose
   - 1.2 Document Conventions
   - 1.3 Intended Audience and Reading Suggestions
   - 1.4 Product Scope
   - 1.5 References
2. **OVERALL DESCRIPTION**
   - 2.1 Product Perspective
   - 2.2 Product Functions
   - 2.3 User Classes and Characteristics
   - 2.4 Operating Environment
   - 2.5 Design and Implementation Constraints
   - 2.6 User Documentation
   - 2.7 Assumptions and Dependencies
3. **EXTERNAL INTERFACE REQUIREMENTS**
   - 3.1 User Interfaces
   - 3.2 Hardware Interfaces
   - 3.3 Software Interfaces
   - 3.4 Communications Interfaces
4. **SYSTEM FEATURES & FUNCTIONAL REQUIREMENTS**
   - 4.1 Module 1: Citizen & Official Authentication (RBAC)
   - 4.2 Module 2: Grievance Registration with Leaflet Geo-tagging & Evidence Upload
   - 4.3 Module 3: Instagram-Style Public Civic Feed & Citizen Collaboration
   - 4.4 Module 4: Live 5-Stage Audit Timeline & Ticket Progress Tracker
   - 4.5 Module 5: Interactive Ward GIS Spatial Map & Marker Clustering
   - 4.6 Module 6: Nagar Nigam Administrative Command Center
   - 4.7 Module 7: Automated 3-Tier Escalation Matrix & SLA Monitoring
   - 4.8 Module 8: Photographic Proof of Resolution & Supervisory Closure
5. **NON-FUNCTIONAL REQUIREMENTS**
   - 5.1 Performance Requirements
   - 5.2 Safety Requirements
   - 5.3 Security Requirements
   - 5.4 Software Quality Attributes (Reliability, Availability, Maintainability, Portability)
   - 5.5 Legal and Regulatory Compliance
6. **DATABASE & DATA MODEL SPECIFICATIONS**
   - 6.1 Database Schema (MongoDB / Mongoose Collections)
   - 6.2 Data Dictionary
7. **FUTURE SCOPE & INNOVATION ROADMAP**
   - 7.1 AI/ML Automated Vision Categorization & Pothole Severity Indexing
   - 7.2 WhatsApp Business Bot Integration
   - 7.3 GIS Heatmap Analytics for Municipal Budget Allocation

---

## 1. INTRODUCTION

### 1.1 Purpose
This Software Requirements Specification (SRS) document details the complete functional, non-functional, behavioral, and architectural requirements for the web-based e-governance platform **NagarConnect – Nagar Nigam Civic Complaint Management System**. It specifies the criteria required for development, testing, verification, deployment, and academic viva evaluation.

### 1.2 Document Conventions
- **IEEE Std 830-1998** format guidelines are adhered to throughout.
- **Priority Ratings:**
  - **[P1] High / Critical:** Core features essential for MVP and basic system operation.
  - **[P2] Medium:** Important operational features enhancing user experience.
  - **[P3] Low / Future Enhancement:** Optional or forward-looking architectural extensions.
- **Requirement Tagging:** Every individual requirement is designated with a unique alphanumeric tag (e.g., `FR-AUTH-01`, `NFR-SEC-02`).

### 1.3 Intended Audience and Reading Suggestions
1. **Academic Evaluators & Project Guides:** Review Sections 1.4, 2.2, 4, and 7 to assess compliance with MCA curriculum, technical complexity, and architectural integrity.
2. **System Developers:** Review Section 3 (Interfaces), Section 4 (Functional Requirements), and Section 6 (Database Schema).
3. **Quality Assurance / Testers:** Review Section 4 and Section 5 to construct functional test suites and verification matrices.

### 1.4 Product Scope
**NagarConnect** is a modernized, full-stack civic technology web application bridging the communication gap between urban citizens and municipal corporation (*Nagar Nigam*) engineering divisions. The platform replaces paper-based grievance registers and unresponsive legacy portals with:
- An Instagram-inspired transparent public civic feed for local issues (potholes, garbage accumulation, open drains, non-functional streetlights, water pipeline ruptures, and illegal encroachment).
- Accurate geographic coordinate tagging via interactive **Leaflet and OpenStreetMap** APIs.
- A 5-stage real-time audit progression timeline for submitted grievances.
- An administrative dashboard for Zonal Executive Officers, Junior Engineers (JEs), and Sanitary Inspectors with automated SLA breach escalations.
- Photographic proof verification for grievance closures (Before-and-After evidence).

### 1.5 References
1. IEEE Std 830-1998: *IEEE Recommended Practice for Software Requirements Specifications*.
2. ISO/IEC/IEEE 29148:2018: *Systems and software engineering — Life cycle processes — Requirements engineering*.
3. Model Municipal Corporation Act, Ministry of Housing and Urban Affairs (MoHUA), Government of India.
4. Swachh Bharat Mission (Urban 2.0) Civic Redressal Guidelines.
5. MongoDB Documentation (v8.0) & React 18 Formal Specifications.

---

## 2. OVERALL DESCRIPTION

### 2.1 Product Perspective
NagarConnect is a self-contained, cloud-ready responsive web application following the three-tier Client-Server-Database architecture:
1. **Presentation Tier:** Single Page Application (SPA) built using React.js 18, React Router DOM v6, Lucide React icons, and Leaflet/React-Leaflet GIS engine styled with pure modular CSS design tokens.
2. **Application / Business Logic Tier:** RESTful API services powered by Node.js & Express.js.
3. **Data Tier:** Document-oriented NoSQL database running MongoDB (or cloud-hosted MongoDB Atlas) managed via Mongoose ODM schemas.

```
+-------------------------------------------------------------------+
|                         CLIENT TIER                               |
|   React.js 18 SPA | React Router DOM | Leaflet GIS | Pure CSS     |
+-------------------------------------------------------------------+
                                  |
                                  | HTTPS / REST JSON APIs
                                  v
+-------------------------------------------------------------------+
|                        APPLICATION TIER                           |
|   Node.js & Express.js | JWT Auth | SLA Engine | Multer Storage   |
+-------------------------------------------------------------------+
                                  |
                                  | Mongoose ODM Protocol
                                  v
+-------------------------------------------------------------------+
|                         DATABASE TIER                             |
|          MongoDB Collections: Users, Complaints, Audits           |
+-------------------------------------------------------------------+
```

### 2.2 Product Functions
- **Citizen Account & Profile Management:** Secure sign-up, sign-in, residential ward selection, and activity tracking.
- **Complaint Submission with Geo-Tagging:** Multi-category defect selection, description, priority assignment, live camera/photo evidence upload, and Leaflet drag-and-drop location pinning.
- **Social Upvoting & Citizen Discussions:** Community verification mechanism allowing ward residents to upvote urgent grievances to expedite redressal.
- **Grievance Audit Trail (5-Stage Timeline):** Step-by-step progress logging from ticket generation to supervisory closure.
- **Interactive Spatial Map (GIS):** Visualizing city-wide grievances with color-coded status pins and instant zoom-to-marker controls.
- **Municipal Command Center (Admin):** KPI analytics, ward filtering, division assignment, official comment dispatch, and status transition controls.
- **SLA Escalation Matrix:** Automated flagging of overdue complaints exceeding the 48-hour Citizen Charter threshold.

### 2.3 User Classes and Characteristics
| User Class | Technical Expertise | Role & Privileges |
| :--- | :--- | :--- |
| **Citizen (Public User)** | Novice to Intermediate | Lodge complaints, upload photos, pin location, upvote issues, comment on community feed, track personal complaints. |
| **Ward Junior Engineer (Field JE)** | Intermediate | View assigned ward complaints, schedule site inspections, update status to "In Progress", upload completion photos. |
| **Zonal Executive Officer (Admin)** | Intermediate to Advanced | Command center access, cross-ward analytics, department workload balancing, reviewing SLA breach escalations, closing tickets. |
| **Municipal Commissioner / System Admin** | Advanced | Full oversight, policy enforcement, user role elevation, database audit log review, performance benchmarking. |

### 2.4 Operating Environment
- **Client Side:** Cross-platform web browsers (Google Chrome 110+, Mozilla Firefox 115+, Microsoft Edge 110+, Safari 16+) on Windows, macOS, Android, and iOS.
- **Server Side:** Node.js runtime environment (v18.x to v24.x) running on Linux/Windows Server.
- **Database Engine:** MongoDB Community Server v7.0+ or MongoDB Atlas Cloud.

### 2.5 Design and Implementation Constraints
- **Styling Constraint:** Must utilize **Pure Modular CSS** without Tailwind CSS or heavy UI component libraries to maintain documentation readability and academic compliance.
- **Mapping Constraint:** Free and open-source mapping stack using **Leaflet and OpenStreetMap** (avoiding paid proprietary Google Maps APIs).
- **Responsive Constraint:** Fully fluid layouts functional across Mobile (360px), Tablet (768px), and Desktop (1024px+).

---

## 3. EXTERNAL INTERFACE REQUIREMENTS

### 3.1 User Interfaces
- **Color Palette:** Professional Municipal Navy Blue (`#0F2C59`), Royal Accent (`#2563EB`), Clean White (`#FFFFFF`), Slate Grey (`#F8FAFC`), and Emerald Green (`#059669`).
- **Typography:** Modern sans-serif typefaces (*Plus Jakarta Sans* and *Inter*).
- **Navigation:** Top fixed navbar containing municipal branding, tricolor civic accent strip, emergency helpline marquee, notification bell, and 1-click persona switcher.
- **Mobile Responsive Layout:** Adaptive drawer menu triggered via touch hamburger controls.

### 3.2 Hardware Interfaces
- **GPS / Geolocation Hardware:** Client browser HTML5 Geolocation API accessing device GPS/WiFi positioning sensors.
- **Camera / Storage:** Device camera or file system for capturing high-resolution photos of civic defects.

### 3.3 Software Interfaces
- **OpenStreetMap Tiles:** External tile server (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`) rendering vector map layers.
- **MongoDB Database:** Connected via Mongoose connection URI over TCP port `27017` or encrypted SSL connection string.

### 3.4 Communications Interfaces
- Protocol: HTTPS for secure encrypted client-server payload delivery.
- Data Exchange Format: Standard JSON payloads for API requests and responses.

---

## 4. SYSTEM FEATURES & FUNCTIONAL REQUIREMENTS

### 4.1 Module 1: Citizen & Official Authentication (RBAC)
- **FR-AUTH-01 [P1]:** System shall provide separate, dedicated registration and login interfaces for Citizens and Nagar Nigam Officers.
- **FR-AUTH-02 [P1]:** Citizen registration shall capture Full Name, Mobile Contact Number, Residential Ward, Email Address, and Password.
- **FR-AUTH-03 [P1]:** Official login shall validate Municipal Employee ID and official government email (`@nagarnigam.gov.in`).
- **FR-AUTH-04 [P2]:** System shall provide 1-click rapid demonstration authentication buttons for academic viva evaluations.

### 4.2 Module 2: Grievance Registration & Geo-Tagging
- **FR-COMP-01 [P1]:** System shall provide a structured grievance filing form accepting Title (min 6 characters), Detailed Description (min 15 characters), Category, Specific Landmark, and Urgency Level (*Low*, *Medium*, *High*).
- **FR-COMP-02 [P1]:** System shall support image evidence attachment via local file selector or 1-click test image presets (*Road Pothole*, *Garbage Dump*, *Water Leak*, *Dark Streetlight*, *Choked Drain*).
- **FR-COMP-03 [P1]:** System shall render an embedded interactive Leaflet map allowing users to pinpoint complaint coordinates by clicking on the map.
- **FR-COMP-04 [P1]:** System shall generate a unique official tracking token upon submission formatted as `NC-2026-XXXX`.

### 4.3 Module 3: Instagram-Style Public Civic Feed
- **FR-FEED-01 [P1]:** System shall render a real-time card-based feed of public complaints showing uploaded photo, title, category, ward, timestamp, author name, and status badge.
- **FR-FEED-02 [P2]:** Users shall be able to upvote (support) civic issues to elevate their community priority.
- **FR-FEED-03 [P2]:** Users and municipal officials shall be able to post contextual ground updates within an expandable comment thread.
- **FR-FEED-04 [P1]:** Feed shall provide filter controls for category chips, municipal wards, status, and sorting by *Most Recent* or *Most Upvoted*.

### 4.4 Module 4: Live 5-Stage Audit Timeline
- **FR-TIME-01 [P1]:** System shall display a vertical progression tracker for every grievance ticket detailing:
  1. *Stage 1: Complaint Registered*
  2. *Stage 2: Routed to Engineering Division & Officer Assigned*
  3. *Stage 3: Field Inspection Conducted*
  4. *Stage 4: Repair Crew Deployed on Ground*
  5. *Stage 5: Quality Verification & Ticket Closure*
- **FR-TIME-02 [P1]:** Completed stages shall display timestamped completion notes and checkmark indicators.

### 4.5 Module 5: Interactive Ward GIS Spatial Map
- **FR-MAP-01 [P1]:** System shall display city grievances on a full-page Leaflet OpenStreetMap canvas.
- **FR-MAP-02 [P1]:** Markers shall be color-coded by lifecycle status:
  - 🟡 Amber (`P`): Pending Review
  - 🔵 Royal Blue (`IP`): In Progress
  - 🟢 Emerald Green (`✓`): Resolved
  - 🔴 Red (`✕`): Rejected
- **FR-MAP-03 [P1]:** Clicking a marker shall open an interactive popup card showing defect thumbnail, title, category, location, and a direct link to the feed.
- **FR-MAP-04 [P2]:** Clicking any complaint card in the side panel shall smoothly fly the camera view to the target marker coordinates.

### 4.6 Module 6: Nagar Nigam Administrative Command Center
- **FR-ADM-01 [P1]:** System shall provide an executive dashboard displaying live KPIs: Total Lodged, Pending Review, In Progress, Resolved Rate %, and SLA Breaches.
- **FR-ADM-02 [P1]:** System shall display analytical distribution charts showing grievances by category and SLA efficiency meters.
- **FR-ADM-03 [P1]:** System shall provide a searchable, sortable registry table supporting assignment of complaints to municipal departments (*Roads*, *Solid Waste*, *Water Works*, *Electrical*, *Anti-Encroachment*, *Horticulture*).
- **FR-ADM-04 [P1]:** Administrators shall be able to transition status between *Pending*, *In Progress*, *Resolved*, and *Rejected* with mandatory official remarks.
- **FR-ADM-05 [P2]:** System shall export complaint registry data into downloadable CSV spreadsheets.

### 4.7 Module 7: Automated 3-Tier Escalation Matrix
- **FR-ESC-01 [P1]:** Complaints remaining unresolved past 48 hours or categorized as High Priority shall automatically flag as SLA Breached.
- **FR-ESC-02 [P2]:** System shall assign escalation tiers:
  - *Tier 1 (0–24 hrs):* Ward Junior Engineer
  - *Tier 2 (24–48 hrs):* Zonal Assistant Engineer
  - *Tier 3 (48+ hrs):* Municipal Commissioner / Mayor Cell

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance Requirements
- **NFR-PERF-01:** Initial application page load time shall not exceed 1.5 seconds on a standard 4G broadband connection.
- **NFR-PERF-02:** Map marker rendering and smooth fly-to animations shall maintain at least 60 frames per second (fps).
- **NFR-PERF-03:** Database read/write operations shall respond within 200 milliseconds under a simulated load of 5,000 concurrent tickets.

### 5.2 Security Requirements
- **NFR-SEC-01:** Passwords shall be cryptographically hashed using **bcrypt** with a minimum salt factor of 10.
- **NFR-SEC-02:** All administrative status update endpoints shall enforce Role-Based Access Control (RBAC).
- **NFR-SEC-03:** Client inputs shall be sanitized against Cross-Site Scripting (XSS) and NoSQL injection attacks.

### 5.3 Software Quality Attributes
- **Availability:** System shall maintain 99.9% uptime during operational service hours.
- **Maintainability:** Modular architecture adhering to clean component-based separation with documented CSS variables.
- **Usability:** System design conforms to WCAG 2.1 AA accessibility guidelines with high-contrast text and intuitive iconography.

---

## 6. DATABASE SPECIFICATIONS (MONGODB SCHEMAS)

### 6.1 Users Collection Schema (`users`)
```javascript
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  ward: { type: String, default: 'Ward 12 – Civil Lines' },
  role: { type: String, enum: ['citizen', 'admin'], default: 'citizen' },
  department: { type: String, default: null },
  employeeId: { type: String, default: null },
  avatar: { type: String, default: 'default_avatar.png' },
  createdAt: { type: Date, default: Date.now }
});
```

### 6.2 Complaints Collection Schema (`complaints`)
```javascript
const ComplaintSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., NC-2026-0842
  title: { type: String, required: true },
  category: { type: String, required: true },
  categoryLabel: { type: String, required: true },
  department: { type: String, required: true },
  assignedOfficer: { type: String, default: 'Unassigned' },
  description: { type: String, required: true },
  location: { type: String, required: true },
  wardId: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'], default: 'Pending' },
  urgency: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  imageUrl: { type: String, required: true },
  likesCount: { type: Number, default: 0 },
  comments: [{
    author: String,
    isOfficial: Boolean,
    text: String,
    timestamp: { type: Date, default: Date.now }
  }],
  timeline: [{
    step: String,
    date: String,
    note: String,
    done: Boolean
  }],
  officialRemarks: { type: String, default: null },
  resolutionPhoto: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
```

---

## 7. FUTURE SCOPE & INNOVATIONS

1. **AI Computer Vision (YOLOv8):** Automatic verification of defect depth, pothole hazard grading (Grade 1–5), and rejecting non-civic photos.
2. **WhatsApp Bot Webhook:** Lodging grievances through conversational WhatsApp chat using location pins and image forwarding.
3. **GIS Spatial Heatmap & Predictive Budgeting:** Kernel Density Estimation (KDE) identifying recurring pipe rupture clusters for annual municipal budget planning.

---

**[End of Document – IEEE Std 830-1998 Compliant Specification]**
