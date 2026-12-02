import { AppError } from "../../utils/AppError";

import type { ICreateBookingPayload } from "./booking.interface";

import { bookingRepository } from "./booking.repository";

const createBooking = async (
    payload: ICreateBookingPayload,
    userId: number
    ) => {
        const eventId = Number(payload.event_id);
        const ticketBooked = Number(payload.tickets_booked);
       

        if(!Number.isInteger(eventId) || eventId <= 0 || !Number.isInteger(ticketBooked) || ticketBooked <= 0){
            throw new AppError(400, "Invalid event ID or tickets booked");
        }
        return await bookingRepository.createBookingTransaction(eventId, userId, ticketBooked);
    }
    const getMyBookings = async (userId: number) => {
        return await bookingRepository.getBookingsByUserId(userId);
    }
    const cancelBooking = async (rowId: number, userId: number) => {
        const bookingId = Number(rowId);
        if(!Number.isInteger(bookingId) || bookingId <= 0){
            throw new AppError(400, "Invalid booking ID");
        }
        return await bookingRepository.cancelBookingTransaction(bookingId, userId);
    }

    export const bookingService = {
        createBooking,
        getMyBookings,
        cancelBooking
    }
