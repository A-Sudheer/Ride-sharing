import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isDriver } = useAuth();
  const [stats, setStats] = useState({ rides: 0, bookings: 0, active: 0 });
  const [recentRides, setRecentRides] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      if (isDriver) {
        const ridesRes = await API.get('/rides/driver/my');
        const rides = ridesRes.data.rides || [];
        setRecentRides(rides.slice(0, 3));
        setStats({
          rides: rides.length,
          active: rides.filter(r => r.status === 'active').length,
          bookings: 0
        });
      }
      const bookingsRes = await API.get('/bookings/my');
      const bookings = bookingsRes.data.bookings || [];
      setRecentBookings(bookings.slice(0, 3));
      setStats(prev => ({ ...prev, bookings: bookings.length }));
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const formatTime = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="dash-header animate-fade-in-up">
          <div>
            <h1 className="dash-greeting">Welcome back, <span className="hero-gradient-text">{user?.name}</span> 👋</h1>
            <p className="dash-role">
              <span className={`badge badge-${user?.role}`}>{user?.role}</span>
              &nbsp; Your ride-sharing dashboard
            </p>
          </div>
          <div className="dash-actions">
            {isDriver && (
              <Link to="/create-ride" className="btn btn-primary">➕ Create Ride</Link>
            )}
            <Link to="/search" className="btn btn-secondary">🔍 Find Rides</Link>
          </div>
        </div>

        <div className="grid-3 dash-stats stagger-children">
          {isDriver && (
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">{stats.rides}</div>
              <div className="stat-label">Total Rides Posted</div>
            </div>
          )}
          {isDriver && (
            <div className="stat-card animate-fade-in-up">
              <div className="stat-value">{stats.active}</div>
              <div className="stat-label">Active Rides</div>
            </div>
          )}
          <div className="stat-card animate-fade-in-up">
            <div className="stat-value">{stats.bookings}</div>
            <div className="stat-label">My Bookings</div>
          </div>
        </div>

        {isDriver && (
          <section className="dash-section animate-fade-in-up">
            <div className="dash-section-header">
              <h2 className="section-title">🚘 Recent Rides</h2>
              <Link to="/my-rides" className="btn btn-secondary btn-sm">View All</Link>
            </div>
            {recentRides.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🛣️</div>
                <h3>No rides posted yet</h3>
                <p>Create your first ride to start earning</p>
                <Link to="/create-ride" className="btn btn-primary">Create Ride</Link>
              </div>
            ) : (
              <div className="dash-ride-list">
                {recentRides.map(ride => (
                  <Link to={`/ride/${ride._id}`} key={ride._id} className="dash-ride-item glass-card">
                    <div className="dash-ride-route">
                      <span className="text-accent">{ride.source}</span>
                      <span className="text-muted"> → </span>
                      <span style={{color:'var(--accent-secondary)'}}>{ride.destination}</span>
                    </div>
                    <div className="dash-ride-meta">
                      <span>📅 {formatDate(ride.departureTime)}</span>
                      <span>⏰ {formatTime(ride.departureTime)}</span>
                      <span>💺 {ride.availableSeats}/{ride.totalSeats}</span>
                      <span className={`badge badge-${ride.status}`}>{ride.status}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="dash-section animate-fade-in-up">
          <div className="dash-section-header">
            <h2 className="section-title">📋 Recent Bookings</h2>
            <Link to="/bookings" className="btn btn-secondary btn-sm">View All</Link>
          </div>
          {recentBookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎫</div>
              <h3>No bookings yet</h3>
              <p>Search for rides and book your first seat</p>
              <Link to="/search" className="btn btn-primary">Find Rides</Link>
            </div>
          ) : (
            <div className="dash-ride-list">
              {recentBookings.map(b => (
                <div key={b._id} className="dash-ride-item glass-card">
                  <div className="dash-ride-route">
                    <span className="text-accent">{b.ride?.source}</span>
                    <span className="text-muted"> → </span>
                    <span style={{color:'var(--accent-secondary)'}}>{b.ride?.destination}</span>
                  </div>
                  <div className="dash-ride-meta">
                    <span>💺 {b.seatsBooked} seat(s)</span>
                    <span>💰 ₹{(b.ride?.pricePerSeat || 0) * b.seatsBooked}</span>
                    <span className={`badge badge-${b.status}`}>{b.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
