import express from "express"
import cors from "cors"
import authRouter from "./modules/auth/auth.routes";
import eventRouter from "./modules/event/event.routes";
import bookingRoutes from "./modules/booking/booking.routes";
const app = express();
app.use(cors({origin: "http://localhost:3000"}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/", (req : express.Request, res : express.Response)=> {
    res.send({message:"This Is root route!!"})

})

app.use("/api/v1/auth", authRouter);
app.post("/api/v1/tickets", (req : express.Request, res : express.Response)=> {
    const {title, description} = req.body;
    // Handle ticket creation logic here
    res.status(201).send({message: "Ticket created successfully", ticket: {title, description}});
});
app.use("/api/v1/events",eventRouter);
app.use("/api/v1/bookings", bookingRoutes);


export default app