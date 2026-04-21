const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { createRide, searchRides, getMyRides, getRide, updateRide, cancelRide } = require('../controllers/rideController');
const { protect, authorize } = require('../middleware/auth');

// Public search
router.get('/search', searchRides);

// Protected routes
router.use(protect);

// Get single ride
router.get('/:id', getRide);

// Driver-only routes
router.post(
  '/',
  authorize('driver'),
  [
    body('vehicle', 'Vehicle ID is required').notEmpty(),
    body('source', 'Source location is required').notEmpty().trim(),
    body('destination', 'Destination is required').notEmpty().trim(),
    body('departureTime', 'Departure time is required').notEmpty(),
    body('pricePerSeat', 'Price per seat is required').isNumeric()
  ],
  createRide
);

router.get('/driver/my', authorize('driver'), getMyRides);
router.put('/:id', authorize('driver'), updateRide);
router.delete('/:id', authorize('driver'), cancelRide);

module.exports = router;
