import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getMyBookings } from '../services/bookingService';
import {
  Calendar, MapPin, Clock, Ticket, ChevronRight,
  TrendingUp, Star, User, LogOut, Bell
} from 'lucide-react';

const UserDashboard = () => {
  const { userInfo, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    if (!userInfo) { navigate('/login'); return; }
    getMyBookings()
      .then(data => setBookings(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [userInfo, navigate]);

  const confirmed  = bookings.filter(b => b.status === 'Confirmed');
  const upcoming   = confirmed.find(b => new Date(b.slotId?.date) >= new Date());
  const cancelled  = bookings.filter(b => b.status === 'Cancelled').length;
  const templesSeen = [...new Set(confirmed.map(b => b.slotId?.templeId?._id))].length;

  const memberSince = userInfo?.createdAt
    ? new Date(userInfo.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
    : 'Recently';

  const handleLogout = () => { setUserInfo(null); navigate('/'); };

  return (
    <div className="dashboard-page fade-in">
      <div className="container">
        {/* ── Header ── */}
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <div className="dashboard-avatar">
              {userInfo?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h1>Welcome back, {userInfo?.name?.split(' ')[0]}! 🙏</h1>
              <p>Member since {memberSince}</p>
            </div>
          </div>
          <div className="dashboard-header-actions">
            <Link to="/profile" className="btn btn-outline">
              <User size={16} /> Profile
            </Link>
            <button className="btn btn-ghost" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* ── KPI Cards ── */}
        <div className="dashboard-stats">
          <div className="dash-stat-card">
            <div className="dash-stat-icon blue"><Ticket size={22} /></div>
            <div className="dash-stat-info">
              <div className="dash-stat-value">{confirmed.length}</div>
              <div className="dash-stat-label">Total Bookings</div>
            </div>
          </div>
          <div className="dash-stat-card">
            <div className="dash-stat-icon green"><MapPin size={22} /></div>
            <div className="dash-stat-info">
              <div className="dash-stat-value">{templesSeen}</div>
              <div className="dash-stat-label">Temples Visited</div>
            </div>
          </div>
          <div className="dash-stat-card">
            <div className="dash-stat-icon orange"><TrendingUp size={22} /></div>
            <div className="dash-stat-info">
              <div className="dash-stat-value">
                ₹{bookings.filter(b=>b.status==='Confirmed').reduce((s,b)=>s+(b.totalAmount||0),0).toLocaleString('en-IN')}
              </div>
              <div className="dash-stat-label">Total Spent</div>
            </div>
          </div>
          <div className="dash-stat-card">
            <div className="dash-stat-icon red"><Bell size={22} /></div>
            <div className="dash-stat-info">
              <div className="dash-stat-value">{cancelled}</div>
              <div className="dash-stat-label">Cancelled</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* ── Upcoming Booking ── */}
          <div>
            <h2 className="dash-section-title">Next Darshan</h2>
            {loading ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto' }} />
              </div>
            ) : upcoming ? (
              <div className="card upcoming-card">
                <div className="upcoming-temple-img">
                  <img
                    src={upcoming.slotId?.templeId?.image || 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=400&q=60'}
                    alt={upcoming.slotId?.templeId?.templeName}
                  />
                </div>
                <div className="upcoming-details">
                  <h3>{upcoming.slotId?.templeId?.templeName}</h3>
                  <p className="upcoming-loc"><MapPin size={13} /> {upcoming.slotId?.templeId?.location}</p>
                  <div className="upcoming-meta">
                    <span><Calendar size={13} /> {new Date(upcoming.slotId?.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                    <span><Clock size={13} /> {upcoming.slotId?.startTime} – {upcoming.slotId?.endTime}</span>
                  </div>
                  {upcoming.tokenNumber && (
                    <div className="upcoming-token">Token: <strong>{upcoming.tokenNumber}</strong> · Pos: <strong>#{upcoming.queuePosition}</strong></div>
                  )}
                  <div className="upcoming-actions">
                    <Link to={`/ticket/${upcoming._id}`} className="btn btn-primary" style={{ flex: 1 }}>
                      <Ticket size={14} /> View Ticket
                    </Link>
                    <Link to={`/queue/${upcoming._id}`} className="btn btn-outline" style={{ flex: 1 }}>
                      <Clock size={14} /> Queue
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card empty-state" style={{ padding: '2rem' }}>
                <Calendar size={36} style={{ opacity: 0.3, margin: '0 auto 1rem' }} />
                <p>No upcoming darshan scheduled.</p>
                <Link to="/temples" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                  Book a Darshan
                </Link>
              </div>
            )}
          </div>

          {/* ── Recent Bookings ── */}
          <div>
            <div className="dash-section-header">
              <h2 className="dash-section-title">Recent Bookings</h2>
              <Link to="/history" className="dash-view-all">View All <ChevronRight size={14} /></Link>
            </div>
            <div className="recent-bookings-list">
              {loading ? (
                <div className="spinner" style={{ margin: '2rem auto', display: 'block' }} />
              ) : bookings.slice(0, 4).length === 0 ? (
                <div className="card empty-state"><p>No bookings yet.</p></div>
              ) : (
                bookings.slice(0, 4).map(b => (
                  <div key={b._id} className="recent-booking-item card">
                    <div className="rb-left">
                      <div className="rb-temple">{b.slotId?.templeId?.templeName || 'Temple'}</div>
                      <div className="rb-meta">
                        <span><Calendar size={12} /> {b.slotId?.date ? new Date(b.slotId.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '-'}</span>
                        <span><Clock size={12} /> {b.slotId?.startTime}</span>
                      </div>
                    </div>
                    <div className="rb-right">
                      <span className={`status-badge status-${b.status?.toLowerCase()}`}>{b.status}</span>
                      {b.status === 'Confirmed' && (
                        <Link to={`/ticket/${b._id}`} className="rb-ticket-link"><Ticket size={14} /></Link>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* ── Quick Actions ── */}
        <div className="quick-actions">
          <Link to="/temples" className="qa-card">
            <MapPin size={24} />
            <span>Explore Temples</span>
          </Link>
          <Link to="/history" className="qa-card">
            <Ticket size={24} />
            <span>My Tickets</span>
          </Link>
          <Link to="/profile" className="qa-card">
            <User size={24} />
            <span>Edit Profile</span>
          </Link>
          <Link to="/temples" className="qa-card">
            <Star size={24} />
            <span>Top Rated</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
