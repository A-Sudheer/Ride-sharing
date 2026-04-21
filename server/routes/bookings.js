const express = require('express');
const router = express.Router();
const { bookRide, getMyBookings, cancelBooking, getRideBookings } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// All routes require auth
router.use(protect);

// Passenger routes
router.post('/', bookRide);
router.get('/my', getMyBookings);
router.put('/:id/cancel', cancelBooking);

// Driver route - get bookings for a specific ride
router.get('/ride/:rideId', authorize('driver'), getRideBookings);

module.exports = router;
