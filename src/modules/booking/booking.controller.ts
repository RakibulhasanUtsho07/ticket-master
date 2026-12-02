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
const getMyBookings: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const result = await bookingService.getMyBookings(userId!);
    res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: result,
    });
  }catch (error) {
    next(error)
  } 
}
const cancelBooking: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const rowId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const result = await bookingService.cancelBooking(Number(rowId), userId!);
    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: result,
    });
  }
  catch (error) {
    next(error)
  }
}

export const createBookingController = {
    createBooking,
    getMyBookings,
    cancelBooking

}