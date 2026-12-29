import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Menu, X, User, LogOut, LayoutDashboard, Ticket, MapPin, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const { userInfo, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [dropOpen,   setDropOpen]   = useState(false);
  const dropRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    setUserInfo(null);
    navigate('/');
    setMenuOpen(false);
    setDropOpen(false);
  };

  const role = userInfo?.role;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          🕌 <span>Darshan<strong>Ease</strong></span>
        </Link>

        {/* Desktop nav links */}
        <div className="navbar-links">
          <Link to="/temples" className="nav-link"><MapPin size={15} /> Temples</Link>

          {userInfo ? (
            <>
              <Link to="/history"   className="nav-link"><Ticket size={15} /> My Bookings</Link>

              {role === 'Admin'     && <Link to="/admin"     className="nav-link">⚙️ Admin</Link>}
              {role === 'Organizer' && <Link to="/organizer" className="nav-link">🗓 Organizer</Link>}

              {/* Profile dropdown */}
              <div className="nav-dropdown" ref={dropRef}>
                <button className="nav-avatar-btn" onClick={() => setDropOpen(p => !p)}>
                  <div className="nav-avatar">{userInfo.name?.[0]?.toUpperCase() || 'U'}</div>
                  <span className="nav-name">{userInfo.name?.split(' ')[0]}</span>
                  <ChevronDown size={14} className={dropOpen ? 'rotated' : ''} />
                </button>
                {dropOpen && (
                  <div className="nav-dropdown-menu fade-in">
                    <Link to="/dashboard" className="nav-dropdown-item" onClick={() => setDropOpen(false)}>
                      <LayoutDashboard size={14} /> Dashboard
                    </Link>
                    <Link to="/profile" className="nav-dropdown-item" onClick={() => setDropOpen(false)}>
                      <User size={14} /> My Profile
                    </Link>
                    <div className="nav-dropdown-divider" />
                    <button className="nav-dropdown-item nav-logout" onClick={handleLogout}>
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login"    className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary nav-cta">Get Started</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="nav-hamburger" onClick={() => setMenuOpen(p => !p)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="nav-mobile-menu fade-in">
          <Link to="/temples"   className="nav-mobile-link" onClick={() => setMenuOpen(false)}><MapPin size={15} /> Temples</Link>
          {userInfo ? (
            <>
              <Link to="/dashboard" className="nav-mobile-link" onClick={() => setMenuOpen(false)}><LayoutDashboard size={15} /> Dashboard</Link>
              <Link to="/history"   className="nav-mobile-link" onClick={() => setMenuOpen(false)}><Ticket size={15} /> My Bookings</Link>
              <Link to="/profile"   className="nav-mobile-link" onClick={() => setMenuOpen(false)}><User size={15} /> My Profile</Link>
              {role === 'Admin'     && <Link to="/admin"     className="nav-mobile-link" onClick={() => setMenuOpen(false)}>⚙️ Admin</Link>}
              {role === 'Organizer' && <Link to="/organizer" className="nav-mobile-link" onClick={() => setMenuOpen(false)}>🗓 Organizer</Link>}
              <button className="nav-mobile-link nav-logout" onClick={handleLogout}><LogOut size={15} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    className="nav-mobile-link" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="nav-mobile-link" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
