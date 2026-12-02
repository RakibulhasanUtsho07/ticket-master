import pool from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { IBooking } from "./booking.interface";

const createBookingTransaction = async (
    eventId: number,
    userId: number,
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
        throw new AppError(403, "Organizer cannot book tickets for their own event");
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
        "INSERT INTO bookings (event_id, user_id, tickets_booked, total_price, status) VALUES ($1, $2, $3, $4, 'confirmed') RETURNING *",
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
const getBookingsByUserId = async (userId: number) => {
   const result = await pool.query(
    `SELECT
      b.id,
      b.event_id,
      b.user_id,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at,
      b.updated_at,
      json_build_object(
        'id', e.id,
        'title', e.title,
        'location', e.location,
        'event_date', e.event_date,
        'price', e.price
      ) AS event
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.user_id = $1
    ORDER BY b.created_at DESC`,
    [userId],
  );
  return result.rows
}
const cancelBookingTransaction = async (bookingId: number, userId: number): Promise<IBooking> => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const bookingResult = await client.query('SELECT * FROM bookings WHERE id = $1 FOR UPDATE', [bookingId]);
        const booking = bookingResult.rows[0];
        if (!booking) {
            throw new AppError(404, "Booking not found");
        }

        if (booking.user_id !== userId) {
            throw new AppError(403, "You are not authorized to cancel this booking");
        }
        if (booking.status === "cancelled") {
            throw new AppError(400, "Booking is already cancelled");
        }
        
        await client.query('UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2', [booking.tickets_booked, booking.event_id]);
       const updateResult = await client.query("UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *", [bookingId]);
       
        
         await client.query("COMMIT");
         return updateResult.rows[0];

    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    }   finally {
        client.release();
    }
}

export const bookingRepository = {
    createBookingTransaction,
    getBookingsByUserId,
    cancelBookingTransaction
}   


