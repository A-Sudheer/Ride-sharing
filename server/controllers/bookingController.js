const Booking = require('../models/Booking');
const Ride = require('../models/Ride');

// @desc    Book a ride
// @route   POST /api/bookings
exports.bookRide = async (req, res, next) => {
  try {
    const { rideId, seatsBooked } = req.body;
    const seats = seatsBooked || 1;

    // Find the ride
    const ride = await Ride.findById(rideId);
    if (!ride) {
      return res.status(404).json({ success: false, message: 'Ride not found' });
    }

    // Check ride is active
    if (ride.status !== 'active') {
      return res.status(400).json({ success: false, message: 'This ride is no longer active' });
    }

    // Check if driver is trying to book own ride
    if (ride.driver.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot book your own ride' });
    }

    // Check seat availability (prevent overbooking)
    if (ride.availableSeats < seats) {
      return res.status(400).json({
        success: false,
        message: `Only ${ride.availableSeats} seat(s) available`
      });
    }

    // Check for duplicate booking
    const existingBooking = await Booking.findOne({
      ride: rideId,
      passenger: req.user._id,
      status: 'confirmed'
    });
    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'You have already booked this ride'
      });
    }

    // Create booking
    const booking = await Booking.create({
      ride: rideId,
      passenger: req.user._id,
      seatsBooked: seats
    });

    // Update available seats
    ride.availableSeats -= seats;
    await ride.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate({
        path: 'ride',
        populate: [
          { path: 'driver', select: 'name email phone avatar' },
          { path: 'vehicle', select: 'type model licensePlate color' }
        ]
      })
      .populate('passenger', 'name email phone');

    res.status(201).json({ success: true, booking: populatedBooking });
  } catch (error) {
    next(error);
  }
};

// @desc    Get passenger's bookings
// @route   GET /api/bookings/my
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ passenger: req.user._id })
      .populate({
        path: 'ride',
        populate: [
          { path: 'driver', select: 'name email phone avatar' },
          { path: 'vehicle', select: 'type model licensePlate color' }
        ]
      })
      .sort('-createdAt');

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.passenger.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({ success: false, message: 'Booking cannot be cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Restore seats to the ride
    const ride = await Ride.findById(booking.ride);
    if (ride && ride.status === 'active') {
      ride.availableSeats += booking.seatsBooked;
      await ride.save();
    }

    res.json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookings for a specific ride (for driver)
// @route   GET /api/bookings/ride/:rideId
exports.getRideBookings = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.rideId);

    if (!ride) {
      return res.status(404).json({ success: false, message: 'Ride not found' });
    }

    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const bookings = await Booking.find({ ride: req.params.rideId })
      .populate('passenger', 'name email phone avatar')
      .sort('-createdAt');

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    next(error);
  }
};
