import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  PlusCircle, 
  MapPin, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Crosshair, 
  Camera, 
  ArrowRight, 
  FileText, 
  ShieldCheck,
  Sparkles,
  Info
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, WARDS } from '../data/categories';
import { DEMO_PRESET_IMAGES } from '../data/initialComplaints';
import './RegisterComplaint.css';

// Custom Marker Icon for Leaflet
const createPinIcon = (color = '#ef4444') => {
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="
      background-color: ${color};
      width: 30px;
      height: 30px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 2px solid white;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    "><div style="width: 9px; height: 9px; background: white; border-radius: 50%;"></div></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

// Component to handle map clicks and move marker
function LocationPickerMap({ position, onPositionChange }) {
  useMapEvents({
    click(e) {
      onPositionChange(e.latlng.lat, e.latlng.lng);
    }
  });

  return position ? <Marker position={position} icon={createPinIcon('#2563eb')} /> : null;
}

export default function RegisterComplaint() {
  const { addComplaint } = useComplaints();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('roads');
  const [description, setDescription] = useState('');
  const [wardId, setWardId] = useState('ward-12');
  const [landmark, setLandmark] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [imageUrl, setImageUrl] = useState(DEMO_PRESET_IMAGES[0].url);
  const [customImagePreview, setCustomImagePreview] = useState(null);
  
  // Coordinates State (default centered near central municipal zone)
  const [lat, setLat] = useState(22.7196);
  const [lng, setLng] = useState(75.8577);
  const [geoLocating, setGeoLocating] = useState(false);
  const [geoMsg, setGeoMsg] = useState('');

  // Validation & Submission States
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  // Handle Map Pin placement
  const handleMapPositionChange = (newLat, newLng) => {
    setLat(Number(newLat.toFixed(5)));
    setLng(Number(newLng.toFixed(5)));
    setGeoMsg(`Pin updated: ${newLat.toFixed(4)}, ${newLng.toFixed(4)}`);
  };

  // HTML5 Geolocation
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoMsg('Geolocation not supported by browser. Coordinates set to Ward 12 center.');
      return;
    }
    setGeoLocating(true);
    setGeoMsg('Acquiring high-accuracy GPS coordinates...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const curLat = Number(pos.coords.latitude.toFixed(5));
        const curLng = Number(pos.coords.longitude.toFixed(5));
        setLat(curLat);
        setLng(curLng);
        setGeoLocating(false);
        setGeoMsg(`GPS Acquired: ${curLat}, ${curLng}`);
      },
      (err) => {
        // Fallback for permissions denied or localhost mock
        setGeoLocating(false);
        setGeoMsg('GPS permission denied. Using Ward Central Headquarters coordinates.');
        setLat(22.7196);
        setLng(75.8577);
      },
      { timeout: 7000 }
    );
  };

  // Handle File Upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImagePreview(reader.result);
        setImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Select Preset Image
  const handlePresetSelect = (preset) => {
    setImageUrl(preset.url);
    setCustomImagePreview(null);
    if (preset.category) {
      setCategory(preset.category);
    }
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};
    if (!title.trim() || title.trim().length < 6) {
      newErrors.title = 'Please provide a clear title (at least 6 characters).';
    }
    if (!description.trim() || description.trim().length < 15) {
      newErrors.description = 'Please describe the civic issue in detail (at least 15 characters).';
    }
    if (!landmark.trim()) {
      newErrors.landmark = 'Please enter a landmark or street address for field workers.';
    }
    if (!imageUrl) {
      newErrors.image = 'An issue photograph is required as proof of civic grievance.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const selectedWardObj = WARDS.find((w) => w.id === wardId) || WARDS[1];
    const fullLocation = `${landmark}, ${selectedWardObj.name}`;

    setTimeout(() => {
      const newComplaint = addComplaint({
        title: title.trim(),
        category,
        description: description.trim(),
        wardId,
        wardName: selectedWardObj.name,
        location: fullLocation,
        urgency,
        lat,
        lng,
        imageUrl
      });

      setIsSubmitting(false);
      setSubmittedComplaint(newComplaint);
    }, 600);
  };

  return (
    <div className="register-complaint-page">
      {/* Page Header */}
      <div className="register-header-banner">
        <div className="container">
          <div className="rhb-content">
            <span className="rhb-tag">FORM 1-A • CIVIC GRIEVANCE REDRESSAL</span>
            <h1>Lodge a Civic Complaint</h1>
            <p>
              Submit geo-tagged evidence of municipal infrastructure problems directly to the relevant Nagar Nigam engineering division.
            </p>
          </div>
        </div>
      </div>

      <div className="container register-main-container">
        {/* SUCCESS CONFIRMATION MODAL / SCREEN */}
        {submittedComplaint ? (
          <div className="submission-success-card card fade-in">
            <div className="success-icon-badge">
              <CheckCircle2 size={54} className="text-green" />
            </div>

            <span className="success-tag">GRIEVANCE TICKET GENERATED</span>
            <h2 className="success-title">Complaint Successfully Lodged!</h2>
            
            <p className="success-subtitle">
              Your grievance has been registered with Nagar Nigam Central Control Room. Work order SLA timer of 48 hours is now active.
            </p>

            {/* Ticket Card Details */}
            <div className="ticket-summary-box">
              <div className="ts-row">
                <span className="ts-label">Complaint Reference ID</span>
                <span className="ts-value token-id">{submittedComplaint.id}</span>
              </div>
              <div className="ts-row">
                <span className="ts-label">Civic Issue Title</span>
                <span className="ts-value">{submittedComplaint.title}</span>
              </div>
              <div className="ts-row">
                <span className="ts-label">Assigned Department</span>
                <span className="ts-value">{submittedComplaint.department}</span>
              </div>
              <div className="ts-row">
                <span className="ts-label">Locality & Landmark</span>
                <span className="ts-value">{submittedComplaint.location}</span>
              </div>
              <div className="ts-row">
                <span className="ts-label">Initial Status</span>
                <span className="ts-value status-pending-text">Pending Division Review</span>
              </div>
            </div>

            <div className="success-next-steps">
              <h4>What happens next?</h4>
              <ul>
                <li>Junior Engineer (JE) will perform site inspection within 24 hours.</li>
                <li>You can track ground updates and view officer remarks under <strong>My Complaints</strong>.</li>
                <li>Neighboring citizens in your ward can upvote this issue to raise urgency.</li>
              </ul>
            </div>

            <div className="success-actions-row">
              <Link to="/my-complaints" className="btn btn-primary btn-lg">
                <FileText size={18} />
                <span>Track in My Complaints</span>
              </Link>
              <Link to="/" className="btn btn-secondary btn-lg">
                <span>View on Public Feed</span>
              </Link>
              <button 
                type="button" 
                className="btn btn-outline-primary btn-lg"
                onClick={() => {
                  setSubmittedComplaint(null);
                  setTitle('');
                  setDescription('');
                  setLandmark('');
                  setErrors({});
                }}
              >
                Lodge Another Issue
              </button>
            </div>
          </div>
        ) : (
          /* FORM SUBMISSION INTERFACE */
          <div className="register-layout-grid">
            {/* Form Column */}
            <div className="form-column">
              <form onSubmit={handleSubmit} className="complaint-form card">
                {/* Section 1: Complaint Details */}
                <div className="form-section">
                  <div className="section-header">
                    <span className="section-number">1</span>
                    <div>
                      <h3 className="section-heading">Issue Title & Category</h3>
                      <p className="section-sub">Summarize the civic defect clearly</p>
                    </div>
                  </div>

                  {/* Title */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-title">
                      Complaint Title <span className="req">*</span>
                    </label>
                    <input
                      id="comp-title"
                      type="text"
                      className={`form-input ${errors.title ? 'input-error' : ''}`}
                      placeholder="e.g. Hazardous deep pothole near Metro Pillar 140"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                    {errors.title && <span className="error-text">{errors.title}</span>}
                  </div>

                  {/* Category Selector Grid */}
                  <div className="form-group">
                    <label className="form-label">
                      Select Civic Category <span className="req">*</span>
                    </label>
                    <div className="category-select-grid">
                      {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`category-select-btn ${category === cat.id ? 'selected' : ''}`}
                          onClick={() => setCategory(cat.id)}
                        >
                          <span className="cat-name">{cat.label}</span>
                          <span className="cat-dept">{cat.department}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="comp-desc">
                      Detailed Description <span className="req">*</span>
                    </label>
                    <textarea
                      id="comp-desc"
                      rows={4}
                      className={`form-textarea ${errors.description ? 'input-error' : ''}`}
                      placeholder="Provide specific details such as depth of pothole, duration of garbage pile, or safety hazard to residents..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                    {errors.description && <span className="error-text">{errors.description}</span>}
                  </div>

                  {/* Urgency Level */}
                  <div className="form-group">
                    <label className="form-label">Priority / Urgency Level</label>
                    <div className="urgency-selector-row">
                      {['Low', 'Medium', 'High'].map((lvl) => (
                        <label key={lvl} className={`urgency-option ${urgency === lvl ? 'checked ' + lvl.toLowerCase() : ''}`}>
                          <input
                            type="radio"
                            name="urgency"
                            value={lvl}
                            checked={urgency === lvl}
                            onChange={(e) => setUrgency(e.target.value)}
                          />
                          <span>{lvl} Priority</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 2: Evidence Photo */}
                <div className="form-section">
                  <div className="section-header">
                    <span className="section-number">2</span>
                    <div>
                      <h3 className="section-heading">Photographic Evidence</h3>
                      <p className="section-sub">Required by Nagar Nigam for verification</p>
                    </div>
                  </div>

                  {/* Demo Preset Selector Buttons */}
                  <div className="demo-presets-container">
                    <span className="preset-label">
                      <Sparkles size={14} className="text-amber" />
                      <strong>Quick Demo Test Images (Click to use):</strong>
                    </span>
                    <div className="preset-chips-row">
                      {DEMO_PRESET_IMAGES.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className={`preset-chip-btn ${imageUrl === preset.url ? 'active' : ''}`}
                          onClick={() => handlePresetSelect(preset)}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Image Preview Box */}
                  <div className="image-preview-card">
                    {imageUrl ? (
                      <div className="preview-img-wrapper">
                        <img src={imageUrl} alt="Complaint preview" className="preview-img" />
                        <div className="preview-badge">Evidence Selected</div>
                      </div>
                    ) : (
                      <div className="empty-upload-placeholder">
                        <Camera size={40} className="text-muted" />
                        <span>No image selected</span>
                      </div>
                    )}

                    {/* Local File Input */}
                    <div className="upload-controls">
                      <label className="file-upload-label btn btn-secondary btn-sm">
                        <Upload size={14} />
                        <span>Upload Custom Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />
                      </label>
                      <span className="upload-hint">Supports JPG, PNG up to 10MB</span>
                    </div>
                  </div>
                  {errors.image && <span className="error-text">{errors.image}</span>}
                </div>

                {/* Section 3: Location & Interactive Map */}
                <div className="form-section">
                  <div className="section-header">
                    <span className="section-number">3</span>
                    <div>
                      <h3 className="section-heading">Location & Geo-Tagging</h3>
                      <p className="section-sub">Click on map or use GPS button to place marker</p>
                    </div>
                  </div>

                  <div className="location-inputs-grid">
                    {/* Ward Selector */}
                    <div className="form-group">
                      <label className="form-label">Municipal Ward</label>
                      <select
                        value={wardId}
                        onChange={(e) => setWardId(e.target.value)}
                        className="form-select"
                      >
                        {WARDS.filter((w) => w.id !== 'all').map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.name} ({w.zone})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Landmark / Street */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="landmark">
                        Specific Landmark or Street <span className="req">*</span>
                      </label>
                      <input
                        id="landmark"
                        type="text"
                        className={`form-input ${errors.landmark ? 'input-error' : ''}`}
                        placeholder="e.g. Opposite State Bank ATM, Street No. 3"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                      />
                      {errors.landmark && <span className="error-text">{errors.landmark}</span>}
                    </div>
                  </div>

                  {/* GPS & Map Toolbar */}
                  <div className="map-toolbar-row">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm gps-btn"
                      onClick={handleUseCurrentLocation}
                      disabled={geoLocating}
                    >
                      <Crosshair size={15} />
                      <span>{geoLocating ? 'Detecting GPS...' : 'Use Current Device Location'}</span>
                    </button>
                    {geoMsg && <span className="geo-status-msg">{geoMsg}</span>}
                  </div>

                  {/* Leaflet Interactive Map */}
                  <div className="picker-map-wrapper">
                    <MapContainer
                      center={[lat, lng]}
                      zoom={14}
                      scrollWheelZoom={false}
                      className="leaflet-picker-map"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <LocationPickerMap
                        position={[lat, lng]}
                        onPositionChange={handleMapPositionChange}
                      />
                    </MapContainer>
                    <div className="map-instruction-overlay">
                      <MapPin size={12} />
                      <span>Click anywhere on the map to re-pin issue location</span>
                    </div>
                  </div>

                  <div className="coords-readout">
                    <span>Selected Coordinates: </span>
                    <code>Latitude: {lat} | Longitude: {lng}</code>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="form-submit-footer">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg submit-complaint-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="submit-spinner" />
                        <span>Registering Grievance...</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle size={18} />
                        <span>Submit Complaint to Nagar Nigam</span>
                      </>
                    )}
                  </button>
                  <p className="privacy-note">
                    By submitting, you certify that this issue exists within municipal jurisdiction. A valid reference ticket will be issued.
                  </p>
                </div>
              </form>
            </div>

            {/* Right Guide Column */}
            <aside className="guide-column">
              <div className="guide-card card">
                <div className="guide-header">
                  <ShieldCheck size={20} className="text-green" />
                  <h4>Filing Guidelines</h4>
                </div>
                <ul className="guide-list">
                  <li>
                    <strong>Clear Photograph:</strong> Capture the defect in daylight if possible so workers can evaluate equipment needed.
                  </li>
                  <li>
                    <strong>Specific Landmark:</strong> Mention house numbers, shop boards, or electric poles for rapid spot identification.
                  </li>
                  <li>
                    <strong>Check Duplicate:</strong> Look at the <strong>Home Feed</strong> first. If someone already reported it, simply upvote it to avoid redundant tickets.
                  </li>
                </ul>
              </div>

              <div className="guide-card card emergency-guide">
                <div className="guide-header">
                  <AlertCircle size={20} className="text-amber" />
                  <h4>Emergency Situations</h4>
                </div>
                <p className="emergency-text">
                  For immediate hazards like high-voltage electric wire snaps or major road cave-ins, call the 24x7 control room directly:
                </p>
                <div className="emergency-phone-box">
                  <strong>1800-180-2026</strong>
                  <span>Toll-Free Control Room</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
