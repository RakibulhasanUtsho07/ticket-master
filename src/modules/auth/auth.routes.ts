import express from 'express';
import type { Request, Response } from 'express';
import { authController } from './auth.controller';
import auth from '../../middlewares/auth.middleware';

const authRouter = express.Router();

authRouter.post('/register', authController.register); 
authRouter.post("/signup", authController.register);
authRouter.post('/login', authController.login);
authRouter.get('/me', auth(), (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Authenticated user fetched successfully",
    data: req.user,
  });
});
export default authRouter;