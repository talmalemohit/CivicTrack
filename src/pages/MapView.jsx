import React, { useState, useEffect, useRef } from 'react';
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
  Layers, 
  Eye, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  RefreshCw, 
  AlertCircle,
  PlusCircle,
  Maximize2
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { CATEGORIES, WARDS } from '../data/categories';
import './MapView.css';

// Status Pin Generator for Leaflet
const createStatusPin = (status = 'Pending') => {
  let color = '#d97706'; // Pending: Amber
  let letter = 'P';

  if (status === 'In Progress') {
    color = '#2563eb'; // In Progress: Royal Blue
    letter = 'IP';
  } else if (status === 'Resolved') {
    color = '#16a34a'; // Resolved: Green
    letter = '✓';
  } else if (status === 'Rejected') {
    color = '#dc2626'; // Rejected: Red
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

// Controller to smoothly pan map when a complaint is selected
function MapController({ targetCoords, zoom = 15 }) {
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
  const [targetCoords, setTargetCoords] = useState([22.7196, 75.8577]);
  const [sidePanelOpen, setSidePanelOpen] = useState(true);

  // Filter complaints for map markers
  const filteredComplaints = complaints.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (wardFilter !== 'all' && item.wardId !== wardFilter) return false;
    return true;
  });

  // Handle URL param selection
  useEffect(() => {
    if (selectedParamId) {
      const found = complaints.find((c) => c.id === selectedParamId);
      if (found && found.lat && found.lng) {
        setActiveComplaint(found);
        setTargetCoords([found.lat, found.lng]);
      }
    }
  }, [selectedParamId, complaints]);

  const handleSelectComplaint = (complaint) => {
    setActiveComplaint(complaint);
    setTargetCoords([complaint.lat, complaint.lng]);
  };

  return (
    <div className="map-view-page">
      {/* Top Map Control Bar */}
      <div className="map-top-bar">
        <div className="container map-top-bar-content">
          <div className="mtb-title-group">
            <MapPin size={22} className="text-primary" />
            <div>
              <h2>Nagar Nigam Civic GIS Map</h2>
              <span className="mtb-sub">Real-time geo-spatial tracking of complaints across municipal wards</span>
            </div>
          </div>

          <div className="mtb-filters-group">
            {/* Status Filter */}
            <div className="filter-pill-select">
              <span className="fps-label">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="fps-select"
              >
                <option value="all">All ({complaints.length})</option>
                <option value="Pending">Pending Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="filter-pill-select">
              <span className="fps-label">Category:</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="fps-select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* Ward Filter */}
            <div className="filter-pill-select">
              <span className="fps-label">Ward:</span>
              <select
                value={wardFilter}
                onChange={(e) => setWardFilter(e.target.value)}
                className="fps-select"
              >
                {WARDS.map((w) => (
                  <option key={w.id} value={w.id}>{w.name}</option>
                ))}
              </select>
            </div>

            {/* Toggle Side Panel Button */}
            <button
              type="button"
              className="btn btn-secondary btn-sm toggle-list-btn"
              onClick={() => setSidePanelOpen(!sidePanelOpen)}
            >
              <Layers size={14} />
              <span>{sidePanelOpen ? 'Hide List' : 'Show List'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Map Canvas Area */}
      <div className="map-canvas-container">
        {/* Leaflet Map Element */}
        <MapContainer
          center={targetCoords}
          zoom={13}
          scrollWheelZoom={true}
          className="fullscreen-leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapController targetCoords={targetCoords} />

          {/* Render Markers for complaints */}
          {filteredComplaints.map((item) => (
            <Marker
              key={item.id}
              position={[item.lat, item.lng]}
              icon={createStatusPin(item.status)}
              eventHandlers={{
                click: () => {
                  setActiveComplaint(item);
                }
              }}
            >
              <Popup className="civic-map-popup">
                <div className="popup-card-content">
                  <div className="popup-thumb-wrap">
                    <img src={item.imageUrl} alt={item.title} className="popup-thumb" />
                    <span className="popup-cat-pill">{item.categoryLabel}</span>
                  </div>
                  <div className="popup-body">
                    <div className="popup-meta-row">
                      <span className="popup-id">#{item.id}</span>
                      <StatusBadge status={item.status} size="small" />
                    </div>
                    <h4 className="popup-title">{item.title}</h4>
                    <p className="popup-location">
                      <MapPin size={12} className="loc-red" />
                      <span>{item.location}</span>
                    </p>
                    <div className="popup-footer">
                      <span className="popup-date">
                        {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </span>
                      <Link to={`/#${item.id}`} className="popup-view-link">
                        View in Feed →
                      </Link>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend Box floating over map */}
        <div className="map-floating-legend card">
          <div className="legend-title">
            <strong>Map Marker Legend</strong>
          </div>
          <div className="legend-items">
            <div className="legend-item">
              <span className="legend-color-dot dot-amber">P</span>
              <span>Pending Review</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot dot-blue">IP</span>
              <span>In Progress</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot dot-green">✓</span>
              <span>Resolved</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot dot-red">✕</span>
              <span>Rejected</span>
            </div>
          </div>
        </div>

        {/* Side Panel: Complaints List & Details */}
        {sidePanelOpen && (
          <aside className="map-side-panel card">
            <div className="side-panel-header">
              <div className="sph-left">
                <h3>Ward Grievances ({filteredComplaints.length})</h3>
                <span className="sph-sub">Click any item to pan and zoom</span>
              </div>
              <Link to="/register" className="btn btn-accent btn-sm">
                <PlusCircle size={14} />
                <span>Report Issue</span>
              </Link>
            </div>

            <div className="side-panel-list">
              {filteredComplaints.map((item) => {
                const isSelected = activeComplaint?.id === item.id;

                return (
                  <div
                    key={item.id}
                    className={`side-complaint-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectComplaint(item)}
                  >
                    <img src={item.imageUrl} alt={item.title} className="sci-thumb" />
                    <div className="sci-info">
                      <div className="sci-header">
                        <span className="sci-id">#{item.id}</span>
                        <StatusBadge status={item.status} size="small" />
                      </div>
                      <h4 className="sci-title">{item.title}</h4>
                      <div className="sci-location">
                        <MapPin size={11} className="loc-red" />
                        <span>{item.location}</span>
                      </div>
                      <div className="sci-footer">
                        <span className="sci-dept">{item.department}</span>
                        <span className="sci-latlng">{item.lat.toFixed(3)}, {item.lng.toFixed(3)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
