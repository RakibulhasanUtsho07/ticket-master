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

    export const bookingService = {
        createBooking,
    }
