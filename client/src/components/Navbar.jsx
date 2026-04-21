import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout, isDriver } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-brand" id="navbar-brand">
          <span className="brand-icon">🚗</span>
          <span className="brand-text">Ride<span className="brand-accent">Share</span></span>
        </Link>

        <button
          className={`navbar-toggle ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          id="navbar-toggle"
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${mobileOpen ? 'open' : ''}`}>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link" onClick={() => setMobileOpen(false)}>
                📊 Dashboard
              </Link>
              <Link to="/search" className="nav-link" onClick={() => setMobileOpen(false)}>
                🔍 Find Rides
              </Link>
              {isDriver && (
                <>
                  <Link to="/create-ride" className="nav-link" onClick={() => setMobileOpen(false)}>
                    ➕ Create Ride
                  </Link>
                  <Link to="/my-rides" className="nav-link" onClick={() => setMobileOpen(false)}>
                    🚘 My Rides
                  </Link>
                </>
              )}
              <Link to="/bookings" className="nav-link" onClick={() => setMobileOpen(false)}>
                📋 Bookings
              </Link>
              <div className="nav-divider"></div>
              <Link to="/profile" className="nav-user" onClick={() => setMobileOpen(false)}>
                <div className="nav-avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="nav-user-info">
                  <span className="nav-user-name">{user?.name}</span>
                  <span className={`badge badge-${user?.role}`}>{user?.role}</span>
                </div>
              </Link>
              <button className="btn btn-secondary btn-sm" onClick={handleLogout} id="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/search" className="nav-link" onClick={() => setMobileOpen(false)}>
                🔍 Find Rides
              </Link>
              <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMobileOpen(false)} id="login-btn">
                Log In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)} id="register-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
