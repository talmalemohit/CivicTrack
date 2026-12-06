
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import {
  MapPin,
  Filter,
  Clock,
  Building2,
  LocateFixed,
  Navigation
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { CATEGORIES, WARDS } from '../data/categories';
import './MapView.css';

// Check whether complaint coordinates are valid
const hasValidCoordinates = (lat, lng) => {
  return (
    lat !== null &&
    lat !== undefined &&
    lng !== null &&
    lng !== undefined &&
    lat !== '' &&
    lng !== '' &&
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng)) &&
    Number(lat) >= -90 &&
    Number(lat) <= 90 &&
    Number(lng) >= -180 &&
    Number(lng) <= 180
  );
};

// Status Pin Generator for Leaflet
const createStatusPin = (status = 'Pending') => {
  let color = '#F59E0B';
  let letter = 'P';

  if (status === 'In Progress') {
    color = '#2563EB';
    letter = 'IP';
  } else if (status === 'Resolved') {
    color = '#10B981';
    letter = '✓';
  } else if (status === 'Rejected') {
    color = '#EF4444';
    letter = '✕';
  }

  return L.divIcon({
    className: 'leaflet-civic-pin',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid #ffffff;
        box-shadow: 0 4px 10px rgba(15, 23, 42, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="
          transform: rotate(45deg);
          color: white;
          font-weight: 800;
          font-size: 11px;
          line-height: 1;
        ">${letter}</span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

// Blue current GPS location marker
const currentLocationIcon = L.divIcon({
  className: 'gps-location-marker',
  html: `
    <div style="
      width: 22px;
      height: 22px;
      background: #2563EB;
      border: 4px solid white;
      border-radius: 50%;
      box-shadow: 0 0 0 8px rgba(37, 99, 235, 0.20),
                  0 2px 10px rgba(0,0,0,0.35);
    "></div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

// Controller to smoothly move map
function MapController({ targetCoords, zoom = 14 }) {
  const map = useMap();

  useEffect(() => {
    if (targetCoords) {
      map.flyTo(targetCoords, zoom, {
        duration: 1.2,
        easeLinearity: 0.25
      });
    }
  }, [targetCoords, zoom, map]);

  return null;
}

export default function MapView() {
  const { complaints } = useComplaints();
  const [searchParams] = useSearchParams();
  const selectedParamId = searchParams.get('id');

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [wardFilter, setWardFilter] = useState('all');
  const [activeComplaint, setActiveComplaint] = useState(null);

  const [targetCoords, setTargetCoords] = useState([18.5204, 73.8567]);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  // Get current GPS location
  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setCurrentLocation({
          lat,
          lng,
          accuracy: position.coords.accuracy
        });

        setTargetCoords([lat, lng]);
        setActiveComplaint(null);
        setIsLocating(false);
      },
      (error) => {
        let message = 'Unable to detect your current location.';

        if (error.code === 1) {
          message = 'Location permission denied. Please allow location access in your browser.';
        } else if (error.code === 2) {
          message = 'Your current location is unavailable. Please check GPS or internet.';
        } else if (error.code === 3) {
          message = 'Location request timed out. Please try again.';
        }

        setLocationError(message);
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  // Automatically try to detect location when map opens
  useEffect(() => {
    handleGetCurrentLocation();
  }, []);

  // Filter complaints for map markers
  const filteredComplaints = complaints.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (wardFilter !== 'all' && item.wardId !== wardFilter) return false;
    return true;
  });

  // Only complaints with valid coordinates can appear on map
  const mappedComplaints = filteredComplaints.filter((item) =>
    hasValidCoordinates(item.lat, item.lng)
  );

  // Handle URL param selection
  useEffect(() => {
    if (selectedParamId) {
      const found = complaints.find((c) => c.id === selectedParamId);

      if (found) {
        setActiveComplaint(found);

        if (hasValidCoordinates(found.lat, found.lng)) {
          setTargetCoords([Number(found.lat), Number(found.lng)]);
        }
      }
    }
  }, [selectedParamId, complaints]);

  const handleSelectComplaint = (complaint) => {
    setActiveComplaint(complaint);

    if (hasValidCoordinates(complaint.lat, complaint.lng)) {
      setTargetCoords([
        Number(complaint.lat),
        Number(complaint.lng)
      ]);
    }
  };

  // Google Maps directions for selected complaint
  const directionsUrl = activeComplaint &&
    hasValidCoordinates(activeComplaint.lat, activeComplaint.lng)
    ? `https://www.google.com/maps/dir/?api=1&destination=${Number(activeComplaint.lat)},${Number(activeComplaint.lng)}`
    : null;

  return (
    <div className="map-view-page">

      {/* Map Control Header */}
      <div className="map-header-bar">
        <div className="map-title-group">
          <div className="map-badge">
            <Building2 size={15} />
            <span>Pune Municipal Corporation GIS Ward Portal</span>
          </div>

          <h1>Interactive Civic Complaint Map</h1>
        </div>

        <div className="map-legend-row">
          <span className="legend-item">
            <span className="legend-dot pending" />
            Pending ({complaints.filter(c => c.status === 'Pending').length})
          </span>

          <span className="legend-item">
            <span className="legend-dot progress" />
            In Progress ({complaints.filter(c => c.status === 'In Progress').length})
          </span>

          <span className="legend-item">
            <span className="legend-dot resolved" />
            Resolved ({complaints.filter(c => c.status === 'Resolved').length})
          </span>
        </div>
      </div>

      {/* Main Map + Side Panel Container */}
      <div className="map-main-wrapper card">

        {/* Filter Bar above Map */}
        <div className="map-filters-strip">

          <div className="filter-select-group">
            <Filter size={15} className="f-icon" />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="map-select"
            >
              <option value="all">All Categories</option>

              {CATEGORIES.filter(c => c.id !== 'all').map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select-group">
            <MapPin size={15} className="f-icon" />

            <select
              value={wardFilter}
              onChange={(e) => setWardFilter(e.target.value)}
              className="map-select"
            >
              <option value="all">All Pune Wards</option>

              {WARDS.filter(w => w.id !== 'all').map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select-group">
            <Clock size={15} className="f-icon" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="map-select"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="map-count-indicator">
            <span>
              Showing <strong>{mappedComplaints.length}</strong> geolocations in Pune
            </span>
          </div>
        </div>

        {/* GPS Error Message */}
        {locationError && (
          <div className="gps-error-message" role="alert">
            {locationError}
          </div>
        )}

        {/* Map & List Split */}
        <div className="map-split-view">

          {/* Leaflet Map */}
          <div className="leaflet-fullscreen-container">

            <div className="map-gps-control">
              <button
                type="button"
                className="map-gps-button"
                onClick={handleGetCurrentLocation}
                disabled={isLocating}
                title="Find my current location"
              >
                <LocateFixed size={17} />
                {isLocating ? 'Locating...' : 'Current Location'}
              </button>
            </div>

            <MapContainer
              center={[18.5204, 73.8567]}
              zoom={13}
              scrollWheelZoom={true}
              style={{
                height: '620px',
                width: '100%',
                borderRadius: '0 0 0 var(--radius-lg)'
              }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController targetCoords={targetCoords} />

              {/* Current GPS Location Marker */}
              {currentLocation && (
                <Marker
                  position={[
                    currentLocation.lat,
                    currentLocation.lng
                  ]}
                  icon={currentLocationIcon}
                  zIndexOffset={1000}
                >
                  <Popup>
                    <div className="leaflet-popup-card">
                      <h4 className="popup-title">Your Current Location</h4>
                      <p className="popup-location">
                        <MapPin size={12} />
                        GPS location detected
                      </p>
                      <p>
                        Accuracy: approximately {Math.round(currentLocation.accuracy)} metres
                      </p>
                    </div>
                  </Popup>
                </Marker>
              )}

              {/* Complaint Markers */}
              {mappedComplaints.map((item) => (
                <Marker
                  key={item.id}
                  position={[
                    Number(item.lat),
                    Number(item.lng)
                  ]}
                  icon={createStatusPin(item.status)}
                  eventHandlers={{
                    click: () => setActiveComplaint(item)
                  }}
                >
                  <Popup>
                    <div className="leaflet-popup-card">
                      <span className="popup-token">{item.id}</span>

                      <h4 className="popup-title">{item.title}</h4>

                      <p className="popup-location">
                        <MapPin size={12} />
                        {item.location}
                      </p>

                      <div className="popup-meta-row">
                        <span className="popup-cat">
                          {item.categoryLabel}
                        </span>

                        <StatusBadge status={item.status} />
                      </div>

                      <Link
                        to={`/feed#${item.id}`}
                        className="popup-view-btn"
                      >
                        View in Feed →
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Side Drawer */}
          <div className="map-side-panel">

            {activeComplaint ? (
              <div className="selected-complaint-box">

                <div className="sc-header">
                  <span className="sc-id">{activeComplaint.id}</span>
                  <StatusBadge status={activeComplaint.status} />
                </div>

                <div className="sc-img-wrap">
                  <img
                    src={activeComplaint.imageUrl}
                    alt={activeComplaint.title}
                  />
                </div>

                <h3 className="sc-title">{activeComplaint.title}</h3>

                <p className="sc-desc">{activeComplaint.description}</p>

                <div className="sc-meta-list">

                  <div className="sc-meta-item">
                    <span className="sc-lbl">Location:</span>
                    <span>{activeComplaint.location}</span>
                  </div>

                  <div className="sc-meta-item">
                    <span className="sc-lbl">Category:</span>
                    <span>{activeComplaint.categoryLabel}</span>
                  </div>

                  <div className="sc-meta-item">
                    <span className="sc-lbl">Assigned:</span>
                    <span>{activeComplaint.department}</span>
                  </div>

                  {hasValidCoordinates(activeComplaint.lat, activeComplaint.lng) && (
                    <div className="sc-meta-item">
                      <span className="sc-lbl">Coordinates:</span>
                      <span>
                        {Number(activeComplaint.lat).toFixed(6)},
                        {' '}
                        {Number(activeComplaint.lng).toFixed(6)}
                      </span>
                    </div>
                  )}

                  {activeComplaint.officialRemarks && (
                    <div className="sc-official-note">
                      <strong>PMC Official Remarks:</strong>
                      <p>"{activeComplaint.officialRemarks}"</p>
                    </div>
                  )}
                </div>

                <div className="sc-actions">

                  <Link
                    to={`/feed#${activeComplaint.id}`}
                    className="btn btn-primary btn-block"
                  >
                    View Full Feed Post
                  </Link>

                  {directionsUrl && (
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-block"
                    >
                      <Navigation size={16} />
                      Get Google Maps Directions
                    </a>
                  )}

                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={() => setActiveComplaint(null)}
                  >
                    Back to Pune List
                  </button>

                </div>
              </div>
            ) : (
              <div className="map-items-list">

                <h4>
                  Pune Wards Complaints ({filteredComplaints.length})
                </h4>

                <p className="sub-lbl">
                  Click any marker or card below to inspect coordinates
                </p>

                <div className="items-scroll-list">

                  {filteredComplaints.map((item) => (
                    <div
                      key={item.id}
                      className="map-mini-card"
                      onClick={() => handleSelectComplaint(item)}
                    >
                      <div className="mini-card-top">
                        <span className="mini-id">{item.id}</span>
                        <StatusBadge status={item.status} />
                      </div>

                      <h5>{item.title}</h5>

                      <span className="mini-loc">
                        <MapPin size={12} />
                        {item.location}
                      </span>

                      {!hasValidCoordinates(item.lat, item.lng) && (
                        <small className="missing-coordinates">
                          Location coordinates unavailable
                        </small>
                      )}
                    </div>
                  ))}

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
