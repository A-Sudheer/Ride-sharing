import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../components/Toast';
import API from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './MyRides.css';

const MyRides = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => { fetchRides(); }, []);

  const fetchRides = async () => {
    try {
      const res = await API.get('/rides/driver/my');
      setRides(res.data.rides || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleCancel = async (rideId) => {
    if (!window.confirm('Cancel this ride? All bookings will also be cancelled.')) return;
    try {
      await API.delete(`/rides/${rideId}`);
      addToast('Ride cancelled', 'success');
      fetchRides();
    } catch (err) { addToast(err.message || 'Failed', 'error'); }
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const fmtTime = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="my-rides-header animate-fade-in-up">
          <div>
            <h1 className="section-title">🚘 My Rides</h1>
            <p className="section-subtitle">Manage your posted rides</p>
          </div>
          <Link to="/create-ride" className="btn btn-primary">➕ Create Ride</Link>
        </div>

        {rides.length === 0 ? (
          <div className="empty-state animate-fade-in">
            <div className="empty-icon">🛣️</div>
            <h3>No rides posted yet</h3>
            <p>Create your first ride to start sharing</p>
            <Link to="/create-ride" className="btn btn-primary">Create Ride</Link>
          </div>
        ) : (
          <div className="my-rides-list stagger-children">
            {rides.map(ride => (
              <div key={ride._id} className="my-ride-item glass-card animate-fade-in-up">
                <div className="my-ride-top">
                  <div className="my-ride-route">
                    <span className="text-accent">{ride.source}</span>
                    <span className="text-muted"> → </span>
                    <span style={{color:'var(--accent-secondary)'}}>{ride.destination}</span>
                  </div>
                  <span className={`badge badge-${ride.status}`}>{ride.status}</span>
                </div>
                <div className="my-ride-details">
                  <span>📅 {fmt(ride.departureTime)}</span>
                  <span>⏰ {fmtTime(ride.departureTime)}</span>
                  <span>💺 {ride.availableSeats}/{ride.totalSeats}</span>
                  <span>💰 ₹{ride.pricePerSeat}/seat</span>
                  <span>🚗 {ride.vehicle?.model}</span>
                </div>
                <div className="my-ride-actions">
                  <Link to={`/ride/${ride._id}`} className="btn btn-secondary btn-sm">View Details</Link>
                  {ride.status === 'active' && (
                    <button className="btn btn-danger btn-sm" onClick={() => handleCancel(ride._id)}>Cancel Ride</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRides;
