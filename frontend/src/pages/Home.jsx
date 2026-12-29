import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Sparkles, MapPin, QrCode, Shield, Star, Users, TrendingUp, Navigation, Smartphone, Download, CheckCircle } from 'lucide-react';

const STATS = [
  { value: '50,000+', label: 'Darshans Booked' },
  { value: '200+',    label: 'Sacred Temples' },
  { value: '18',      label: 'States Covered' },
  { value: '4.8★',   label: 'User Rating' },
];

const STEPS = [
  { icon: MapPin,   title: 'Discover',   desc: 'Search temples by city, state, or name. Filter by rating and category.' },
  { icon: Calendar, title: 'Book',       desc: 'Choose your date and time slot. Pay securely in seconds.' },
  { icon: QrCode,   title: 'Visit',      desc: 'Get a QR-coded ticket. Scan at the gate for instant entry.' },
];

const FEATURES = [
  { icon: Calendar,  title: 'Instant Slot Booking',   desc: 'Reserve your preferred date and time in just a few clicks from anywhere in India.' },
  { icon: Clock,     title: 'Smart Queue System',      desc: 'Get a token, track your queue position, and see estimated wait time in real-time.' },
  { icon: QrCode,    title: 'QR-Coded Entry',          desc: 'A unique QR ticket is generated instantly. Scan at the temple gate for seamless entry.' },
  { icon: TrendingUp,title: 'Crowd Prediction',        desc: 'AI-powered hourly crowd forecasts help you choose the best time to visit.' },
  { icon: MapPin,    title: 'Nearby Services',         desc: 'Find hotels, restaurants, and parking around every temple — all in one place.' },
  { icon: Shield,    title: 'Secure & Reliable',       desc: 'JWT-based auth, verified bookings, and zero fake tickets with QR validation.' },
];

const POPULAR_TEMPLES = [
  { id: '1', name: 'Kashi Vishwanath', location: 'Varanasi, UP', img: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&q=80&w=600', rating: 4.9 },
  { id: '2', name: 'Tirupati Balaji', location: 'Tirumala, AP', img: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=600', rating: 4.8 },
  { id: '3', name: 'Kedarnath Temple', location: 'Uttarakhand', img: 'https://images.unsplash.com/photo-1614531341608-720875c75d41?auto=format&fit=crop&q=80&w=600', rating: 5.0 },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma',  temple: 'Kashi Vishwanath',      rating: 5, text: 'No more standing for hours! Booked my slot in 2 minutes and walked straight in. Pure bliss.' },
  { name: 'Rahul Mishra',  temple: 'Tirupati Balaji',       rating: 5, text: 'The crowd prediction feature is a game-changer. Went at 7 AM as suggested — almost no queue.' },
  { name: 'Anita Joshi',   temple: 'Shirdi Sai Baba Mandir',rating: 4, text: 'Nearby hotels list saved us so much time planning. Highly recommended for family pilgrimages.' },
];

const Home = () => {
  const [popularTemples, setPopularTemples] = useState(POPULAR_TEMPLES);

  useEffect(() => {
    API.get('/temples')
      .then(res => {
        if (res.data && res.data.length > 0) {
          setPopularTemples(res.data.slice(0, 3));
        }
      })
      .catch(err => console.log('Could not fetch temples for home page', err));
  }, []);

  return (
    <div className="home fade-in">
      {/* 1. Navbar is handled globally in AppRoutes */}
      
      {/* 2. Hero Section */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-particles">
          {[...Array(14)].map((_, i) => (
            <span key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
              fontSize: `${6 + Math.random() * 10}px`,
            }} />
          ))}
        </div>
        <div className="container hero-content">
          <span className="hero-badge"><Sparkles size={14} /> Divine Darshan Awaits</span>
          <h1 className="hero-title">Plan Your Perfect<br />Pilgrimage</h1>
          <p className="hero-subtitle">
            Search temples, book darshan slots, get QR tickets, and explore nearby services —
            all in one sacred app designed for every devotee.
          </p>
          <div className="hero-cta-row">
            <Link to="/temples" className="btn btn-primary hero-cta">
              Explore Temples <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-outline hero-cta-secondary">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="how-section">
        <div className="container">
          <span className="section-eyebrow">Simple Process</span>
          <h2 className="section-title">How Darshan Ease Works</h2>
          <div className="how-steps">
            {STEPS.map((step, i) => (
              <div key={i} className="how-step">
                <div className="how-step-number">{i + 1}</div>
                <div className="how-step-icon"><step.icon size={28} /></div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {i < STEPS.length - 1 && <div className="how-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Top Features */}
      <section className="features-section">
        <div className="container">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Everything You Need for Darshan</h2>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="card feature-card">
                <div className="feature-icon"><f.icon size={26} /></div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Popular Temples */}
      <section className="popular-temples-section" style={{ padding: '5rem 0', backgroundColor: 'var(--bg-card)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-eyebrow">Sacred Destinations</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Popular Temples</h2>
            </div>
            <Link to="/temples" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="temples-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {popularTemples.map(temple => (
              <Link to={`/temples/${temple.id || temple._id}/detail`} key={temple.id || temple._id} className="card temple-card" style={{ padding: 0, overflow: 'hidden', display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ height: '220px', width: '100%', overflow: 'hidden' }}>
                  <img src={temple.img || temple.image || 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&q=80&w=600'} alt={temple.name || temple.templeName} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} className="temple-img-hover" />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{temple.name || temple.templeName}</h3>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)', fontWeight: 600 }}>
                      <Star size={14} fill="currentColor" /> {temple.rating || 4.5}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                    <MapPin size={14} /> {temple.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Nearby Services Highlight */}
      <section className="nearby-highlight-section" style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">Complete Ecosystem</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Find Nearby Services Instantly</h2>
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
              Your pilgrimage is not just about the temple. We provide a curated list of trusted hotels, hygienic food spots, available parking, and local travel options to make your journey hassle-free.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Trusted Hotels & Dharamshalas', 'Pure Veg Restaurants', 'Secure Parking Spots', 'Local Bus & Auto Routes'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 500, color: 'var(--text-color)' }}>
                  <CheckCircle size={20} color="var(--primary)" /> {item}
                </li>
              ))}
            </ul>
            <Link to="/temples" className="btn btn-primary">Plan Your Trip</Link>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', background: 'linear-gradient(145deg, var(--bg-card), rgba(255,255,255,0.6))', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'var(--primary-light)', padding: '1.5rem 1rem', borderRadius: '16px', flex: 1, textAlign: 'center', transition: 'transform 0.3s' }} className="hover-lift">
                  <Navigation size={32} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                  <div style={{ fontWeight: 600, color: 'var(--primary-dark)' }}>Hotels</div>
                </div>
                <div style={{ background: 'var(--primary-light)', padding: '1.5rem 1rem', borderRadius: '16px', flex: 1, textAlign: 'center', transition: 'transform 0.3s' }} className="hover-lift">
                  <Users size={32} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                  <div style={{ fontWeight: 600, color: 'var(--primary-dark)' }}>Food</div>
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1582510003544-4d00b7f7415e?auto=format&fit=crop&q=80&w=600" alt="Nearby Services" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Crowd Prediction */}
      <section className="crowd-prediction-section" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-card)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-eyebrow">Smart Planning</span>
          <h2 className="section-title">AI-Powered Crowd Prediction</h2>
          <p style={{ maxWidth: '650px', margin: '0 auto 3rem auto', color: 'var(--text-light)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Avoid the rush! Our intelligent algorithm analyzes historical data and live inputs to give you an hour-by-hour crowd forecast so you can choose the most peaceful time for your Darshan.
          </p>
          
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 2rem', position: 'relative', overflow: 'hidden' }}>
            <TrendingUp size={150} color="var(--primary)" style={{ opacity: 0.05, position: 'absolute', right: '-20px', bottom: '-20px' }} />
            <h3 style={{ marginBottom: '2rem', color: 'var(--text-color)' }}>Expected Crowd Today</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '160px', gap: '8px', position: 'relative', zIndex: 1 }}>
              {[30, 45, 80, 100, 90, 60, 40, 20, 15, 25, 40, 30].map((height, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', group: 'hover' }}>
                  <div style={{ 
                    width: '100%', 
                    maxWidth: '40px',
                    height: `${height}%`, 
                    background: height > 80 ? '#ef4444' : height > 50 ? '#f59e0b' : 'var(--primary)',
                    borderRadius: '6px 6px 0 0',
                    transition: 'height 1s ease, filter 0.3s ease',
                    cursor: 'pointer'
                  }} className="bar-hover"></div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 500 }}>{i + 6}AM</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem', fontSize: '0.95rem', fontWeight: 500 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--primary)' }}></span> Low</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }}></span> Medium</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }}></span> High</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials-section" style={{ padding: '6rem 0' }}>
        <div className="container">
          <span className="section-eyebrow">Devotee Stories</span>
          <h2 className="section-title">What Devotees Say</h2>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(t.rating)].map((_, si) => <Star key={si} size={14} fill="currentColor" />)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.temple}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. App Promotion */}
      <section className="app-promo-section" style={{ padding: '0 0 5rem 0' }}>
        <div className="container">
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', 
            borderRadius: '32px', 
            padding: '4rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            color: 'white', 
            position: 'relative', 
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0,0,0,0.15)'
          }}>
            <div style={{ position: 'absolute', top: '-100px', right: '-50px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }}></div>
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }}></div>
            
            <div style={{ maxWidth: '500px', zIndex: 1 }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.25rem', color: 'white', lineHeight: 1.2 }}>Get Darshan Ease in Your Pocket</h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', opacity: 0.9, lineHeight: 1.6 }}>Download our mobile app for instant notifications, offline QR tickets, and seamless travel planning on the go. Experience spirituality without the hassle.</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button className="btn hover-lift" style={{ background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600, padding: '0.75rem 1.5rem', borderRadius: '50px' }}>
                  <Smartphone size={20} /> App Store
                </button>
                <button className="btn hover-lift" style={{ background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600, padding: '0.75rem 1.5rem', borderRadius: '50px' }}>
                  <Download size={20} /> Google Play
                </button>
              </div>
            </div>
            
            <div style={{ zIndex: 1, display: 'flex', gap: '2rem', justifyContent: 'center', flex: 1 }} className="hide-on-mobile">
              <div style={{ 
                width: '260px', 
                height: '520px', 
                background: 'white', 
                borderRadius: '36px', 
                border: '10px solid rgba(255,255,255,0.2)', 
                boxShadow: '0 25px 50px rgba(0,0,0,0.3)', 
                padding: '1rem', 
                display: 'flex', 
                flexDirection: 'column',
                transform: 'rotate(-5deg)'
              }}>
                <div style={{ background: 'var(--bg-color)', flex: 1, borderRadius: '20px', padding: '1rem', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ width: '100%', height: '140px', borderRadius: '12px', background: 'var(--primary-light)', marginBottom: '1.5rem' }}></div>
                  <div style={{ width: '70%', height: '16px', borderRadius: '8px', background: 'var(--border-color)', marginBottom: '0.75rem' }}></div>
                  <div style={{ width: '40%', height: '16px', borderRadius: '8px', background: 'var(--border-color)', marginBottom: '2rem' }}></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ height: '70px', borderRadius: '12px', background: 'var(--primary-light)' }}></div>
                    <div style={{ height: '70px', borderRadius: '12px', background: 'var(--primary-light)' }}></div>
                  </div>
                  <div style={{ width: '100%', height: '80px', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <h2>Ready for a Blessed Darshan?</h2>
          <p>Join thousands of devotees who plan their pilgrimage smarter with Darshan Ease.</p>
          <Link to="/temples" className="btn btn-primary hero-cta" style={{ transform: 'scale(1.05)' }}>
            Book Your Slot Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 12. Footer is handled globally in AppRoutes */}
    </div>
  );
};

export default Home;
