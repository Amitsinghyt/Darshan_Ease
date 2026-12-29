import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getDashboardStats, getAllBookings } from '../services/bookingService';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Users, Ticket, TrendingUp, IndianRupee, Calendar,
  MapPin, Clock, CheckCircle, XCircle, LayoutDashboard,
  RefreshCw
} from 'lucide-react';

const PIE_COLORS = { Confirmed: '#22c55e', Pending: '#f59e0b', Cancelled: '#ef4444' };
const LINE_COLOR = '#a78bfa';

const AdminDashboard = () => {
  const { userInfo } = useContext(AuthContext);
  const navigate     = useNavigate();
  const [stats,     setStats]     = useState(null);
  const [daily,     setDaily]     = useState([]);
  const [pie,       setPie]       = useState([]);
  const [recent,    setRecent]    = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!userInfo || userInfo.role !== 'Admin') { navigate('/'); return; }
    loadData();
  }, [userInfo]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getDashboardStats();
      setStats(data.stats);
      setDaily(data.dailyBookings);
      setPie(data.statusBreakdown);
      setRecent(data.recentBookings);
    } catch { /* fallback: show empty */ }
    finally { setLoading(false); }
  };

  if (loading) return (
    <div className="page-loader"><div className="spinner" /><p>Loading admin dashboard…</p></div>
  );

  return (
    <div className="admin-dashboard fade-in">
      <div className="container">
        {/* ── Header ── */}
        <div className="admin-header">
          <div>
            <h1><LayoutDashboard size={24} /> Admin Dashboard</h1>
            <p>Manage temples, slots, and bookings</p>
          </div>
          <button className="btn btn-outline" onClick={loadData}>
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {/* ── KPI Cards ── */}
        <div className="admin-kpi-grid">
          <div className="kpi-card kpi-blue">
            <Ticket size={28} />
            <div className="kpi-value">{stats?.totalBookings ?? 0}</div>
            <div className="kpi-label">Total Bookings</div>
          </div>
          <div className="kpi-card kpi-green">
            <IndianRupee size={28} />
            <div className="kpi-value">₹{(stats?.totalRevenue ?? 0).toLocaleString('en-IN')}</div>
            <div className="kpi-label">Total Revenue</div>
          </div>
          <div className="kpi-card kpi-orange">
            <Calendar size={28} />
            <div className="kpi-value">{stats?.todayBookings ?? 0}</div>
            <div className="kpi-label">Today's Visitors</div>
          </div>
          <div className="kpi-card kpi-purple">
            <Users size={28} />
            <div className="kpi-value">{stats?.totalUsers ?? 0}</div>
            <div className="kpi-label">Registered Users</div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="admin-tabs">
          {['overview', 'bookings'].map(t => (
            <button
              key={t}
              className={`admin-tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t === 'overview' ? '📊 Overview' : '📋 All Bookings'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            {/* ── Charts Row ── */}
            <div className="admin-charts-grid">
              {/* Line chart */}
              <div className="card chart-card">
                <h3 className="chart-title"><TrendingUp size={16} /> Bookings (Last 7 Days)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={daily}>
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="bookings" stroke={LINE_COLOR} strokeWidth={2.5} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Pie chart */}
              <div className="card chart-card">
                <h3 className="chart-title">Booking Status</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={pie.length ? pie : [{ name: 'No Data', value: 1 }]}
                      cx="50%" cy="50%"
                      innerRadius={55} outerRadius={85}
                      paddingAngle={3} dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {pie.map((entry, i) => (
                        <Cell key={i} fill={PIE_COLORS[entry.name] || '#a78bfa'} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent bookings */}
            <div className="card" style={{ marginTop: '1.5rem' }}>
              <h3 style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
                Recent Bookings
              </h3>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Devotee</th>
                      <th>Temple</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Amount</th>
                      <th>Token</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.length === 0 ? (
                      <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', opacity: 0.5 }}>No bookings yet</td></tr>
                    ) : recent.map(b => (
                      <tr key={b._id}>
                        <td>
                          <div className="at-user">
                            <div className="at-avatar">{b.userId?.name?.[0] || 'U'}</div>
                            <div>
                              <div>{b.userId?.name}</div>
                              <div style={{ fontSize: '0.72rem', opacity: 0.6 }}>{b.userId?.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>{b.slotId?.templeId?.templeName}</td>
                        <td>{b.slotId?.date ? new Date(b.slotId.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '-'}</td>
                        <td>{b.slotId?.startTime}</td>
                        <td>₹{b.totalAmount}</td>
                        <td><code>{b.tokenNumber || '-'}</code></td>
                        <td><span className={`status-badge status-${b.status?.toLowerCase()}`}>{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'bookings' && (
          <AllBookingsTab />
        )}
      </div>
    </div>
  );
};

// ── All Bookings sub-tab ───────────────────────────────────────────────────
const AllBookingsTab = () => {
  const [bookings, setBookings] = useState([]);
  const [search,   setSearch]   = useState('');
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getAllBookings().then(setBookings).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = bookings.filter(b =>
    !search ||
    b.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
    b.slotId?.templeId?.templeName?.toLowerCase().includes(search.toLowerCase()) ||
    b.tokenNumber?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card" style={{ marginTop: '1rem' }}>
      <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search by name, temple or token…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="form-input"
          style={{ maxWidth: '360px' }}
        />
        <span style={{ opacity: 0.6, fontSize: '0.85rem' }}>{filtered.length} results</span>
      </div>
      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" style={{ margin: '0 auto' }} /></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Devotee</th><th>Temple</th><th>Date</th><th>Slot</th>
                <th>Token</th><th>Queue Pos</th><th>Amount</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: '2rem', opacity: 0.5 }}>No bookings</td></tr>
              ) : filtered.map(b => (
                <tr key={b._id}>
                  <td>
                    <div className="at-user">
                      <div className="at-avatar">{b.userId?.name?.[0] || 'U'}</div>
                      <div>
                        <div>{b.userId?.name}</div>
                        <div style={{ fontSize: '0.72rem', opacity: 0.6 }}>{b.userId?.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td>{b.slotId?.templeId?.templeName}</td>
                  <td>{b.slotId?.date ? new Date(b.slotId.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '-'}</td>
                  <td>{b.slotId?.startTime}</td>
                  <td><code>{b.tokenNumber || '-'}</code></td>
                  <td>#{b.queuePosition || '-'}</td>
                  <td>₹{b.totalAmount}</td>
                  <td><span className={`status-badge status-${b.status?.toLowerCase()}`}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
