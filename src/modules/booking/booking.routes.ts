import express from 'express';
import auth from '../../middlewares/auth.middleware';
import { createBookingController } from './booking.controller';


const bookingRoutes = express.Router();


bookingRoutes.post('/bookings', auth() , createBookingController.createBooking);


export default bookingRoutes;