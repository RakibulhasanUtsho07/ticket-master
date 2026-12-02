import type { RequestHandler } from "express";
import { eventService } from "./event.service";

const createEvent: RequestHandler = async (req, res, next) => {
  try {
    const organizerId = req.user?.id;
    const result = await eventService.createEvent(req.body, organizerId!);
    res.status(201).json({
      success: true,
        message: "Event created successfully",
        data: result,
    });
  }  catch (error) {
        next(error);
    }
}

const getAllEvents: RequestHandler = async (req, res, next) => {
    try {
        const search = req.query.search as string | undefined;
        const events = await eventService.getAllEvents(search);
        res.status(200).json({
            success: true,
            message: "Events fetched successfully",
            data: events,
        });
    }  catch (error) {
        next(error);
    }
}
const getSingleEvent: RequestHandler = async (req, res, next) => {
    try {
        const rowId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const result = await eventService.getSingleEvent(String(rowId ?? ""));
        res.status(200).json({
            success: true,
            message: "Event fetched successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
}


const updatedEvent: RequestHandler = async (req, res, next) => {    
    try {
        const rowId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const organizerId = req.user?.id;
        const result = await eventService.updatedEvent(String(rowId ?? ""), req.body, organizerId!);
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
}


const deleteEvent: RequestHandler = async (req, res, next) => {
    try {
        const rowId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const organizerId = req.user?.id;
        await eventService.deleteEvent(String(rowId ?? ""), organizerId!);
        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
        });
    }
    catch (error) {
        next(error);
    }
}

export const eventController = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updatedEvent,
    deleteEvent
}