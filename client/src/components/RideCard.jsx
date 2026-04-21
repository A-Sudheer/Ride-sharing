import { Link } from 'react-router-dom';
import './RideCard.css';

const RideCard = ({ ride }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short'
    });
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  };

  const vehicleIcons = {
    car: '🚗', bike: '🏍️', auto: '🛺', van: '🚐', bus: '🚌'
  };

  return (
    <div className="ride-card glass-card" id={`ride-card-${ride._id}`}>
      <div className="ride-card-header">
        <div className="ride-route">
          <div className="route-point">
            <div className="route-dot source"></div>
            <div className="route-name">{ride.source}</div>
          </div>
          <div className="route-line">
            <div className="route-arrow">→</div>
          </div>
          <div className="route-point">
            <div className="route-dot destination"></div>
            <div className="route-name">{ride.destination}</div>
          </div>
        </div>
        <span className={`badge badge-${ride.status}`}>
          <span className={`status-dot ${ride.status}`}></span>
          {ride.status}
        </span>
      </div>

      <div className="ride-card-details">
        <div className="ride-detail">
          <span className="detail-icon">📅</span>
          <span>{formatDate(ride.departureTime)}</span>
        </div>
        <div className="ride-detail">
          <span className="detail-icon">⏰</span>
          <span>{formatTime(ride.departureTime)}</span>
        </div>
        <div className="ride-detail">
          <span className="detail-icon">{vehicleIcons[ride.vehicle?.type] || '🚗'}</span>
          <span>{ride.vehicle?.model || 'Vehicle'}</span>
        </div>
        <div className="ride-detail">
          <span className="detail-icon">💺</span>
          <span>{ride.availableSeats}/{ride.totalSeats} seats</span>
        </div>
      </div>

      <div className="ride-card-footer">
        <div className="ride-driver">
          <div className="driver-avatar">
            {ride.driver?.name?.charAt(0)?.toUpperCase() || 'D'}
          </div>
          <span className="driver-name">{ride.driver?.name || 'Driver'}</span>
        </div>
        <div className="ride-price">
          <span className="price-label">per seat</span>
          <span className="price-value">₹{ride.pricePerSeat}</span>
        </div>
      </div>

      <Link to={`/ride/${ride._id}`} className="btn btn-primary btn-block ride-card-btn">
        View Details
      </Link>
    </div>
  );
};

export default RideCard;
