
import express from "express"
import auth from "../../middlewares/auth.middleware";
import { userController } from "./user.controller";
const userRouter = express.Router()

userRouter.put("/me", auth(), userController.updateMyProfile)

export default userRouter;