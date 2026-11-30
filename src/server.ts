
import app from "./app"
import config from "./config";
import pool from "./config/db";

const PORT = process.env.PORT || 4000
const startServer =async () =>{
    try {
        const time = await pool.query("SELECT NOW()");
    console.log("Database connected at:", time.rows[0].now);
        app.listen(config.port, ()=>{
    console.log(`Server running on port ${config.port}`)
})
    } catch (error) {
        console.error(`Failed to connect server`, error)
    }
}
startServer()