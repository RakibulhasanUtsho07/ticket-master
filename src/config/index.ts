import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});
const config = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: process.env.PORT || 5000,
    dbUrl: process.env.DB_URL || "",
    jwtSecret: process.env.JWT_SECRET || "your_jwt_secret_here "
}    
export default config;
    