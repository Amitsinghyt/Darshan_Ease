import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookingById } from '../services/bookingService';
import { AuthContext } from '../context/AuthContext';
import { Ticket, Clock, Users, RefreshCw, CheckCircle2, ArrowLeft } from 'lucide-react';

const QueueStatus = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useContext(AuthContext);
  const [booking,  setBooking]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const fetchBooking = async () => {
    try {
      const data = await getBookingById(bookingId);
      setBooking(data);
      setLastUpdate(new Date());
    } catch {
      setError('Failed to load queue status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!userInfo) { navigate('/login'); return; }
    fetchBooking();
    const interval = setInterval(fetchBooking, 30000); // auto-refresh every 30s
    return () => clearInterval(interval);
  }, [bookingId, userInfo]);

  if (loading) return (
    <div className="page-loader"><div className="spinner" /><p>Loading queue status…</p></div>
  );
  if (error) return (
    <div className="container page-center"><p className="error-text">{error}</p></div>
  );

  const slot   = booking?.slotId;
  const temple = slot?.templeId;
  const pos    = booking?.queuePosition   || 1;
  const wait   = booking?.estimatedWaitMinutes || 2;
  const token  = booking?.tokenNumber    || 'A001';
  const progress = Math.max(5, Math.min(95, 100 - ((pos / 50) * 100)));

  return (
    <div className="container page-section queue-page fade-in" style={{ maxWidth: '520px' }}>
      <h1 className="page-title" style={{ textAlign: 'center' }}>Queue Status</h1>

      {/* Token card */}
      <div className="queue-token-card">
        <div className="queue-token-label">Your Token</div>
        <div className="queue-token-number">{token}</div>
        <div className="queue-temple-name">{temple?.templeName}</div>
        <div className="queue-timing">{slot?.startTime} – {slot?.endTime} · {slot?.date ? new Date(slot.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : ''}</div>
      </div>

      {/* Stats row */}
      <div className="queue-stats-row">
        <div className="queue-stat-card">
          <Users size={24} className="qs-icon" />
          <div className="qs-value">{pos}</div>
          <div className="qs-label">Position</div>
        </div>
        <div className="queue-stat-card highlight">
          <Clock size={24} className="qs-icon" />
          <div className="qs-value">~{wait}</div>
          <div className="qs-label">Minutes Wait</div>
        </div>
        <div className="queue-stat-card">
          <CheckCircle2 size={24} className="qs-icon" />
          <div className="qs-value">{booking?.status}</div>
          <div className="qs-label">Status</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="queue-progress-wrap">
        <div className="queue-progress-label">
          <span>Queue Progress</span>
          <span>{Math.round(progress)}% ahead of you</span>
        </div>
        <div className="queue-progress-track">
          <div className="queue-progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <p className="queue-progress-note">
          {pos === 1
            ? '🎉 You\'re next! Please proceed to the temple entry gate.'
            : pos <= 5
              ? '⚡ Almost there! Get ready to proceed.'
              : '🙏 Please be patient. Your turn is approaching.'}
        </p>
      </div>

      <div className="queue-actions">
        <button className="btn btn-outline" onClick={() => navigate('/history')}>
          <ArrowLeft size={16} /> My Bookings
        </button>
        <button className="btn btn-primary" onClick={fetchBooking}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <p className="queue-refresh-note">
        <RefreshCw size={12} /> Auto-refreshes every 30 seconds · Last updated {lastUpdate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
      </p>
    </div>
  );
};

export default QueueStatus;
