/**
 * Booking Routes
 */

const express = require('express');
const router = express.Router();

const bookingController = require('../controllers/booking.controller');
const { authenticate } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
  createBookingValidator,
  cancelBookingValidator,
  getMovieBookingsValidator
} = require('../validators/booking.validator');

// CREATE booking
router.post(
  '/',
  authenticate,
  createBookingValidator,
  validate,
  bookingController.createBooking
);

// CANCEL booking
router.post(
  '/:bookingId/cancel',
  authenticate,
  cancelBookingValidator,
  validate,
  bookingController.cancelBooking
);

// GET movie bookings
router.get(
  '/movie/:movieId',
  authenticate,
  getMovieBookingsValidator,
  validate,
  bookingController.getMovieBookings
);

module.exports = router;
