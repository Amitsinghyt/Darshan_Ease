import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTempleById } from '../services/templeService';
import { getCrowdPrediction } from '../services/bookingService';
import NearbyServices from '../components/NearbyServices';
import {
  MapPin, Clock, Star, Users, Shield, Tag, ArrowRight,
  TrendingUp, Shirt, IndianRupee
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const CROWD_COLORS = {
  'Very Low': '#22c55e',
  'Low':      '#84cc16',
  'Moderate': '#f59e0b',
  'High':     '#f97316',
  'Very High':'#ef4444',
};

const TempleDetail = () => {
  const { id } = useParams();
  const [temple,    setTemple]    = useState(null);
  const [crowd,     setCrowd]     = useState(null);
  const [bestTimes, setBestTimes] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [t, c] = await Promise.all([
          getTempleById(id),
          getCrowdPrediction(id).catch(() => null),
        ]);
        setTemple(t);
        if (c) { setCrowd(c.crowdData); setBestTimes(c.bestTimes); }
      } catch {
        setError('Failed to load temple details.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return (
    <div className="page-loader"><div className="spinner" /><p>Loading temple details…</p></div>
  );
  if (error || !temple) return (
    <div className="container page-center"><p className="error-text">{error || 'Temple not found.'}</p></div>
  );

  return (
    <div className="temple-detail fade-in">
      {/* Hero */}
      <div className="td-hero" style={{ backgroundImage: `url(${temple.image || 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=1200&q=80'})` }}>
        <div className="td-hero-overlay" />
        <div className="container td-hero-content">
          {temple.category && <span className="hero-badge">{temple.category}</span>}
          <h1>{temple.templeName}</h1>
          <p className="td-location"><MapPin size={16} /> {temple.city ? `${temple.city}, ` : ''}{temple.state || temple.location}</p>
          <div className="td-hero-meta">
            <span><Star size={14} fill="currentColor" /> {(temple.rating || 4.2).toFixed(1)}</span>
            {temple.totalVisitors > 0 && <span><Users size={14} /> {temple.totalVisitors.toLocaleString('en-IN')} visitors</span>}
          </div>
        </div>
      </div>

      <div className="container td-body">
        <div className="td-layout">
          {/* ── Left Column ── */}
          <div className="td-main">
            {/* Info cards row */}
            <div className="td-info-grid">
              <div className="td-info-card">
                <Clock size={20} className="td-info-icon" />
                <div>
                  <label>Darshan Hours</label>
                  <p>{temple.darshanStartTime} – {temple.darshanEndTime}</p>
                </div>
              </div>
              <div className="td-info-card">
                <IndianRupee size={20} className="td-info-icon" />
                <div>
                  <label>Entry Fee</label>
                  <p>{temple.entryFee || 'Free'}</p>
                </div>
              </div>
              <div className="td-info-card">
                <Shirt size={20} className="td-info-icon" />
                <div>
                  <label>Dress Code</label>
                  <p>{temple.dressCode || 'Traditional attire recommended'}</p>
                </div>
              </div>
              <div className="td-info-card">
                <MapPin size={20} className="td-info-icon" />
                <div>
                  <label>Location</label>
                  <p>{temple.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            {temple.description && (
              <div className="card td-section">
                <h2 className="td-section-title">About this Temple</h2>
                <p className="td-description">{temple.description}</p>
              </div>
            )}

            {/* Crowd Prediction */}
            {crowd && crowd.length > 0 && (
              <div className="card td-section">
                <h2 className="td-section-title"><TrendingUp size={18} /> Crowd Prediction</h2>
                <p className="td-section-sub">Predicted crowd levels throughout the day (based on past bookings)</p>
                {bestTimes.length > 0 && (
                  <div className="best-times-row">
                    {bestTimes.map((bt, i) => (
                      <div key={i} className="best-time-chip">
                        ✅ {bt.hour} — <span>{bt.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={crowd} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="hour" tick={{ fontSize: 11 }} interval={1} />
                    <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(v, n, props) => [props.payload.label, 'Crowd']}
                      labelFormatter={l => `Time: ${l}`}
                    />
                    <Bar dataKey="crowdLevel" radius={[4, 4, 0, 0]}>
                      {crowd.map((entry, index) => (
                        <Cell key={index} fill={CROWD_COLORS[entry.label] || '#a78bfa'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Nearby Services */}
            {(temple.nearbyServices?.length > 0 || temple.travelOptions?.length > 0) && (
              <NearbyServices
                services={temple.nearbyServices || []}
                travel={temple.travelOptions || []}
              />
            )}
          </div>

          {/* ── Right Sidebar ── */}
          <div className="td-sidebar">
            <div className="card td-book-card">
              <h3>Ready for Darshan?</h3>
              <p>Book your slot now to skip the queues and get a QR-coded entry pass.</p>
              <Link to={`/temples/${id}`} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Book a Slot <ArrowRight size={16} />
              </Link>
            </div>

            <div className="card td-tips-card">
              <h4><Shield size={16} /> Visitor Tips</h4>
              <ul>
                <li>Arrive 10 minutes before your slot</li>
                <li>Carry a valid ID with your ticket</li>
                <li>Photography may be restricted inside</li>
                <li>Switch off mobile phones inside</li>
                <li>Respect the sanctity of the space</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
