const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { register, login, getMe, updateMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Register
router.post(
  '/register',
  [
    body('name', 'Name is required').notEmpty().trim(),
    body('email', 'Please enter a valid email').isEmail().normalizeEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    body('phone', 'Please enter a valid 10-digit phone number').matches(/^[0-9]{10}$/),
    body('role', 'Role must be passenger or driver').isIn(['passenger', 'driver'])
  ],
  register
);

// Login
router.post(
  '/login',
  [
    body('email', 'Please enter a valid email').isEmail().normalizeEmail(),
    body('password', 'Password is required').notEmpty()
  ],
  login
);

// Get / Update profile
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

module.exports = router;
