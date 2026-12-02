import { get } from "http";
import type { ICreateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";
import { AppError } from "../../utils/AppError";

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
export const eventService = {
    createEvent,
    getAllEvents,
    getSingleEvent,
}