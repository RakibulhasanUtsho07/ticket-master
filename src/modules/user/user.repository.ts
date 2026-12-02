import pool from "../../config/db";
import type { IUser } from "./user.interface";

const findUserById = async (id: number) => {
    const result = await pool.query('SELECT id, role, email, password, created_at, updated_at FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
}
const findUserByEmail = async (email: string) => {
const result = await pool.query('SELECT id, role, email, password, created_at, updated_at FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    return result.rows[0] || null;
}


const updateUserById = async (id:number , fields: Record<string, unknown>): Promise<IUser | null> => {
    const keys = Object.keys(fields);
    const values = Object.values(fields);
    const setClause = keys.map((key, index) => `${key} = $${index + 1}`).join(", ");
    const result = await pool.query(`UPDATE users SET ${setClause} WHERE id = $${values.length + 1} RETURNING id, name, email, role, created_at, updated_at`, [...values, id]);
    return result.rows[0] || null;
}

export const userRepository = {
    findUserById,
    findUserByEmail,
    updateUserById
}