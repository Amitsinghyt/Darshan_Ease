import React from 'react';
import { MapPin, Star, Users, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const TempleCard = ({ temple }) => {
  const rating  = temple.rating  || 4.2;
  const visitors = temple.totalVisitors || 0;

  return (
    <div className="card temple-card fade-in">
      <div className="temple-img-wrap">
        <img
          src={temple.image || 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800&q=60'}
          alt={temple.templeName}
          loading="lazy"
        />
        {temple.category && (
          <span className="temple-category-badge">{temple.category}</span>
        )}
      </div>
      <div className="temple-body">
        <div className="temple-meta">
          <span className="temple-rating">
            <Star size={13} fill="currentColor" /> {rating.toFixed(1)}
          </span>
          {visitors > 0 && (
            <span className="temple-visitors">
              <Users size={13} /> {visitors.toLocaleString('en-IN')} visits
            </span>
          )}
        </div>

        <h3>{temple.templeName}</h3>

        <p className="temple-location">
          <MapPin size={13} />
          {temple.city ? `${temple.city}, ` : ''}{temple.state || temple.location}
        </p>

        <div className="temple-timing">
          <Clock size={12} />
          {temple.darshanStartTime} – {temple.darshanEndTime}
        </div>

        <p className="temple-desc">
          {temple.description
            ? temple.description.slice(0, 90) + (temple.description.length > 90 ? '…' : '')
            : 'Experience a divine darshan at this sacred shrine. Book your slot now.'}
        </p>

        <div className="temple-card-actions">
          <Link to={`/temples/${temple._id}/detail`} className="btn btn-outline" style={{ flex: 1 }}>
            Details
          </Link>
          <Link to={`/temples/${temple._id}`} className="btn btn-primary" style={{ flex: 1 }}>
            Book <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TempleCard;
