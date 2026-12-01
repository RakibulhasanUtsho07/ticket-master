import { authService } from "./auth.service";
import express from 'express';

const register = async (req: express.Request, res: express.Response) => {
    try {
        const { name, email, password, role } = req.body;   
        const user = await authService.registerUser(req.body);
       res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
    } catch (error: any) {
       res.status(400).json({
      success: false,
      message: error.message || "Registration failed",
    });
    }
};
const login = async (req: express.Request, res: express.Response) => {
    try {
        const { email, password } = req.body;
        const user = await authService.loginUser(req.body);
        res.status(200).json({
        success: true,
        message: "User logged in successfully",
        data: user,
    });
    }
    catch (error: any) {
        res.status(400).json({
        success: false,
        message: error.message || "Login failed",
    });
    }
}
export const authController = {
    register,
    login
}