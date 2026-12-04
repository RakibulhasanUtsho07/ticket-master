import auth from "../../middlewares/auth.middleware";
import { eventController } from "./event.controller";
import express from 'express';

const eventRouter = express.Router();
eventRouter.post('/', auth('organizer'), eventController.createEvent);
eventRouter.get('/', eventController.getAllEvents);
eventRouter.get('/:id', eventController.getSingleEvent);
eventRouter.put('/:id', auth('organizer'), eventController.updatedEvent);
eventRouter.patch('/:id', auth('organizer'), eventController.updatedEvent);
eventRouter.delete('/:id', auth('organizer'), eventController.deleteEvent);

export default eventRouter