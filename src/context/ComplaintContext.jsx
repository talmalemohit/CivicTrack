
import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_COMPLAINTS } from '../data/initialComplaints';
import { CATEGORIES } from '../data/categories';
import { useAuth } from './AuthContext';

const ComplaintContext = createContext();

const STORAGE_KEY = 'nagarconnect_complaints_pune_v2';

export function ComplaintProvider({ children }) {
  const { user } = useAuth();

  const [complaints, setComplaints] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load complaints from localStorage', e);
    }
    return INITIAL_COMPLAINTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch (e) {
      console.error('Failed to save complaints to localStorage', e);
    }
  }, [complaints]);

  // Add a new citizen complaint
  const addComplaint = (formData) => {
    const categoryObj = CATEGORIES.find((c) => c.id === formData.category) || {};
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `PMC-2026-${randomNum}`;

    // Safely store actual coordinates without fake default locations
    const latitude =
      formData.lat !== null &&
      formData.lat !== undefined &&
      formData.lat !== ''
        ? Number(formData.lat)
        : null;

    const longitude =
      formData.lng !== null &&
      formData.lng !== undefined &&
      formData.lng !== ''
        ? Number(formData.lng)
        : null;

    const newComplaint = {
      id: newId,
      title: formData.title,
      category: formData.category,
      categoryLabel: categoryObj.label || 'Civic Issue',
      department: categoryObj.department || 'General Municipal Administration (PMC)',
      assignedOfficer: 'Pending Officer Assignment',
      description: formData.description,
      location: formData.location || `${formData.locality || 'Baner'}, Pune, Maharashtra`,
      locality: formData.locality || 'Baner',
      wardId: formData.wardId || 'ward-baner',

      // Actual GPS or manually selected map coordinates
      lat: Number.isFinite(latitude) ? latitude : null,
      lng: Number.isFinite(longitude) ? longitude : null,

      status: 'Pending',
      urgency: formData.urgency || 'Medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: {
        name: user?.name || 'Aditya Patil',
        email: user?.email || 'aditya.patil@example.com',
        avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        ward: formData.wardName || 'Ward 14 – Baner & Balewadi'
      },
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
      likesCount: 1,
      likedByMe: true,
      comments: [
        {
          id: `c-init-${Date.now()}`,
          author: 'Pune Municipal Corporation Helpdesk',
          isOfficial: true,
          text: `Grievance registered under token ${newId}. SLA timer initiated for 48 hours response.`,
          timestamp: new Date().toISOString()
        }
      ],
      timeline: [
        {
          step: 'Complaint Registered',
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
          note: 'Civic grievance successfully registered with geotagged coordinates and digital evidence.',
          done: true
        },
        {
          step: 'Assigned to Ward Junior Engineer',
          date: 'Pending',
          note: 'Awaiting routing to nodal officer by Pune Municipal Corporation control room.',
          done: false
        },
        {
          step: 'Field Inspection & Verification',
          date: 'Pending',
          note: 'On-site assessment by municipal crew.',
          done: false
        },
        {
          step: 'Resolution & Corrective Action',
          date: 'Pending',
          note: 'Groundwork execution by deployed machinery.',
          done: false
        },
        {
          step: 'Closure & Citizen Verification',
          date: 'Pending',
          note: 'Supervisory sign-off and photographic proof.',
          done: false
        }
      ],
      officialRemarks: null,
      resolutionPhoto: null
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    return newComplaint;
  };

  // Update complaint status (Admin / Officer action)
  const updateComplaintStatus = (id, newStatus, remarks = '', resolutionPhoto = null) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const nowFormatted = new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

        let updatedTimeline = item.timeline.map((step) => ({ ...step }));

        if (newStatus === 'In Progress') {
          if (updatedTimeline[1]) {
            updatedTimeline[1].done = true;
            if (updatedTimeline[1].date === 'Pending') updatedTimeline[1].date = nowFormatted;
          }
          if (updatedTimeline[2]) {
            updatedTimeline[2].done = true;
            if (updatedTimeline[2].date === 'Pending') updatedTimeline[2].date = nowFormatted;
          }
        } else if (newStatus === 'Resolved') {
          updatedTimeline = updatedTimeline.map((step) => ({
            ...step,
            done: true,
            date: step.date === 'Pending' ? nowFormatted : step.date
          }));
        } else if (newStatus === 'Rejected') {
          updatedTimeline.push({
            step: 'Grievance Rejected / Closed',
            date: nowFormatted,
            note: remarks || 'Grievance outside municipal jurisdiction or duplicate submission.',
            done: true
          });
        }

        return {
          ...item,
          status: newStatus,
          officialRemarks: remarks || item.officialRemarks,
          resolutionPhoto: resolutionPhoto !== null ? resolutionPhoto : item.resolutionPhoto,
          updatedAt: new Date().toISOString(),
          timeline: updatedTimeline
        };
      })
    );
  };

  // Assign department and officer (Admin action)
  const assignDepartment = (id, departmentName, officerName) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const nowFormatted = new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

        const updatedTimeline = item.timeline.map((step, idx) => {
          if (idx === 1) {
            return {
              ...step,
              done: true,
              date: nowFormatted,
              note: `Routed to ${departmentName} – Designated Incharge: ${officerName}`
            };
          }
          return step;
        });

        return {
          ...item,
          department: departmentName,
          assignedOfficer: officerName,
          timeline: updatedTimeline,
          updatedAt: new Date().toISOString()
        };
      })
    );
  };

  // Toggle Like on a complaint
  const toggleLike = (id) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const liked = !!item.likedByMe;
        return {
          ...item,
          likedByMe: !liked,
          likesCount: liked ? Math.max(0, item.likesCount - 1) : item.likesCount + 1
        };
      })
    );
  };

  // Add Comment to a complaint
  const addComment = (id, text) => {
    if (!text.trim()) return;
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const newComment = {
          id: `c-${Date.now()}`,
          author: user?.name || 'Citizen User',
          text: text.trim(),
          timestamp: new Date().toISOString()
        };
        return {
          ...item,
          comments: [...item.comments, newComment]
        };
      })
    );
  };

  // Reset to sample Pune complaints
  const resetToSampleData = () => {
    setComplaints(INITIAL_COMPLAINTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMPLAINTS));
  };

  // Stats calculation
  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === 'Pending').length,
    inProgress: complaints.filter((c) => c.status === 'In Progress').length,
    resolved: complaints.filter((c) => c.status === 'Resolved').length,
    rejected: complaints.filter((c) => c.status === 'Rejected').length,
    resolutionRate: complaints.length > 0 ? Math.round((complaints.filter((c) => c.status === 'Resolved').length / complaints.length) * 100) : 0
  };

  const escalatedComplaints = complaints.filter(
    (c) => c.status !== 'Resolved' && (c.urgency === 'High' || c.status === 'Pending')
  );

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        stats,
        escalatedComplaints,
        addComplaint,
        updateComplaintStatus,
        assignDepartment,
        toggleLike,
        addComment,
        resetToSampleData
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints() {
  const context = useContext(ComplaintContext);
  if (!context) {
    throw new Error('useComplaints must be used within a ComplaintProvider');
  }
  return context;
}
