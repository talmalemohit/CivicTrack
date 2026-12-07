
import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

import { supabase } from '../../supabase/supabase';
import { CATEGORIES } from '../data/categories';
import { useAuth } from './AuthContext';

const ComplaintContext = createContext(null);

// Convert Supabase database row into existing UI format
const mapComplaint = (item, user) => {
  const categoryObj =
    CATEGORIES.find((c) => c.id === item.category) || {};

  return {
    id: item.id,
    userId: item.user_id,

    title: item.title || '',
    category: item.category || '',
    categoryLabel: categoryObj.label || item.category || 'Civic Issue',
    department: categoryObj.department || 'Not assigned',
    assignedOfficer: 'Not assigned',

    description: item.description || '',
    location: item.location || '',
    locality: item.locality || '',
    wardId: item.ward_id || '',
    ward: item.ward_name || '',

    lat: item.lat != null ? Number(item.lat) : null,
    lng: item.lng != null ? Number(item.lng) : null,

    status: item.status || 'Pending',
    urgency: item.urgency || 'Medium',

    createdAt: item.created_at,
    updatedAt: item.created_at,

    author: {
      name: item.user_id === user?.id ? user?.name || '' : '',
      email: item.user_id === user?.id ? user?.email || '' : '',
      avatar: '',
      ward: item.ward_name || ''
    },

    imageUrl: item.image_url || '',

    likesCount: 0,
    likedByMe: false,
    comments: [],

    timeline: [
      {
        step: 'Complaint Registered',
        date: item.created_at
          ? new Date(item.created_at).toLocaleString('en-IN')
          : '',
        note: 'Complaint registered on CiviTrack.',
        done: true
      }
    ],

    officialRemarks: null,
    resolutionPhoto: null
  };
};

export function ComplaintProvider({ children }) {
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [complaintError, setComplaintError] = useState('');

  // Fetch all complaints for the city Home Feed.
  // Supabase RLS controls who can read and update records.
  const fetchComplaints = async () => {
    if (authLoading) return;

    if (!user?.id) {
      setComplaints([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setComplaintError('');

    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Complaint fetch error:', error.message);
      setComplaintError(error.message);
      setComplaints([]);
      setLoading(false);
      return;
    }

    setComplaints(
      (data || []).map((item) => mapComplaint(item, user))
    );

    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, [user?.id, isAdmin, authLoading]);

  // Add a new complaint to Supabase
  const addComplaint = async (formData) => {
    if (!user?.id) {
      throw new Error('Please login before submitting a complaint.');
    }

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

    const complaintData = {
      user_id: user.id,
      title: formData.title,
      category: formData.category,
      description: formData.description,
      location: formData.location || '',
      locality: formData.locality || '',
      ward_id: formData.wardId || null,
      ward_name: formData.wardName || '',
      lat: Number.isFinite(latitude) ? latitude : null,
      lng: Number.isFinite(longitude) ? longitude : null,
      urgency: formData.urgency || 'Medium',
      image_url: formData.imageUrl || null,
      status: 'Pending'
    };

    const { data, error } = await supabase
      .from('complaints')
      .insert([complaintData])
      .select('*')
      .single();

    if (error) {
      console.error('Complaint submission error:', error.message);
      throw new Error(error.message);
    }

    const newComplaint = mapComplaint(data, user);

    setComplaints((prev) => [newComplaint, ...prev]);

    return newComplaint;
  };

  // Update complaint status.
  // Database trigger automatically creates citizen notification.
  const updateComplaintStatus = async (
    id,
    newStatus,
    remarks = '',
    resolutionPhoto = null
  ) => {
    const { data, error } = await supabase
      .from('complaints')
      .update({
        status: newStatus
      })
      .eq('id', id)
      .select('*')
      .single();

    if (error) {
      console.error('Status update error:', error.message);
      throw new Error(error.message);
    }

    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: data.status,
              officialRemarks: remarks || item.officialRemarks,
              resolutionPhoto:
                resolutionPhoto !== null
                  ? resolutionPhoto
                  : item.resolutionPhoto,
              updatedAt: new Date().toISOString()
            }
          : item
      )
    );

    return { success: true };
  };

  // Temporary local UI update
  const assignDepartment = (id, departmentName, officerName) => {
    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              department: departmentName,
              assignedOfficer: officerName
            }
          : item
      )
    );
  };

  // Temporary local UI update
  const toggleLike = (id) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const liked = !!item.likedByMe;

        return {
          ...item,
          likedByMe: !liked,
          likesCount: liked
            ? Math.max(0, item.likesCount - 1)
            : item.likesCount + 1
        };
      })
    );
  };

  // Temporary local UI update
  const addComment = (id, text) => {
    if (!text?.trim()) return;

    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const newComment = {
          id: `c-${Date.now()}`,
          author: user?.name || '',
          text: text.trim(),
          timestamp: new Date().toISOString()
        };

        return {
          ...item,
          comments: [...(item.comments || []), newComment]
        };
      })
    );
  };

  // Refresh real complaints only
  const resetToSampleData = async () => {
    await fetchComplaints();
  };

  // Real complaint statistics
  const stats = {
    total: complaints.length,

    pending: complaints.filter(
      (c) => c.status === 'Pending'
    ).length,

    inProgress: complaints.filter(
      (c) => c.status === 'In Progress'
    ).length,

    resolved: complaints.filter(
      (c) => c.status === 'Resolved'
    ).length,

    rejected: complaints.filter(
      (c) => c.status === 'Rejected'
    ).length,

    escalated: complaints.filter(
      (c) => c.status === 'Escalated'
    ).length,

    resolutionRate: complaints.length > 0
      ? Math.round(
          (
            complaints.filter((c) => c.status === 'Resolved').length /
            complaints.length
          ) * 100
        )
      : 0
  };

  const escalatedComplaints = complaints.filter(
    (c) => c.status === 'Escalated'
  );

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        stats,
        loading,
        complaintError,
        escalatedComplaints,
        addComplaint,
        updateComplaintStatus,
        assignDepartment,
        toggleLike,
        addComment,
        resetToSampleData,
        refreshComplaints: fetchComplaints
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints() {
  const context = useContext(ComplaintContext);

  if (!context) {
    throw new Error(
      'useComplaints must be used within a ComplaintProvider'
    );
  }

  return context;
}
