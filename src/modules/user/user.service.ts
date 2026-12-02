import { AppError } from "../../utils/AppError";
import type { IUpdateUserPayload } from "./user.interface";
import { userRepository } from "./user.repository";

const updateMyProfile = async (userId: number, payload: IUpdateUserPayload) => {
    const existingUser = await userRepository.findUserById(userId);
    if (!existingUser) {
        throw new AppError(404, "User not found");
    }
    const updates: Record<string, unknown> = {};
    if(payload.name !== undefined){
        const trimmedName = String(payload.name).trim();
        if (!trimmedName.length) {
            throw new AppError(400, "Name cannot be empty");
        }
         updates.name = trimmedName
    }
    if(payload.email !== undefined) {
        const trimmedEmail = String(payload.email).trim();
        if (!trimmedEmail.length) {
            throw new AppError(400, "Email cannot be empty");
        }
        const emailOwner = await userRepository.findUserByEmail(trimmedEmail)
        if(emailOwner && emailOwner.id !== userId){
            throw new AppError(409, "Email already in use");
        }
        updates.email =trimmedEmail.toLowerCase();
    }
    if(Object.keys(updates).length === 0){
        throw new AppError(400, "No valid fields provided for update")
    }
    return await userRepository.updateUserById(userId, updates)
}
export const userService = {
    updateMyProfile
}