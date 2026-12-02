import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.routes";
import eventRouter from "./modules/event/event.routes";
import bookingRoutes from "./modules/booking/booking.routes";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import userRouter from "./modules/user/user.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: express.Request, res: express.Response) => {
  res.status(200).json({
    success: true,
    message: "This Is root route!!",
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/users", userRouter);

app.use((_req: express.Request, res: express.Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(globalErrorHandler);

export default app;