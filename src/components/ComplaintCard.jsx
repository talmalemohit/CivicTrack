import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  MapPin, 
  Calendar, 
  User, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  ExternalLink,
  Send,
  Eye,
  X
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import './ComplaintCard.css';

export default function ComplaintCard({ complaint, onSelectOnMap }) {
  const { toggleLike, addComment } = useComplaints();
  const { user, isAdmin } = useAuth();
  
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState(null);

  const handleLike = () => {
    toggleLike(complaint.id);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(complaint.id, commentText);
    setCommentText('');
    setShowComments(true);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.origin + `/feed#${complaint.id}`);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2200);
  };

  const openImageModal = (src) => {
    setModalImageSrc(src);
    setShowImageModal(true);
  };

  const formattedDate = new Date(complaint.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const isResolved = complaint.status === 'Resolved';

  return (
    <article className="complaint-card card" id={complaint.id}>
      {/* Card Header: Citizen Info & Status */}
      <div className="card-header">
        <div className="author-meta">
          <img 
            src={complaint.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
            alt={complaint.author?.name} 
            className="author-avatar"
          />
          <div className="author-details">
            <div className="author-name-row">
              <span className="author-name">{complaint.author?.name}</span>
              <span className="citizen-ward-badge">{complaint.author?.ward || 'Citizen'}</span>
            </div>
            <div className="post-meta-sub">
              <span className="post-date">
                <Calendar size={12} />
                <span>{formattedDate}</span>
              </span>
              <span className="ticket-id-tag">#{complaint.id}</span>
            </div>
          </div>
        </div>

        <div className="header-status-side">
          <StatusBadge status={complaint.status} />
          {complaint.urgency === 'High' && (
            <span className="urgency-chip high">
              <AlertCircle size={11} /> High Priority
            </span>
          )}
        </div>
      </div>

      {/* Main Civic Issue Photo (Instagram Style) */}
      <div className="card-media-wrapper">
        <img 
          src={complaint.imageUrl} 
          alt={complaint.title} 
          className="complaint-image"
          onClick={() => openImageModal(complaint.imageUrl)}
          loading="lazy"
        />
        <button 
          type="button" 
          className="zoom-image-btn"
          onClick={() => openImageModal(complaint.imageUrl)}
          title="Zoom Evidence Photo"
        >
          <Eye size={16} />
        </button>
        <span className="category-overlay-pill">
          {complaint.categoryLabel}
        </span>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <h3 className="complaint-title">{complaint.title}</h3>
        <p className="complaint-desc">{complaint.description}</p>

        {/* Location Info */}
        <div className="complaint-location-box">
          <MapPin size={15} className="location-pin-icon" />
          <span className="location-text">{complaint.location}</span>
          {onSelectOnMap && (
            <button 
              type="button" 
              className="view-map-link"
              onClick={() => onSelectOnMap(complaint)}
            >
              Pin on Map
            </button>
          )}
        </div>

        {/* Official Resolution Box (When Resolved) */}
        {isResolved && (
          <div className="official-resolution-box">
            <div className="resolution-header">
              <div className="res-title-side">
                <ShieldCheck size={18} className="shield-green" />
                <strong>Pune Municipal Corporation Official Resolution</strong>
              </div>
              <span className="verified-badge">Action Verified</span>
            </div>

            <p className="resolution-remarks">
              "{complaint.officialRemarks || 'Grievance redressed by deployed municipal field unit.'}"
            </p>

            <div className="resolution-meta-row">
              <span className="officer-assigned-tag">
                Assigned: {complaint.assignedOfficer || 'Zonal Ward Officer'}
              </span>
              <span className="dept-tag">{complaint.department}</span>
            </div>

            {/* Resolution Photo */}
            {complaint.resolutionPhoto && (
              <div className="resolution-evidence">
                <span className="evidence-title">Resolution Verification Photo:</span>
                <div 
                  className="resolution-thumbnail-wrapper"
                  onClick={() => openImageModal(complaint.resolutionPhoto)}
                >
                  <img 
                    src={complaint.resolutionPhoto} 
                    alt="Resolution evidence" 
                    className="resolution-thumbnail"
                  />
                  <div className="thumbnail-badge">
                    <CheckCircle2 size={13} /> After Repair Proof
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pending / In Progress Remarks (if any) */}
        {!isResolved && complaint.officialRemarks && (
          <div className="in-progress-remarks-box">
            <div className="ip-header">
              <ShieldCheck size={15} />
              <span>PMC Department Official Note:</span>
            </div>
            <p className="ip-text">{complaint.officialRemarks}</p>
          </div>
        )}
      </div>

      {/* Card Interaction Footer (Like, Comment, Share) */}
      <div className="card-social-footer">
        <div className="social-actions-left">
          {/* Like / Upvote */}
          <button 
            type="button" 
            className={`social-action-btn ${complaint.likedByMe ? 'liked' : ''}`}
            onClick={handleLike}
            title="Upvote Civic Grievance"
          >
            <Heart size={18} className={`heart-icon ${complaint.likedByMe ? 'filled' : ''}`} />
            <span className="action-count">{complaint.likesCount || 0}</span>
            <span className="action-label">Upvotes</span>
          </button>

          {/* Comments Toggle */}
          <button 
            type="button" 
            className={`social-action-btn ${showComments ? 'active' : ''}`}
            onClick={() => setShowComments(!showComments)}
            title="Citizen Discussions"
          >
            <MessageSquare size={18} />
            <span className="action-count">{complaint.comments?.length || 0}</span>
            <span className="action-label">Comments</span>
          </button>

          {/* Share */}
          <button 
            type="button" 
            className="social-action-btn"
            onClick={handleShare}
            title="Share Grievance"
          >
            <Share2 size={17} />
            <span className="action-label">Share</span>
          </button>
        </div>

        {copiedToast && (
          <div className="share-toast">
            Grievance link copied to clipboard!
          </div>
        )}
      </div>

      {/* Expandable Comment Section */}
      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {complaint.comments && complaint.comments.length > 0 ? (
              complaint.comments.map((comm) => (
                <div key={comm.id} className={`comment-bubble ${comm.isOfficial ? 'official-comment' : ''}`}>
                  <div className="comment-meta">
                    <span className="comment-author">
                      {comm.author}
                      {comm.isOfficial && (
                        <span className="official-tag">
                          <ShieldCheck size={11} /> Official PMC Response
                        </span>
                      )}
                    </span>
                    <span className="comment-time">
                      {new Date(comm.timestamp).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </span>
                  </div>
                  <p className="comment-body">{comm.text}</p>
                </div>
              ))
            ) : (
              <p className="no-comments-yet">No comments yet. Be the first to share ground feedback.</p>
            )}
          </div>

          {/* Add Comment Input Form */}
          <form className="comment-input-form" onSubmit={handleCommentSubmit}>
            <input 
              type="text" 
              placeholder={isAdmin ? "Add official PMC officer response..." : "Write a comment or ground update..."}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-text-input"
            />
            <button 
              type="submit" 
              className="comment-submit-btn" 
              disabled={!commentText.trim()}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* Lightbox / Zoom Modal */}
      {showImageModal && (
        <div className="image-lightbox-backdrop" onClick={() => setShowImageModal(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="lightbox-close-btn"
              onClick={() => setShowImageModal(false)}
            >
              <X size={22} />
            </button>
            <img src={modalImageSrc} alt="Zoomed view" className="lightbox-image" />
            <div className="lightbox-caption">
              <strong>{complaint.title}</strong>
              <span>Location: {complaint.location}</span>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
