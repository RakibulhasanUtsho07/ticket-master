
import type { RequestHandler } from "express";
import { userService } from "./user.service";

const updateMyProfile : RequestHandler = async (req, res, next)=>{
    try{
        const userId = req.user!.id
        const result = await userService.updateMyProfile(userId, req.body)
        res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: result
        })
    }catch(error){
        next(error)
    }
}
export const userController = {
    updateMyProfile
}