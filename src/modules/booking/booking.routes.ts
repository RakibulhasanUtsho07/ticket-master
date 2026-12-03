import express from 'express';
import auth from '../../middlewares/auth.middleware';
import { createBookingController } from './booking.controller';

const bookingRoutes = express.Router();

bookingRoutes.post('/', auth(), createBookingController.createBooking);
bookingRoutes.get('/', auth(), createBookingController.getMyBookings);
bookingRoutes.patch('/:id/cancel', auth(), createBookingController.cancelBooking);

export default bookingRoutes;