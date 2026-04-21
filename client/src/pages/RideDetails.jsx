import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import API from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './RideDetails.css';

const RideDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [seats, setSeats] = useState(1);
  const [bookings, setBookings] = useState([]);

  useEffect(() => { fetchRide(); }, [id]);

  const fetchRide = async () => {
    try {
      const res = await API.get(`/rides/${id}`);
      setRide(res.data.ride);
      if (user?.role === 'driver' && res.data.ride.driver?._id === user?._id) {
        const bRes = await API.get(`/bookings/ride/${id}`);
        setBookings(bRes.data.bookings || []);
      }
    } catch (err) {
      addToast('Ride not found', 'error');
      navigate('/search');
    } finally { setLoading(false); }
  };

  const handleBook = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setBooking(true);
    try {
      await API.post('/bookings', { rideId: id, seatsBooked: seats });
      addToast('Ride booked successfully! 🎉', 'success');
      fetchRide();
    } catch (err) {
      addToast(err.message || 'Booking failed', 'error');
    } finally { setBooking(false); }
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fmtTime = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const icons = { car: '🚗', bike: '🏍️', auto: '🛺', van: '🚐', bus: '🚌' };

  if (loading) return <LoadingSpinner />;
  if (!ride) return null;

  const isOwner = user?._id === ride.driver?._id;
  const canBook = isAuthenticated && !isOwner && ride.status === 'active' && ride.availableSeats > 0;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="ride-detail-page animate-fade-in-up">
          <div className="ride-detail-main">
            <div className="ride-detail-card glass-card">
              <div className="rd-header">
                <h1 className="rd-route">
                  <span className="text-accent">{ride.source}</span>
                  <span className="rd-arrow"> → </span>
                  <span style={{color:'var(--accent-secondary)'}}>{ride.destination}</span>
                </h1>
                <span className={`badge badge-${ride.status}`}>{ride.status}</span>
              </div>

              <div className="rd-info-grid">
                <div className="rd-info-item">
                  <span className="rd-info-icon">📅</span>
                  <div><div className="rd-info-label">Date</div><div className="rd-info-value">{fmt(ride.departureTime)}</div></div>
                </div>
                <div className="rd-info-item">
                  <span className="rd-info-icon">⏰</span>
                  <div><div className="rd-info-label">Time</div><div className="rd-info-value">{fmtTime(ride.departureTime)}</div></div>
                </div>
                <div className="rd-info-item">
                  <span className="rd-info-icon">{icons[ride.vehicle?.type] || '🚗'}</span>
                  <div><div className="rd-info-label">Vehicle</div><div className="rd-info-value">{ride.vehicle?.model} ({ride.vehicle?.type})</div></div>
                </div>
                <div className="rd-info-item">
                  <span className="rd-info-icon">🔢</span>
                  <div><div className="rd-info-label">License</div><div className="rd-info-value">{ride.vehicle?.licensePlate}</div></div>
                </div>
              </div>

              <div className="rd-seats">
                <div className="rd-seats-bar">
                  <div className="rd-seats-fill" style={{width: `${((ride.totalSeats - ride.availableSeats) / ride.totalSeats) * 100}%`}}></div>
                </div>
                <div className="rd-seats-text">
                  <span>💺 {ride.availableSeats} of {ride.totalSeats} seats available</span>
                </div>
              </div>

              {ride.notes && (
                <div className="rd-notes">
                  <strong>Notes:</strong> {ride.notes}
                </div>
              )}
            </div>

            {isOwner && bookings.length > 0 && (
              <div className="rd-bookings glass-card">
                <h3>📋 Passenger Bookings ({bookings.length})</h3>
                <div className="rd-booking-list">
                  {bookings.map(b => (
                    <div key={b._id} className="rd-booking-item">
                      <div className="driver-avatar">{b.passenger?.name?.charAt(0)}</div>
                      <div>
                        <div className="driver-name">{b.passenger?.name}</div>
                        <div style={{fontSize:'var(--font-size-xs)', color:'var(--text-muted)'}}>{b.passenger?.phone} • {b.seatsBooked} seat(s)</div>
                      </div>
                      <span className={`badge badge-${b.status}`}>{b.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="ride-detail-sidebar">
            <div className="rd-driver-card glass-card">
              <h3>Driver</h3>
              <div className="rd-driver-info">
                <div className="rd-driver-avatar">{ride.driver?.name?.charAt(0)?.toUpperCase()}</div>
                <div>
                  <div className="rd-driver-name">{ride.driver?.name}</div>
                  <div className="rd-driver-contact">📞 {ride.driver?.phone}</div>
                  <div className="rd-driver-contact">✉️ {ride.driver?.email}</div>
                </div>
              </div>
              {ride.driver?.bio && <p className="rd-driver-bio">{ride.driver.bio}</p>}
            </div>

            <div className="rd-price-card glass-card">
              <div className="rd-price-label">Price per seat</div>
              <div className="rd-price-value">₹{ride.pricePerSeat}</div>
              {canBook && (
                <>
                  <div className="form-group" style={{marginTop:'var(--space-lg)'}}>
                    <label className="form-label">Seats</label>
                    <select className="form-select" value={seats} onChange={e => setSeats(Number(e.target.value))} id="seat-select">
                      {[...Array(Math.min(ride.availableSeats, 5))].map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rd-total">
                    Total: <strong>₹{ride.pricePerSeat * seats}</strong>
                  </div>
                  <button className="btn btn-primary btn-block btn-lg" onClick={handleBook} disabled={booking} id="book-btn">
                    {booking ? '⏳ Booking...' : '🎫 Book Now'}
                  </button>
                </>
              )}
              {!isAuthenticated && (
                <button className="btn btn-primary btn-block" onClick={() => navigate('/login')}>Login to Book</button>
              )}
              {ride.status !== 'active' && (
                <p className="rd-unavailable">This ride is no longer available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideDetails;
