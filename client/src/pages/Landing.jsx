import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-grid-pattern"></div>
        </div>
        <div className="hero-content container">
          <div className="hero-text">
            <div className="hero-badge animate-fade-in">
              🌿 Sustainable Community Transport
            </div>
            <h1 className="hero-title animate-fade-in-up">
              Share Rides,<br />
              <span className="hero-gradient-text">Build Communities</span>
            </h1>
            <p className="hero-subtitle animate-fade-in-up">
              Affordable and reliable ride-sharing for rural and semi-urban commuters. 
              Connect with local vehicle owners and save on your daily travel.
            </p>
            <div className="hero-actions animate-fade-in-up">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-primary btn-lg" id="hero-dashboard-btn">
                  Go to Dashboard →
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg" id="hero-signup-btn">
                    Get Started Free →
                  </Link>
                  <Link to="/search" className="btn btn-secondary btn-lg" id="hero-search-btn">
                    🔍 Find a Ride
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-visual animate-fade-in">
            <div className="hero-card-stack">
              <div className="hero-float-card card-1">
                <span className="float-card-icon">🚗</span>
                <div>
                  <div className="float-card-title">Delhi → Agra</div>
                  <div className="float-card-sub">3 seats • ₹150/seat</div>
                </div>
              </div>
              <div className="hero-float-card card-2">
                <span className="float-card-icon">🛺</span>
                <div>
                  <div className="float-card-title">Pune → Lonavala</div>
                  <div className="float-card-sub">2 seats • ₹80/seat</div>
                </div>
              </div>
              <div className="hero-float-card card-3">
                <span className="float-card-icon">🚐</span>
                <div>
                  <div className="float-card-title">Jaipur → Ajmer</div>
                  <div className="float-card-sub">5 seats • ₹120/seat</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" id="stats-section">
        <div className="container">
          <div className="grid-4 stagger-children">
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">500+</div>
              <div className="stat-label">Rides Shared</div>
            </div>
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">200+</div>
              <div className="stat-label">Active Drivers</div>
            </div>
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">50+</div>
              <div className="stat-label">Routes Covered</div>
            </div>
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">₹2L+</div>
              <div className="stat-label">Savings for Riders</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How RideShare Works</h2>
            <p className="section-subtitle">Simple, safe, and community-driven</p>
          </div>
          <div className="grid-3 stagger-children">
            <div className="feature-card glass-card animate-fade-in-up">
              <div className="feature-icon-wrap">
                <span className="feature-icon">🔍</span>
              </div>
              <h3 className="feature-title">Search & Find</h3>
              <p className="feature-desc">
                Enter your route and find rides shared by local vehicle owners heading your way.
              </p>
            </div>
            <div className="feature-card glass-card animate-fade-in-up">
              <div className="feature-icon-wrap">
                <span className="feature-icon">📱</span>
              </div>
              <h3 className="feature-title">Book Instantly</h3>
              <p className="feature-desc">
                Reserve your seat with one click. Get driver details and ride confirmation instantly.
              </p>
            </div>
            <div className="feature-card glass-card animate-fade-in-up">
              <div className="feature-icon-wrap">
                <span className="feature-icon">🚗</span>
              </div>
              <h3 className="feature-title">Ride & Save</h3>
              <p className="feature-desc">
                Travel comfortably at a fraction of the cost. Help reduce congestion and emissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Drivers Section */}
      <section className="drivers-section" id="drivers-section">
        <div className="container">
          <div className="drivers-content">
            <div className="drivers-text">
              <h2 className="section-title">Own a Vehicle? <span className="hero-gradient-text">Earn Extra Income</span></h2>
              <p className="section-subtitle">
                Register as a driver, list your daily commute, and earn by sharing empty seats. 
                It's free to join and you set your own prices.
              </p>
              <ul className="drivers-benefits">
                <li>💰 Set your own price per seat</li>
                <li>📅 Create recurring rides for daily commutes</li>
                <li>👥 View and manage passenger bookings</li>
                <li>📊 Track earnings from your dashboard</li>
              </ul>
              {!isAuthenticated && (
                <Link to="/register" className="btn btn-primary btn-lg">
                  Register as Driver →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <h2 className="cta-title">Ready to Start Sharing Rides?</h2>
            <p className="cta-desc">
              Join thousands of commuters already saving money and reducing their carbon footprint.
            </p>
            {!isAuthenticated && (
              <div className="cta-actions">
                <Link to="/register" className="btn btn-primary btn-lg">
                  Create Free Account
                </Link>
                <Link to="/search" className="btn btn-secondary btn-lg">
                  Browse Rides
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
