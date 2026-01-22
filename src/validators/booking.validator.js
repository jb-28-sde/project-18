/**
 * Booking Validator
 */

const { body, param } = require('express-validator');

const createBookingValidator = [
  body('showTimeId')
    .isUUID()
    .withMessage('Valid show time ID required'),

  body('seats')
    .isArray({ min: 1 })
    .withMessage('Seats must be a non-empty array'),
];

const cancelBookingValidator = [
  param('bookingId')
    .isUUID()
    .withMessage('Valid booking ID required'),
];

const getMovieBookingsValidator = [
  param('movieId')
    .isUUID()
    .withMessage('Valid movie ID required'),
];

module.exports = {
  createBookingValidator,
  cancelBookingValidator,
  getMovieBookingsValidator
};
