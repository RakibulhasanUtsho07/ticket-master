import express from "express"
import cors from "cors"
const app = express();
app.use(cors({origin: "http://localhost:3000"}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/", (req : express.Request, res : express.Response)=> {
    res.send({message:"This Is root route!!"})

})
app.post("/api/v1/tickets", (req : express.Request, res : express.Response)=> {
    const {title, description} = req.body;
    // Handle ticket creation logic here
    res.status(201).send({message: "Ticket created successfully", ticket: {title, description}});
});
export default app