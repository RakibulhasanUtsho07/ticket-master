import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = err.statusCode || 500;
    let message = "Internal Server Error";
    if(err instanceof AppError) {
        statusCode = err.statusCode;
        message = "Internal Server Error";
    } else if (err.code === "23505") {
        statusCode = 409;
        message = "Duplicate entry already exists"
    }else if (
        err.code === "22P02" ||
        err.code === "23514" ||
        err.code === "23502" ||
        err.code === "23503"
        ) {
            statusCode = 400;
            message = "Invalid input data";
        }else if (err instanceof SyntaxError && "body" in err) {
            statusCode = 400;
            message = "Invalid JSON payload"
        }
        res.status(statusCode).json({
            success: false,
            message,
        });
}