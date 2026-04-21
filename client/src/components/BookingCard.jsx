import './BookingCard.css';

const BookingCard = ({ booking, onCancel, showCancelBtn = true }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  };

  const ride = booking.ride;
  const canCancel = booking.status === 'confirmed' && showCancelBtn;

  return (
    <div className="booking-card glass-card" id={`booking-${booking._id}`}>
      <div className="booking-header">
        <div className="booking-route">
          <span className="booking-source">{ride?.source}</span>
          <span className="booking-arrow">→</span>
          <span className="booking-dest">{ride?.destination}</span>
        </div>
        <span className={`badge badge-${booking.status}`}>
          {booking.status}
        </span>
      </div>

      <div className="booking-info">
        <div className="booking-detail">
          <span>📅</span>
          <span>{ride?.departureTime ? formatDate(ride.departureTime) : 'N/A'}</span>
        </div>
        <div className="booking-detail">
          <span>⏰</span>
          <span>{ride?.departureTime ? formatTime(ride.departureTime) : 'N/A'}</span>
        </div>
        <div className="booking-detail">
          <span>💺</span>
          <span>{booking.seatsBooked} seat(s) booked</span>
        </div>
        <div className="booking-detail">
          <span>💰</span>
          <span>₹{(ride?.pricePerSeat || 0) * booking.seatsBooked} total</span>
        </div>
      </div>

      {ride?.driver && (
        <div className="booking-driver">
          <div className="driver-avatar">
            {ride.driver.name?.charAt(0)?.toUpperCase() || 'D'}
          </div>
          <div>
            <div className="driver-name">{ride.driver.name}</div>
            <div className="driver-contact">{ride.driver.phone}</div>
          </div>
        </div>
      )}

      <div className="booking-meta">
        <span className="booking-date">Booked: {formatDate(booking.createdAt)}</span>
        {canCancel && (
          <button
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(booking._id)}
            id={`cancel-booking-${booking._id}`}
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
