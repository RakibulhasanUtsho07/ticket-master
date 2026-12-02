import type { JwtPayload } from "jsonwebtoken";

export interface authUser {
    id: number;
    name: string;
    email: string;
    role: string;
}
declare global {
    namespace Express {
        interface Request {
            user?:JwtPayload & authUser;
        }
    } 
}  