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
  Layers, 
  Eye, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  PlusCircle,
  Building2
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { CATEGORIES, WARDS, PUNE_LOCALITIES } from '../data/categories';
import './MapView.css';

// Status Pin Generator for Leaflet
const createStatusPin = (status = 'Pending') => {
  let color = '#F59E0B'; // Pending: Amber
  let letter = 'P';

  if (status === 'In Progress') {
    color = '#2563EB'; // In Progress: Royal Blue
    letter = 'IP';
  } else if (status === 'Resolved') {
    color = '#10B981'; // Resolved: Green
    letter = '✓';
  } else if (status === 'Rejected') {
    color = '#EF4444'; // Rejected: Red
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
  
  // Center of Pune, Maharashtra
  const [targetCoords, setTargetCoords] = useState([18.5204, 73.8567]);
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
          <span className="legend-item"><span className="legend-dot pending" /> Pending ({complaints.filter(c => c.status === 'Pending').length})</span>
          <span className="legend-item"><span className="legend-dot progress" /> In Progress ({complaints.filter(c => c.status === 'In Progress').length})</span>
          <span className="legend-item"><span className="legend-dot resolved" /> Resolved ({complaints.filter(c => c.status === 'Resolved').length})</span>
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
                <option key={c.id} value={c.id}>{c.label}</option>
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
                <option key={w.id} value={w.id}>{w.name}</option>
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
            </select>
          </div>

          <div className="map-count-indicator">
            <span>Showing <strong>{filteredComplaints.length}</strong> geolocations in Pune</span>
          </div>
        </div>

        {/* Map & List Split */}
        <div className="map-split-view">
          {/* Leaflet Map */}
          <div className="leaflet-fullscreen-container">
            <MapContainer
              center={[18.5204, 73.8567]}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: '620px', width: '100%', borderRadius: '0 0 0 var(--radius-lg)' }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapController targetCoords={targetCoords} />

              {filteredComplaints.map((item) => (
                <Marker
                  key={item.id}
                  position={[item.lat, item.lng]}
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
                        <MapPin size={12} /> {item.location}
                      </p>
                      <div className="popup-meta-row">
                        <span className="popup-cat">{item.categoryLabel}</span>
                        <StatusBadge status={item.status} />
                      </div>
                      <Link to={`/feed#${item.id}`} className="popup-view-btn">
                        View in Feed →
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Side Drawer with Selected Complaint or Ward List */}
          <div className="map-side-panel">
            {activeComplaint ? (
              <div className="selected-complaint-box">
                <div className="sc-header">
                  <span className="sc-id">{activeComplaint.id}</span>
                  <StatusBadge status={activeComplaint.status} />
                </div>

                <div className="sc-img-wrap">
                  <img src={activeComplaint.imageUrl} alt={activeComplaint.title} />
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
                  {activeComplaint.officialRemarks && (
                    <div className="sc-official-note">
                      <strong>PMC Official Remarks:</strong>
                      <p>"{activeComplaint.officialRemarks}"</p>
                    </div>
                  )}
                </div>

                <div className="sc-actions">
                  <Link to={`/feed#${activeComplaint.id}`} className="btn btn-primary btn-block">
                    View Full Feed Post
                  </Link>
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
                <h4>Pune Wards Complaints ({filteredComplaints.length})</h4>
                <p className="sub-lbl">Click any marker or card below to inspect coordinates</p>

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
                        <MapPin size={12} /> {item.location}
                      </span>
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
