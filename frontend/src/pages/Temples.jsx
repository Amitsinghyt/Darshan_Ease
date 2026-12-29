import React, { useState, useEffect, useCallback } from 'react';
import { getTemples } from '../services/templeService';
import TempleCard from '../components/TempleCard';
import { Search, Filter, SlidersHorizontal, X } from 'lucide-react';

const CATEGORIES = ['All', 'Hindu', 'Jain', 'Buddhist', 'Sikh', 'Other'];
const STATES = [
  'All', 'Rajasthan', 'Uttar Pradesh', 'Maharashtra', 'Tamil Nadu',
  'Karnataka', 'Odisha', 'Gujarat', 'Uttarakhand', 'Andhra Pradesh',
  'Madhya Pradesh', 'West Bengal', 'Bihar', 'Himachal Pradesh',
];

const Temples = () => {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const [query,    setQuery]    = useState('');
  const [state,    setState]    = useState('All');
  const [category, setCategory] = useState('All');
  const [sort,     setSort]     = useState('');

  const fetchTemples = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (query)              params.q        = query;
      if (state !== 'All')    params.state    = state;
      if (category !== 'All') params.category = category;
      if (sort)               params.sort     = sort;
      const data = await getTemples(params);
      setTemples(data);
    } catch {
      setError('Failed to fetch temples');
    } finally {
      setLoading(false);
    }
  }, [query, state, category, sort]);

  useEffect(() => {
    const timer = setTimeout(fetchTemples, 350);
    return () => clearTimeout(timer);
  }, [fetchTemples]);

  const clearFilters = () => {
    setQuery(''); setState('All'); setCategory('All'); setSort('');
  };
  const hasFilters = query || state !== 'All' || category !== 'All' || sort;

  return (
    <div className="temples-page">
      {/* ── Page Header ── */}
      <div className="temples-header">
        <div className="container">
          <h1 className="page-title">Explore Sacred Temples</h1>
          <p className="page-subtitle">Discover and book darshan at India's most revered shrines</p>

          {/* Search bar */}
          <div className="temple-search-bar">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search temples by name…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="temple-search-input"
            />
            <button
              className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(p => !p)}
            >
              <SlidersHorizontal size={18} />
              Filters {hasFilters && <span className="filter-badge">•</span>}
            </button>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div className="filter-panel fade-in">
              <div className="filter-row">
                <div className="filter-group">
                  <label>State</label>
                  <select value={state} onChange={e => setState(e.target.value)} className="filter-select">
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} className="filter-select">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Sort By</label>
                  <select value={sort} onChange={e => setSort(e.target.value)} className="filter-select">
                    <option value="">Latest</option>
                    <option value="rating">Highest Rated</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
                {hasFilters && (
                  <button className="btn btn-outline filter-clear-btn" onClick={clearFilters}>
                    <X size={14} /> Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Results ── */}
      <div className="container page-section">
        {loading ? (
          <div className="page-loader">
            <div className="spinner" />
            <p>Discovering sacred temples…</p>
          </div>
        ) : error ? (
          <div className="card empty-state"><p className="error-text">{error}</p></div>
        ) : temples.length === 0 ? (
          <div className="card empty-state">
            <Filter size={40} style={{ opacity: 0.3, margin: '0 auto 1rem' }} />
            <p>No temples found for your search.</p>
            {hasFilters && <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={clearFilters}>Clear Filters</button>}
          </div>
        ) : (
          <>
            <p className="results-count">{temples.length} temple{temples.length !== 1 ? 's' : ''} found</p>
            <div className="grid">
              {temples.map(temple => (
                <TempleCard key={temple._id} temple={temple} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Temples;
