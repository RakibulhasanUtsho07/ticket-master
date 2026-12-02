import pool from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { IBooking } from "./booking.interface";

const createBookingTransaction = async (
    eventId: Number,
    userId: Number,
    ticketBooked: number


): Promise<IBooking> => {
    const clint = await pool.connect();
    try {
        await clint.query('BEGIN');
        const eventResult = await clint.query('SELECT * FROM events WHERE id = $1 FOR UPDATE', [eventId]);
    
    const event = eventResult.rows[0]
    if(!event){
        throw new AppError(404, "Event not found");
    }
    if(event.organizer_id === userId){
        throw new AppError(400, "Organizer cannot book tickets for their own event");
    }
    if(new Date(event.event_date) < new Date()){
        throw new AppError(400, "Cannot book tickets for past events");
    }
    if(event.available_seats < ticketBooked){
        throw new AppError(400, "Not enough available seats");
    }
    const totalPrice = (Number(event.price) * Number(ticketBooked)).toFixed(2);
    await clint.query('UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2', [ticketBooked, eventId]);
    const bookingResult = await clint.query(
        'INSERT INTO bookings (event_id, user_id, tickets_booked, total_price, status) VALUES ($1, $2, $3, $4, "confirmed") RETURNING *',
        [eventId, userId, ticketBooked, totalPrice]
    );
    await clint.query('COMMIT');
    return bookingResult.rows[0];
    }catch (error) {    
        await clint.query('ROLLBACK');
        throw error;
    }   finally {
        clint.release();
    }

}


export const bookingRepository = {
    createBookingTransaction,
}
