import bcrypt from "bcryptjs";
import pool from "../../config/db";
import jwt from "jsonwebtoken";
import type { AuthInterface } from "./auth.interface";
const registerUser = async (payload: AuthInterface) => {
  const { name, email, password, role = "user" } = payload;
  const existingUser = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email],
  );
  if (existingUser.rows.length > 0) {
    throw new Error("User already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    "INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, role, created_at, updated_at",
    [name, email, hashedPassword, role, new Date(), new Date()],
  );

  return result.rows[0];
};

const loginUser = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;
  const user = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  if (!user.rows.length) {
    throw new Error("Invalid credentials");
  }
  const isMatch = await bcrypt.compare(password, user.rows[0].password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }
  

  const jwtpayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };
  const accessToken = jwt.sign(jwtpayload, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
  const { password: _, ...userWithoutPassword } = user.rows[0];
  const refreshToken = jwt.sign(
    jwtpayload,
    process.env.JWT_REFRESH_SECRET as string,
    { expiresIn: "30d" },
  );
  return { user: userWithoutPassword, accessToken, refreshToken };
};
export const authService = {
  registerUser,
  loginUser,
};
