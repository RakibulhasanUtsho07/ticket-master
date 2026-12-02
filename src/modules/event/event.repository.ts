import pool from "../../config/db";
import type { ICreateEventPayload, IEvent } from "./event.interface";
const createEvent = async (
  payload: ICreateEventPayload,
  organizerId: number,
): Promise<IEvent> => {
  const { title, description, location, event_date, price, total_seats } =
    payload;
  const result = await pool.query(
    "INSERT INTO events (title, description, location, event_date, price, total_seats, available_seats, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
    [
      title,
      description,
      location,
      event_date,
      price,
      total_seats,
      total_seats,
      organizerId,
    ],
  );
  return result.rows[0];
};

const getAllEvents = async (search?: string): Promise<IEvent[]> => {
    if (search && search.trim() !== "") {
        const result = await pool.query(
            'SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1',
            [`%${search}%`]
        );
        return result.rows;
    }
    const result = await pool.query('SELECT * FROM events ORDER BY created_at DESC');
    return result.rows;
};

const getEventById = async (id: number)=>{
const result = await pool.query('SELECT * FROM events WHERE id = $1', [id]);
return result.rows[0];
} 
const getEventByIdWithOrganizer = async (id: number) => {
  const result = await pool.query(
    `SELECT
      e.id,
      e.title,
      e.description,
      e.location,
      e.event_date,
      e.price,
      e.total_seats,
      e.available_seats,
      e.organizer_id,
      e.created_at,
      e.updated_at,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'email', u.email
      ) AS organizer
    FROM events e
    JOIN users u ON e.organizer_id = u.id
    WHERE e.id = $1`,
    [id],
  );

  return result.rows[0] || null;
};


const findEventsByOrganizerId = async (organizerId: number): Promise<IEvent[]> => { 
    const result = await pool.query('SELECT * FROM events WHERE organizer_id = $1', [organizerId]);
    return result.rows;
}
const updateEventById = async (id: number, fields: Record<string, unknown>): Promise<IEvent> => {
    const keys = Object.keys(fields);
    const setClause = keys.map((key, index) => `${key} = $${index + 1}`).join(", ");
    const values = Object.values(fields);
     const result = await pool.query(
        `UPDATE events SET ${setClause}, updated_at = NOW() WHERE id = $${keys.length + 1} RETURNING *`,
        [...values, id]
    );
    return result.rows[0];
}
const deleteEventById = async (id: number): Promise<void> => {
    await pool.query('DELETE FROM events WHERE id = $1', [id]);
}
export const eventRepository = {
    createEvent,
    getAllEvents,   
    getEventById,
    getEventByIdWithOrganizer,
    findEventsByOrganizerId,
    updateEventById,
    deleteEventById
};

