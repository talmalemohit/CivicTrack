
import React, { useEffect, useState, useCallback } from 'react';

import {
  Bell,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Info,
  ShieldCheck,
  CheckCheck,
  Building2,
  Trash2
} from 'lucide-react';

import { supabase } from '../../supabase/supabase';
import { useAuth } from '../context/AuthContext';

import './Notifications.css';

export default function Notifications() {
  const { user } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // Load notifications visible to the logged-in user.
  // Supabase RLS automatically filters all / ward / citizen notifications.
  const fetchNotifications = useCallback(async () => {
    if (!user?.id) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const [
        notificationResult,
        readResult,
        dismissalResult
      ] = await Promise.all([
        supabase
          .from('notifications')
          .select('*')
          .order('created_at', { ascending: false }),

        supabase
          .from('notification_reads')
          .select('notification_id')
          .eq('user_id', user.id),

        supabase
          .from('notification_dismissals')
          .select('notification_id')
          .eq('user_id', user.id)
      ]);

      if (notificationResult.error) {
        throw notificationResult.error;
      }

      if (readResult.error) {
        throw readResult.error;
      }

      if (dismissalResult.error) {
        throw dismissalResult.error;
      }

      const readIds = new Set(
        (readResult.data || []).map(
          (item) => item.notification_id
        )
      );

      const dismissedIds = new Set(
        (dismissalResult.data || []).map(
          (item) => item.notification_id
        )
      );

      const formattedNotifications = (
        notificationResult.data || []
      )
        .filter((item) => !dismissedIds.has(item.id))
        .map((item) => ({
          ...item,
          isRead: readIds.has(item.id)
        }));

      setNotifications(formattedNotifications);
    } catch (err) {
      console.error('Notification fetch error:', err.message);
      setError(err.message || 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Mark one notification as read.
  const markAsRead = async (notificationId) => {
    if (!user?.id) return;

    const notification = notifications.find(
      (item) => item.id === notificationId
    );

    if (!notification || notification.isRead) return;

    const { error } = await supabase
      .from('notification_reads')
      .insert({
        notification_id: notificationId,
        user_id: user.id
      });

    // Ignore duplicate insertion if it was already marked read.
    if (error && error.code !== '23505') {
      console.error('Mark as read error:', error.message);
      setError(error.message);
      return;
    }

    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notificationId
          ? { ...item, isRead: true }
          : item
      )
    );
  };

  // Mark all visible notifications as read.
  const markAllRead = async () => {
    if (!user?.id || actionLoading) return;

    const unreadNotifications = notifications.filter(
      (item) => !item.isRead
    );

    if (unreadNotifications.length === 0) return;

    setActionLoading(true);
    setError('');

    const rows = unreadNotifications.map((item) => ({
      notification_id: item.id,
      user_id: user.id
    }));

    const { error } = await supabase
      .from('notification_reads')
      .insert(rows);

    if (error && error.code !== '23505') {
      console.error('Mark all read error:', error.message);
      setError(error.message);
      setActionLoading(false);
      return;
    }

    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        isRead: true
      }))
    );

    setActionLoading(false);
  };

  // Dismiss all notifications for this user only.
  const clearAll = async () => {
    if (!user?.id || actionLoading) return;
    if (notifications.length === 0) return;

    setActionLoading(true);
    setError('');

    const rows = notifications.map((item) => ({
      notification_id: item.id,
      user_id: user.id
    }));

    const { error } = await supabase
      .from('notification_dismissals')
      .insert(rows);

    if (error && error.code !== '23505') {
      console.error('Clear notifications error:', error.message);
      setError(error.message);
      setActionLoading(false);
      return;
    }

    setNotifications([]);
    setActionLoading(false);
  };

  // Return the appropriate icon for each notification type.
  const getIcon = (type) => {
    switch (type) {
      case 'resolution':
        return <CheckCircle2 size={20} />;

      case 'grievance':
        return <ShieldCheck size={20} />;

      case 'alert':
        return <AlertTriangle size={20} />;

      case 'survey':
        return <Building2 size={20} />;

      default:
        return <Info size={20} />;
    }
  };

  const formatTime = (date) => {
    if (!date) return '';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '';

    return parsedDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  return (
    <div className="notifications-page">

      <div className="notif-page-header">

        <div>
          <div className="notif-tag">
            <Bell size={14} />
            Civic Updates
          </div>

          <h1>Civic Alerts & Grievance Updates</h1>

          <p>
            Real-time notifications regarding your registered
            issues and ward municipal advisories.
          </p>
        </div>

        <div className="notif-actions">

          <button
            type="button"
            onClick={markAllRead}
            disabled={loading || actionLoading || unreadCount === 0}
          >
            <CheckCheck size={16} />
            Mark All as Read
          </button>

          <button
            type="button"
            onClick={clearAll}
            disabled={loading || actionLoading || notifications.length === 0}
          >
            <Trash2 size={16} />
            Clear All
          </button>

        </div>
      </div>

      {error && (
        <div className="notif-error">
          {error}
          <button
            type="button"
            onClick={fetchNotifications}
          >
            Retry
          </button>
        </div>
      )}

      <div className="notifications-card">

        <div className="notifications-list">

          {loading ? (
            <div className="empty-notif-box">
              <Clock size={28} />
              <p>Loading notifications...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="empty-notif-box">
              <Bell size={32} />
              <h3>No notifications yet</h3>
              <p>
                Civic updates and complaint status notifications
                will appear here.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notif-item ${
                  !notification.isRead ? 'unread' : ''
                }`}
                onClick={() => markAsRead(notification.id)}
              >

                <div className="notif-icon-box">
                  {getIcon(notification.type)}
                </div>

                <div className="notif-content">

                  <div className="notif-title-row">
                    <h3>{notification.title}</h3>

                    <span className="notif-time">
                      {formatTime(notification.created_at)}
                    </span>
                  </div>

                  <p className="notif-desc">
                    {notification.message}
                  </p>

                  {notification.related_complaint_id && (
                    <span className="notif-complaint-reference">
                      Complaint update
                    </span>
                  )}

                </div>

                {!notification.isRead && (
                  <span className="notif-dot" />
                )}

              </div>
            ))
          )}

        </div>
      </div>

      {!loading && notifications.length > 0 && (
        <div className="notif-footer">
          {unreadCount} unread notification
          {unreadCount !== 1 ? 's' : ''}
        </div>
      )}

    </div>
  );
}
