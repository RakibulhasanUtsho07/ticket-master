import type { RequestHandler } from "express";
import { bookingService } from "./booking.service";

const createBooking: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id;    
    const result = await bookingService.createBooking(req.body, userId!);
    res.status(201).json({
      success: true,    
        message: "Booking created successfully",
        data: result,
    });
  }catch(error){
    next(error)
  }
}

export const createBookingController = {
    createBooking
}