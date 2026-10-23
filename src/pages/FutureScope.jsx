import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  TrendingUp, 
  ShieldAlert, 
  MessageSquare, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Flame, 
  BellRing,
  Bot
} from 'lucide-react';
import './FutureScope.css';

export default function FutureScope() {
  const [activeTab, setActiveTab] = useState('ai');

  const roadmapItems = [
    {
      id: 'ai',
      icon: Cpu,
      title: 'AI Computer Vision & Auto-Categorization',
      badge: 'Machine Learning',
      status: 'Architecture Ready',
      desc: 'Automated deep learning model (YOLOv8 / ResNet) analyzing citizen uploaded photos to determine defect type and severity grade.',
      specs: [
        'Instant pothole diameter and depth severity indexing (Grade 1 to 5).',
        'Automatic division routing: eliminates wrong department misassignments.',
        'NLP multi-lingual processing for complaints logged in Hindi, English, and regional dialects.',
        'Real-time verification: checks if uploaded photo is genuinely an outdoor civic issue.'
      ],
      diagram: 'Citizen Photo -> OpenCV Preprocessing -> YOLOv8 Inference -> Severity Score -> Auto Department Work Order'
    },
    {
      id: 'escalation',
      icon: TrendingUp,
      title: 'Automated 3-Tier Escalation Matrix',
      badge: 'SLA Engine',
      status: 'Architecture Ready',
      desc: 'Automated hierarchical escalation based on statutory Citizen Charter deadlines.',
      specs: [
        'Tier 1 (0 to 24 hrs): Ward Junior Engineer & Field Supervisor assigned.',
        'Tier 2 (24 to 48 hrs): Auto-escalated to Zonal Executive Engineer if unresolved.',
        'Tier 3 (48+ hrs): Breached SLA alert delivered to Municipal Commissioner Dashboard & Mayor Cell.',
        'Penalty calculation & contractor performance deductions based on delayed turnaround.'
      ],
      diagram: 'Complaint Logged (T=0) -> JE Alert (T+24h) -> Zonal Officer Flag (T+48h) -> Commissioner Intervention'
    },
    {
      id: 'spam',
      icon: ShieldAlert,
      title: 'Fake Complaint Detection & Citizen Trust Score',
      badge: 'Anti-Spam & Fraud',
      status: 'Architecture Ready',
      desc: 'Algorithms detecting malicious duplicate submissions, recycled old photos, or false grievances.',
      specs: [
        'EXIF Metadata Validation: verifies GPS coordinates and timestamp inside camera image file.',
        'Perceptual Image Hashing: identifies duplicate photos submitted by multiple accounts.',
        'Citizen Civic Trust Score: citizens with verified genuine reports receive expedited fast-track status.',
        'Spam throttling: prevents automated bot flooding during municipal elections.'
      ],
      diagram: 'Submitted Image -> EXIF GPS Extraction -> Reverse Image Hash -> Spatial Cluster Check -> Trust Verification'
    },
    {
      id: 'whatsapp',
      icon: MessageSquare,
      title: 'WhatsApp Bot & Omnichannel Notifications',
      badge: 'Citizen Access',
      status: 'Architecture Ready',
      desc: 'Seamless integration with WhatsApp Business API allowing citizens to report complaints via chat.',
      specs: [
        'Zero-app installation barrier: citizens text "Hi" to Nagar Nigam WhatsApp bot.',
        'Share live location pin and photo directly within WhatsApp conversation.',
        'Automated real-time SMS and WhatsApp progress alerts upon status change.',
        'Automated IVR call to senior citizens confirming resolution satisfaction.'
      ],
      diagram: 'Citizen WhatsApp -> Webhook Endpoint -> NagarConnect REST API -> WhatsApp Push Update'
    },
    {
      id: 'heatmap',
      icon: Flame,
      title: 'GIS Spatial Analytics & Municipal Budget Heatmaps',
      badge: 'Spatial Analytics',
      status: 'Architecture Ready',
      desc: 'Spatial clustering (DBSCAN / Kernel Density Estimation) highlighting infrastructure deficit zones for municipal budget allocation.',
      specs: [
        'Dynamic heatmaps identifying recurring water leak clusters and chronically dark streets.',
        'Predictive road failure models anticipating monsoon pothole spikes.',
        'Municipal Ward ranking & Swachh Survekshan score optimization.',
        'Data-driven annual civic budget allocation based on empirical grievance frequency.'
      ],
      diagram: 'Grievance Coordinates -> Spatial Kernel Density -> Hexagon Binning -> Municipal Budget Heatmap'
    }
  ];

  const currentItem = roadmapItems.find((r) => r.id === activeTab) || roadmapItems[0];
  const IconComp = currentItem.icon;

  return (
    <div className="future-scope-page">
      {/* Header Banner */}
      <div className="future-header-banner">
        <div className="container">
          <div className="fhb-content">
            <span className="fhb-tag">
              <Sparkles size={14} /> MCA WEB DEVELOPMENT PROJECT ROADMAP
            </span>
            <h1>Future Scope & Advanced Civic Innovations</h1>
            <p>
              The modular architecture of <strong>NagarConnect</strong> is designed for enterprise-scale integration with Artificial Intelligence, GIS spatial analytics, and government automated escalation systems.
            </p>
          </div>
        </div>
      </div>

      <div className="container future-content-container">
        {/* Navigation Tabs */}
        <div className="future-tabs-nav card">
          {roadmapItems.map((item) => {
            const ItemIcon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`ft-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <ItemIcon size={18} />
                <span>{item.title.split(' ')[0]} {item.title.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Feature Detail Showcase Card */}
        <div className="feature-detail-card card fade-in">
          <div className="fdc-header">
            <div className="fdc-title-side">
              <div className="fdc-icon-badge">
                <IconComp size={28} />
              </div>
              <div>
                <span className="fdc-badge">{currentItem.badge}</span>
                <h2>{currentItem.title}</h2>
              </div>
            </div>
            <span className="fdc-status-pill">
              <CheckCircle2 size={13} /> {currentItem.status}
            </span>
          </div>

          <p className="fdc-desc">{currentItem.desc}</p>

          <div className="fdc-specs-section">
            <h3>Technical Specifications & Proposed Integration:</h3>
            <div className="specs-grid">
              {currentItem.specs.map((spec, i) => (
                <div key={i} className="spec-card">
                  <div className="spec-bullet">0{i + 1}</div>
                  <p>{spec}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Pipeline Visualizer */}
          <div className="fdc-pipeline-box">
            <span className="pipeline-title">Proposed Dataflow Pipeline:</span>
            <div className="pipeline-diagram">
              <code>{currentItem.diagram}</code>
            </div>
          </div>
        </div>

        {/* Academic Project Value Matrix */}
        <div className="academic-value-section card">
          <h3 className="avs-title">Academic & Civic Governance Impact</h3>
          <div className="avs-grid">
            <div className="avs-item">
              <strong>1. Administrative Accountability</strong>
              <p>Transparent public feeds eliminate grievances gathering dust in physical file registers.</p>
            </div>
            <div className="avs-item">
              <strong>2. Evidence-Based Governance</strong>
              <p>Geo-tagged and time-stamped photographs ensure repairs are verified before funds are cleared.</p>
            </div>
            <div className="avs-item">
              <strong>3. Citizen Participation</strong>
              <p>Upvoting mechanism democratizes complaint urgency so municipal trucks prioritize community-critical issues.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
