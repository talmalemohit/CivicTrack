import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin, ShieldCheck, Heart, ExternalLink, Sparkles } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="civic-footer">
      <div className="civic-tricolor-strip" />
      
      <div className="container footer-main">
        {/* Col 1: Portal Overview */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <div className="footer-logo-badge">
              <Building2 size={24} />
            </div>
            <div>
              <h3 className="footer-brand-title">NagarConnect</h3>
              <p className="footer-brand-subtitle">Nagar Nigam Civic Redressal Portal</p>
            </div>
          </div>
          <p className="footer-mission-text">
            A next-generation municipal governance initiative enabling citizens to report civic grievances, track field progress transparently, and collaborate with Nagar Nigam authorities.
          </p>
          <div className="swachh-badge-tag">
            <ShieldCheck size={14} className="swachh-icon" />
            <span>Swachh Survekshan & Digital India Aligned</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Citizen Services</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Citizen Feed & Grievances</Link></li>
            <li><Link to="/register">Register New Complaint</Link></li>
            <li><Link to="/my-complaints">Track Grievance Status</Link></li>
            <li><Link to="/map">Ward GIS Heatmap</Link></li>
            <li><Link to="/future-scope">AI Escalation & Future Scope</Link></li>
            <li><Link to="/auth">Citizen / Officer Login</Link></li>
          </ul>
        </div>

        {/* Col 3: Municipal SLA Charter */}
        <div className="footer-col">
          <h4 className="footer-heading">Citizen Charter SLAs</h4>
          <div className="sla-badges-grid">
            <div className="sla-card">
              <span className="sla-time">24 Hours</span>
              <span className="sla-desc">Water Main Ruptures & Tree Falls</span>
            </div>
            <div className="sla-card">
              <span className="sla-time">48 Hours</span>
              <span className="sla-desc">Garbage Dumps & Pothole Patching</span>
            </div>
            <div className="sla-card">
              <span className="sla-time">72 Hours</span>
              <span className="sla-desc">Dark Streetlights & Drain De-silting</span>
            </div>
          </div>
        </div>

        {/* Col 4: Contact & Emergency Helplines */}
        <div className="footer-col">
          <h4 className="footer-heading">Nagar Nigam Helplines</h4>
          <div className="footer-contact-info">
            <div className="contact-item">
              <Phone size={16} className="contact-icon" />
              <div>
                <strong>1800-180-2026</strong>
                <span>Toll-Free Control Room (24x7)</span>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={16} className="contact-icon" />
              <div>
                <strong>grievance@nagarnigam.gov.in</strong>
                <span>Official Nodal Desk</span>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={16} className="contact-icon" />
              <div>
                <strong>Nagar Nigam Head Office</strong>
                <span>Civil Lines, Municipal Corporation Complex</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Academic MCA note */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="copyright-text">
            © 2026 NagarConnect. Master of Computer Applications (MCA) Web Development Mini-Project. Built with React & Vite.
          </p>
          <div className="bottom-badges">
            <span className="academic-badge">Academic Prototype</span>
            <Link to="/admin" className="admin-quick-jump">
              Go to Nagar Nigam Admin Portal →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
