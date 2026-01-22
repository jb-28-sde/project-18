/**
 * Booking Controller
 */

const bookingService = require('../services/booking.service');
const { success, created } = require('../utils/response');

const createBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.createBooking(
      req.user.userId,
      req.body
    );
    return created(res, booking, 'Booking created');
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (req, res, next) => {
  try {
    await bookingService.cancelBooking(
      req.user.userId,
      req.params.bookingId
    );
    return success(res, null, 'Booking cancelled');
  } catch (error) {
    next(error);
  }
};

const getMovieBookings = async (req, res, next) => {
  try {
    const bookings = await bookingService.getMovieBookings(
      req.params.movieId
    );
    return success(res, bookings, 'Bookings fetched');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  cancelBooking,
  getMovieBookings
};
