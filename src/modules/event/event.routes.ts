import auth from "../../middlewares/auth.middleware";
import { eventController } from "./event.controller";
import express from 'express';

const eventRouter = express.Router();
eventRouter.post('/', auth('organizer'), eventController.createEvent);
eventRouter.get('/', eventController.getAllEvents);
eventRouter.get('/:id', eventController.getSingleEvent);

export default eventRouter