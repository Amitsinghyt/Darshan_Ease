const express = require('express');
const {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, createBooking).get(protect, getMyBookings);
router.route('/all').get(protect, admin, getAllBookings);
router.route('/:id').get(protect, getBookingById).delete(protect, cancelBooking);

module.exports = router;
