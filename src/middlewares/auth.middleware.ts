import type { Request, NextFunction, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import config from "../config";
import type { authUser } from "../types/express";
import jwt from "jsonwebtoken";

const auth = (...requiredRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith(`Bearer `)) {
        return res.status(401).json({ message: "Unauthorized" });
        
      }
      const token = authHeader.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
       
      }
      const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload &
        authUser;
      if (requiredRoles.length && !requiredRoles.includes(decoded.role)) {
        return res.status(403).json({
          message: "Forbidden: You do not have permission to access this route",
        });
        
      }
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
};
export default auth;
