import { get } from "http";
import type { ICreateEventPayload, IUpdateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";
import { AppError } from "../../utils/AppError";
import pool from "../../config/db";

const createEvent = async (payload: ICreateEventPayload, organizerId: number) => {
    const { title, description, location, event_date, price, total_seats } = payload;
   if (
    !title ||
    !description ||
    !location ||
    !event_date ||
    price === undefined ||
    price < 0 ||
    !total_seats ||
    total_seats <= 0
  ) {
    throw new AppError(400, "Invalid or missing required event fields");
  }


return await eventRepository.createEvent(payload, organizerId);

}
const getAllEvents = async (search?: string) => {
    return await eventRepository.getAllEvents(search);
}
const getSingleEvent = async (rowId: string) => {
    const id = Number(rowId);
    if(!Number.isInteger(id) || id <= 0){   
        throw new AppError(400, "Invalid event ID");
    }
    const event = await eventRepository.getEventByIdWithOrganizer(id);
    if (!event) {
        throw new AppError(404, "Event not found");
    }
    return event;
}
const updatedEvent = async (rowId: string, payload: IUpdateEventPayload, organizerId: number) => {
    const id = Number(rowId);
    if(!Number.isInteger(id) || id <= 0){   
        throw new AppError(400, "Invalid event ID");
    }
    const existingEvent = await eventRepository.getEventById(id);
    if (!existingEvent) {
        throw new AppError(404, "Event not found");
    }
    if (existingEvent.organizer_id !== organizerId) {
        throw new AppError(403, "You are not authorized to update this event");
    }
    const updates : Record<string, unknown> = {};

    if (payload.title !== undefined) updates.title = payload.title;
    if (payload.description !== undefined) updates.description = payload.description;
    if (payload.location !== undefined) updates.location = payload.location;
    if (payload.event_date !== undefined) updates.event_date = payload.event_date;
    if (payload.price !== undefined) {
        if (payload.price < 0) {
            throw new AppError(400, "Price cannot be negative");
        }
        updates.price = payload.price;
    }
    if (payload.total_seats !== undefined) {
        if(!Number.isInteger(payload.total_seats) || payload.total_seats <= 0){
            throw new AppError(400, "Total seats must be a positive integer");
        }
        const bookedSeats = existingEvent.total_seats - existingEvent.available_seats;
        if (payload.total_seats < bookedSeats) {
            throw new AppError(400, `Total seats cannot be less than already booked seats (${bookedSeats})`);
        }
        updates.total_seats = payload.total_seats;
        updates.available_seats = payload.total_seats - bookedSeats;
    }
    if (Object.keys(updates).length === 0) {
        throw new AppError(400, "No valid fields provided for update");
    }
    return await eventRepository.updateEventById(id, updates);

}
const deleteEvent = async (rowId: string, organizerId: number) => {
  const id = Number(rowId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "Invalid event ID");
  }
  const existingEvent = await eventRepository.getEventById(id);
  if (!existingEvent) {
    throw new AppError(404, "Event not found");
  }
  if (existingEvent.organizer_id !== organizerId) {
    throw new AppError(403, "You are not authorized to delete this event");
  }

  // কনফার্মড বুকিং চেক
  const confirmedBookings = await pool.query(
    "SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1",
    [id]
  );
  if (confirmedBookings.rows.length > 0) {
    throw new AppError(400, "Cannot delete event that has confirmed bookings");
  }

  return await eventRepository.deleteEventById(id);
};
export const eventService = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updatedEvent,
    deleteEvent
}