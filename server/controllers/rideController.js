const { validationResult } = require('express-validator');
const Ride = require('../models/Ride');
const Vehicle = require('../models/Vehicle');

// @desc    Create a ride
// @route   POST /api/rides
exports.createRide = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    // Verify vehicle belongs to driver
    const vehicle = await Vehicle.findById(req.body.vehicle);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }
    if (vehicle.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Vehicle does not belong to you' });
    }

    const ride = await Ride.create({
      driver: req.user._id,
      vehicle: req.body.vehicle,
      source: req.body.source,
      destination: req.body.destination,
      departureTime: req.body.departureTime,
      availableSeats: req.body.availableSeats || vehicle.capacity,
      totalSeats: vehicle.capacity,
      pricePerSeat: req.body.pricePerSeat,
      recurring: req.body.recurring || false,
      notes: req.body.notes || ''
    });

    const populatedRide = await Ride.findById(ride._id)
      .populate('driver', 'name email phone avatar')
      .populate('vehicle', 'type model licensePlate capacity color');

    res.status(201).json({ success: true, ride: populatedRide });
  } catch (error) {
    next(error);
  }
};

// @desc    Search rides
// @route   GET /api/rides/search
exports.searchRides = async (req, res, next) => {
  try {
    const { source, destination, date } = req.query;
    const query = { status: 'active', availableSeats: { $gt: 0 } };

    if (source) {
      query.source = { $regex: source, $options: 'i' };
    }
    if (destination) {
      query.destination = { $regex: destination, $options: 'i' };
    }
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.departureTime = { $gte: searchDate, $lt: nextDay };
    }

    // Only show future rides
    if (!date) {
      query.departureTime = { $gte: new Date() };
    }

    const rides = await Ride.find(query)
      .populate('driver', 'name email phone avatar')
      .populate('vehicle', 'type model licensePlate capacity color')
      .sort('departureTime');

    res.json({ success: true, count: rides.length, rides });
  } catch (error) {
    next(error);
  }
};

// @desc    Get driver's posted rides
// @route   GET /api/rides/my
exports.getMyRides = async (req, res, next) => {
  try {
    const rides = await Ride.find({ driver: req.user._id })
      .populate('vehicle', 'type model licensePlate capacity color')
      .sort('-createdAt');

    res.json({ success: true, count: rides.length, rides });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single ride
// @route   GET /api/rides/:id
exports.getRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('driver', 'name email phone avatar bio')
      .populate('vehicle', 'type model licensePlate capacity color');

    if (!ride) {
      return res.status(404).json({ success: false, message: 'Ride not found' });
    }

    res.json({ success: true, ride });
  } catch (error) {
    next(error);
  }
};

// @desc    Update ride
// @route   PUT /api/rides/:id
exports.updateRide = async (req, res, next) => {
  try {
    let ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ success: false, message: 'Ride not found' });
    }

    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    ride = await Ride.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
      .populate('driver', 'name email phone avatar')
      .populate('vehicle', 'type model licensePlate capacity color');

    res.json({ success: true, ride });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel ride
// @route   DELETE /api/rides/:id
exports.cancelRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ success: false, message: 'Ride not found' });
    }

    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    ride.status = 'cancelled';
    await ride.save();

    // Also cancel all bookings for this ride
    const Booking = require('../models/Booking');
    await Booking.updateMany(
      { ride: ride._id, status: 'confirmed' },
      { status: 'cancelled' }
    );

    res.json({ success: true, message: 'Ride cancelled successfully' });
  } catch (error) {
    next(error);
  }
};
