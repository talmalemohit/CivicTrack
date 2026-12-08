
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  MapPin,
  Upload,
  CheckCircle2,
  Crosshair,
  ArrowRight,
  Building2,
  AlertCircle
} from 'lucide-react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents
} from 'react-leaflet';
import L from 'leaflet';

import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, WARDS, PUNE_LOCALITIES } from '../data/categories';
import { DEMO_PRESET_IMAGES } from '../data/initialComplaints';
import './RegisterComplaint.css';

const createPinIcon = (color = '#2563EB') => {
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="
      background-color: ${color};
      width: 32px;
      height: 32px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 2px solid white;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    "><div style="width: 10px; height: 10px; background: white; border-radius: 50%;"></div></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

function LocationPickerMap({ position, onPositionChange }) {
  useMapEvents({
    click(e) {
      onPositionChange(e.latlng.lat, e.latlng.lng);
    }
  });

  return position
    ? <Marker position={position} icon={createPinIcon('#2563EB')} />
    : null;
}

export default function RegisterComplaint() {
  const { addComplaint } = useComplaints();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('roads');
  const [description, setDescription] = useState('');
  const [city] = useState('Pune, Maharashtra');
  const [locality, setLocality] = useState('Baner');
  const [wardId, setWardId] = useState('ward-baner');
  const [exactLocation, setExactLocation] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [imageUrl, setImageUrl] = useState(DEMO_PRESET_IMAGES[0].url);
  const [customImagePreview, setCustomImagePreview] = useState(null);

  const [lat, setLat] = useState(18.5590);
  const [lng, setLng] = useState(73.7868);
  const [geoLocating, setGeoLocating] = useState(false);
  const [geoMsg, setGeoMsg] = useState('Map marker positioned in Baner, Pune.');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handleLocalityChange = (e) => {
    const newLoc = e.target.value;
    setLocality(newLoc);

    const matchedWard = WARDS.find((w) => w.locality === newLoc);

    if (matchedWard) {
      setWardId(matchedWard.id);

      if (matchedWard.lat && matchedWard.lng) {
        setLat(matchedWard.lat);
        setLng(matchedWard.lng);
        setGeoMsg(`Coordinates centered on ${matchedWard.name}`);
      }
    }
  };

  const handleMapPositionChange = (newLat, newLng) => {
    setLat(Number(newLat.toFixed(5)));
    setLng(Number(newLng.toFixed(5)));
    setGeoMsg(`Pin placed at: ${newLat.toFixed(4)}, ${newLng.toFixed(4)}`);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoMsg('Geolocation not supported by browser. Using default Pune coordinates.');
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
      () => {
        setGeoLocating(false);
        setGeoMsg('GPS permission denied. Using central Pune coordinates.');
        setLat(18.5204);
        setLng(73.8567);
      },
      { timeout: 8000 }
    );
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setSubmitError('Image size must be less than 10MB.');
      e.target.value = '';
      return;
    }

    if (!file.type.startsWith('image/')) {
      setSubmitError('Please select a valid image file.');
      e.target.value = '';
      return;
    }

    setSubmitError('');

    const reader = new FileReader();

    reader.onloadend = () => {
      setCustomImagePreview(reader.result);
      setImageUrl(reader.result);
    };

    reader.onerror = () => {
      setSubmitError('Unable to read the selected image.');
    };

    reader.readAsDataURL(file);
  };

  // Submit complaint and wait for actual Supabase response
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const newErrors = {};

    if (!user?.id) {
      setSubmitError('Please login before submitting a complaint.');
      return;
    }

    if (!title.trim()) {
      newErrors.title = 'Please enter a clear complaint title.';
    }

    if (!description.trim() || description.trim().length < 15) {
      newErrors.description = 'Please provide detailed description (at least 15 characters).';
    }

    if (!exactLocation.trim()) {
      newErrors.exactLocation = 'Please enter landmark or street address in Pune.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const selectedWardObj = WARDS.find((w) => w.id === wardId);

      const created = await addComplaint({
        title: title.trim(),
        category,
        description: description.trim(),
        location: `${exactLocation.trim()}, ${locality}, Pune`,
        locality,
        wardId,
        wardName: selectedWardObj ? selectedWardObj.name : '',
        lat,
        lng,
        urgency,
        imageUrl: customImagePreview || imageUrl
      });

      if (!created?.id) {
        throw new Error('Complaint was not saved. Please try again.');
      }

      setSubmittedComplaint(created);
    } catch (error) {
      console.error('Complaint submission failed:', error);

      setSubmitError(
        error?.message || 'Something went wrong while submitting your complaint.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-complaint-page">

      <div className="page-header">
        <div className="header-badge">
          <Building2 size={16} />
          <span>Pune Municipal Corporation Grievance Portal</span>
        </div>

        <h1 className="page-title">Register a Civic Complaint</h1>

        <p className="page-sub">
          Submit local issues directly to the respective PMC zonal engineering department.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="complaint-form card">

        <div className="form-section">
          <h2 className="section-title">
            <span className="section-number">1</span>
            <span>Issue Details</span>
          </h2>

          <div className="form-group">
            <label className="form-label">
              Complaint Title <span className="required">*</span>
            </label>

            <input
              type="text"
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              placeholder="e.g. Hazardous deep pothole on Baner-Pashan Link Road"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Civic Category <span className="required">*</span>
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Urgency Level</label>

              <div className="urgency-selector">
                {['Low', 'Medium', 'High'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`urgency-chip-btn ${lvl.toLowerCase()} ${urgency === lvl ? 'active' : ''}`}
                    onClick={() => setUrgency(lvl)}
                  >
                    {lvl} Priority
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Detailed Description <span className="required">*</span>
            </label>

            <textarea
              className={`form-textarea ${errors.description ? 'is-invalid' : ''}`}
              rows={4}
              placeholder="Provide specific details such as extent of road damage, burst pipe water wastage, duration of garbage accumulation, or hazard risk..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {errors.description && (
              <span className="error-text">{errors.description}</span>
            )}
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">
            <span className="section-number">2</span>
            <span>Location Information (Pune, Maharashtra)</span>
          </h2>

          <div className="form-grid-3">
            <div className="form-group">
              <label className="form-label">City / Jurisdiction</label>

              <input
                type="text"
                className="form-control"
                value={city}
                readOnly
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Area / Locality <span className="required">*</span>
              </label>

              <select
                className="form-select"
                value={locality}
                onChange={handleLocalityChange}
              >
                {PUNE_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Municipal Ward</label>

              <select
                className="form-select"
                value={wardId}
                onChange={(e) => setWardId(e.target.value)}
              >
                {WARDS.filter((w) => w.id !== 'all').map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Exact Location / Landmark / Road Name <span className="required">*</span>
            </label>

            <input
              type="text"
              className={`form-control ${errors.exactLocation ? 'is-invalid' : ''}`}
              placeholder="e.g. Near Balewadi High Street turn, Opp. Axis Bank ATM"
              value={exactLocation}
              onChange={(e) => setExactLocation(e.target.value)}
            />

            {errors.exactLocation && (
              <span className="error-text">{errors.exactLocation}</span>
            )}
          </div>

          <div className="map-picker-wrapper">
            <div className="map-picker-header">
              <div className="map-subhead">
                <MapPin size={16} color="#2563EB" />
                <span>Click on Pune map to pin exact issue location</span>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm geo-btn"
                onClick={handleUseCurrentLocation}
                disabled={geoLocating}
              >
                <Crosshair size={14} />
                <span>
                  {geoLocating ? 'Acquiring GPS...' : 'Use My GPS Location'}
                </span>
              </button>
            </div>

            <div className="leaflet-picker-box">
              <MapContainer
                center={[lat, lng]}
                zoom={14}
                scrollWheelZoom={false}
                style={{
                  height: '260px',
                  width: '100%',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <LocationPickerMap
                  position={[lat, lng]}
                  onPositionChange={handleMapPositionChange}
                />
              </MapContainer>
            </div>

            <div className="geo-status-indicator">
              <span>{geoMsg}</span>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">
            <span className="section-number">3</span>
            <span>Upload Photographic Evidence</span>
          </h2>

          <div className="photo-upload-container">
            <div className="photo-preview-box">
              <img
                src={customImagePreview || imageUrl}
                alt="Selected evidence preview"
                className="preview-img"
              />
              <span className="preview-tag">Image Preview</span>
            </div>

            <div className="photo-options-side">
              <div className="file-upload-dropzone">
                <input
                  type="file"
                  id="evidence-file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="file-hidden-input"
                />

                <label htmlFor="evidence-file" className="file-upload-label">
                  <Upload size={22} color="#2563EB" />
                  <span>Choose Photo from Device</span>
                  <small>PNG, JPG, WebP up to 10MB</small>
                </label>
              </div>

              <div className="sample-presets-block">
                <span className="presets-label">Or select a realistic demo photo:</span>

                <div className="presets-grid">
                  {DEMO_PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`preset-btn ${imageUrl === preset.url && !customImagePreview ? 'active' : ''}`}
                      onClick={() => {
                        setCustomImagePreview(null);
                        setImageUrl(preset.url);
                        setSubmitError('');
                      }}
                    >
                      <img src={preset.url} alt={preset.label} />
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {submitError && (
          <div
            className="alert-error-box"
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              marginBottom: '16px',
              borderRadius: '8px',
              background: '#fef2f2',
              color: '#b91c1c',
              border: '1px solid #fecaca'
            }}
          >
            <AlertCircle size={18} />
            <span>{submitError}</span>
          </div>
        )}

        <div className="form-submit-row">
          <button
            type="submit"
            className="btn btn-primary btn-lg submit-complaint-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span>Saving Complaint...</span>
            ) : (
              <>
                <PlusCircle size={20} />
                <span>Submit Grievance to PMC</span>
              </>
            )}
          </button>

          <span className="submit-note">
            Complaints are logged under the Maharashtra Right to Public Services Act with 48hr SLA.
          </span>
        </div>
      </form>

      {submittedComplaint && (
        <div className="modal-backdrop">
          <div className="success-modal-card card">
            <div className="success-icon-badge">
              <CheckCircle2 size={40} color="#10B981" />
            </div>

            <h3 className="success-modal-title">
              Complaint Successfully Registered!
            </h3>

            <p className="success-modal-desc">
              Your grievance has been saved successfully in CiviTrack.
            </p>

            <div className="success-details-box">
              <div className="ticket-id-large">
                <span className="lbl">Complaint Token ID:</span>
                <strong>{submittedComplaint.id}</strong>
              </div>

              <div className="ticket-row">
                <span>Category:</span>
                <strong>{submittedComplaint.categoryLabel}</strong>
              </div>

              <div className="ticket-row">
                <span>Assigned Department:</span>
                <strong>{submittedComplaint.department}</strong>
              </div>

              <div className="ticket-row">
                <span>Location:</span>
                <strong>{submittedComplaint.location}</strong>
              </div>

              <div className="ticket-row">
                <span>Status:</span>
                <strong>Pending</strong>
              </div>
            </div>

            <div className="success-actions-row">
              <Link to="/my-complaints" className="btn btn-primary">
                <span>Track in My Complaints</span>
                <ArrowRight size={16} />
              </Link>

              <Link to="/feed" className="btn btn-outline">
                <span>View Public Feed</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}