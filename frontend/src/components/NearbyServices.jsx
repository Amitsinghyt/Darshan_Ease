import React, { useState } from 'react';
import { Hotel, Utensils, ParkingCircle, Bus, Train, Car, Star, Phone, Navigation } from 'lucide-react';

const TABS = [
  { key: 'hotels',  label: '🏨 Hotels',  icon: Hotel },
  { key: 'food',    label: '🍽 Food',    icon: Utensils },
  { key: 'parking', label: '🅿 Parking', icon: ParkingCircle },
  { key: 'travel',  label: '🚌 Travel',  icon: Bus },
];

// Static fallback demo data when temple has none
const DEMO = {
  hotels: [
    { name: 'Pilgrim Inn', distance: '0.3 km', rating: 4.2, price: '₹800/night', phone: '+91-9876543210' },
    { name: 'Temple View Lodge', distance: '0.7 km', rating: 4.5, price: '₹1,200/night', phone: '+91-9876543211' },
    { name: 'Dharamshala Guest House', distance: '1.1 km', rating: 3.8, price: '₹400/night', phone: '+91-9876543212' },
  ],
  food: [
    { name: 'Prasad Bhojanalaya', distance: '0.1 km', rating: 4.6, price: '₹80–200/meal', phone: '+91-9123456789' },
    { name: 'Sattvic Dhaba', distance: '0.4 km', rating: 4.3, price: '₹60–150/meal', phone: '+91-9123456790' },
    { name: 'Shree Annapoorna Restaurant', distance: '0.8 km', rating: 4.1, price: '₹100–300/meal', phone: '+91-9123456791' },
  ],
  parking: [
    { name: 'Temple Trust Parking', distance: '0.2 km', price: '₹20/hr | ₹100/day', type: 'Open' },
    { name: 'Municipal Lot A', distance: '0.5 km', price: '₹15/hr', type: 'Covered' },
    { name: 'Street Parking Zone', distance: '0.1 km', price: 'Free (limited)', type: 'Street' },
  ],
};

const DEMO_TRAVEL = [
  { mode: 'bus',   from: 'City Bus Stand', route: 'Route 12, 14, 27', frequency: 'Every 15 min', duration: '25 min', fare: '₹15–30' },
  { mode: 'train', from: 'Railway Station', route: 'Shuttle to Temple Road', frequency: 'Every 1 hr', duration: '40 min', fare: '₹20' },
  { mode: 'auto',  from: 'City Centre', route: 'Pre-paid auto stand', frequency: 'On demand', duration: '15 min', fare: '₹80–120' },
];

const modeIcon = (mode) => {
  if (mode === 'train') return <Train size={16} />;
  if (mode === 'auto')  return <Car size={16} />;
  return <Bus size={16} />;
};

const NearbyServices = ({ services = [], travel = [] }) => {
  const [activeTab, setActiveTab] = useState('hotels');

  // Use real data if available, else demo
  const hotels  = services.filter(s => s.type === 'hotel').length  ? services.filter(s => s.type === 'hotel')   : DEMO.hotels;
  const food    = services.filter(s => s.type === 'food').length   ? services.filter(s => s.type === 'food')    : DEMO.food;
  const parking = services.filter(s => s.type === 'parking').length? services.filter(s => s.type === 'parking') : DEMO.parking;
  const travelData = travel.length ? travel : DEMO_TRAVEL;

  return (
    <div className="card td-section nearby-services">
      <h2 className="td-section-title"><Navigation size={18} /> Nearby Services</h2>

      <div className="ns-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`ns-tab ${activeTab === t.key ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="ns-content fade-in">
        {activeTab === 'hotels' && (
          <div className="ns-list">
            {hotels.map((h, i) => (
              <div key={i} className="ns-item">
                <div className="ns-item-main">
                  <Hotel size={16} className="ns-item-icon" />
                  <div>
                    <strong>{h.name}</strong>
                    <span className="ns-meta">{h.distance} away</span>
                  </div>
                </div>
                <div className="ns-item-right">
                  <span className="ns-rating"><Star size={11} fill="currentColor" /> {h.rating}</span>
                  <span className="ns-price">{h.price}</span>
                  {h.phone && <a href={`tel:${h.phone}`} className="ns-call"><Phone size={12} /></a>}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'food' && (
          <div className="ns-list">
            {food.map((f, i) => (
              <div key={i} className="ns-item">
                <div className="ns-item-main">
                  <Utensils size={16} className="ns-item-icon" />
                  <div>
                    <strong>{f.name}</strong>
                    <span className="ns-meta">{f.distance} away</span>
                  </div>
                </div>
                <div className="ns-item-right">
                  <span className="ns-rating"><Star size={11} fill="currentColor" /> {f.rating}</span>
                  <span className="ns-price">{f.price}</span>
                  {f.phone && <a href={`tel:${f.phone}`} className="ns-call"><Phone size={12} /></a>}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'parking' && (
          <div className="ns-list">
            {parking.map((p, i) => (
              <div key={i} className="ns-item">
                <div className="ns-item-main">
                  <ParkingCircle size={16} className="ns-item-icon" />
                  <div>
                    <strong>{p.name}</strong>
                    <span className="ns-meta">{p.distance} away · {p.type}</span>
                  </div>
                </div>
                <div className="ns-item-right">
                  <span className="ns-price">{p.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'travel' && (
          <div className="ns-list">
            {travelData.map((t, i) => (
              <div key={i} className="ns-travel-item">
                <div className="ns-travel-mode">{modeIcon(t.mode)} {t.mode.toUpperCase()}</div>
                <div className="ns-travel-details">
                  <strong>{t.from}</strong>
                  <span>{t.route}</span>
                  <div className="ns-travel-meta">
                    <span>⏱ {t.duration}</span>
                    <span>🔄 {t.frequency}</span>
                    <span>💰 {t.fare}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NearbyServices;
