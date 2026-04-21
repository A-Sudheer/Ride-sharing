const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { addVehicle, getMyVehicles, updateVehicle, deleteVehicle } = require('../controllers/vehicleController');
const { protect, authorize } = require('../middleware/auth');

// All routes require auth + driver role
router.use(protect);
router.use(authorize('driver'));

router.post(
  '/',
  [
    body('type', 'Vehicle type is required').isIn(['car', 'bike', 'auto', 'van', 'bus']),
    body('model', 'Vehicle model is required').notEmpty().trim(),
    body('licensePlate', 'License plate is required').notEmpty().trim(),
    body('capacity', 'Capacity must be a number between 1 and 50').isInt({ min: 1, max: 50 })
  ],
  addVehicle
);

router.get('/my', getMyVehicles);
router.put('/:id', updateVehicle);
router.delete('/:id', deleteVehicle);

module.exports = router;
