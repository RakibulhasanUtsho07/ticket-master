import express from 'express';
import auth from '../../middlewares/auth.middleware';
import { createBookingController } from './booking.controller';


const bookingRoutes = express.Router();


bookingRoutes.post('/bookings', auth() , createBookingController.createBooking);
bookingRoutes.get('/my-bookings', auth() , createBookingController.getMyBookings);
bookingRoutes.delete('/cancel-booking/:id', auth() , createBookingController.cancelBooking);


export default bookingRoutes;