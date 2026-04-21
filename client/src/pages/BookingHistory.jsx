import { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import API from '../utils/api';
import BookingCard from '../components/BookingCard';
import LoadingSpinner from '../components/LoadingSpinner';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings/my');
      setBookings(res.data.bookings || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await API.put(`/bookings/${bookingId}/cancel`);
      addToast('Booking cancelled', 'success');
      fetchBookings();
    } catch (err) { addToast(err.message || 'Failed', 'error'); }
  };

  if (loading) return <LoadingSpinner />;

  const upcoming = bookings.filter(b => b.status === 'confirmed');
  const past = bookings.filter(b => b.status !== 'confirmed');

  return (
    <div className="page-wrapper">
      <div className="container" style={{maxWidth:'800px'}}>
        <h1 className="section-title animate-fade-in-up">📋 My Bookings</h1>
        <p className="section-subtitle animate-fade-in-up">View and manage your ride bookings</p>

        {bookings.length === 0 ? (
          <div className="empty-state animate-fade-in">
            <div className="empty-icon">🎫</div>
            <h3>No bookings yet</h3>
            <p>Search for rides and book your first seat!</p>
          </div>
        ) : (
          <>
            {upcoming.length > 0 && (
              <section style={{marginBottom:'var(--space-2xl)'}}>
                <h2 style={{fontSize:'var(--font-size-xl)',marginBottom:'var(--space-lg)',color:'var(--accent-primary)'}}>
                  🟢 Upcoming ({upcoming.length})
                </h2>
                <div className="stagger-children" style={{display:'flex',flexDirection:'column',gap:'var(--space-lg)'}}>
                  {upcoming.map(b => <BookingCard key={b._id} booking={b} onCancel={handleCancel} />)}
                </div>
              </section>
            )}
            {past.length > 0 && (
              <section>
                <h2 style={{fontSize:'var(--font-size-xl)',marginBottom:'var(--space-lg)',color:'var(--text-secondary)'}}>
                  Past Bookings ({past.length})
                </h2>
                <div style={{display:'flex',flexDirection:'column',gap:'var(--space-lg)'}}>
                  {past.map(b => <BookingCard key={b._id} booking={b} onCancel={handleCancel} showCancelBtn={false} />)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;
