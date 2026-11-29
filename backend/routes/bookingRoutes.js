const express = require('express');
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking
} = require('../controllers/bookingController');
const { protectAdmin } = require('../middleware/auth');

// Public route: submit booking
router.post('/', createBooking);

// Protected routes (Admin only)
router.get('/', protectAdmin, getAllBookings);
router.get('/:id', protectAdmin, getBookingById);
router.put('/:id', protectAdmin, updateBooking);
router.delete('/:id', protectAdmin, deleteBooking);

module.exports = router;

