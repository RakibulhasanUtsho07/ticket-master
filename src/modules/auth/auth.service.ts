import bcrypt from "bcryptjs";
import pool from "../../config/db";
import jwt from "jsonwebtoken";
import type { AuthInterface } from "./auth.interface";

const registerUser = async (payload: AuthInterface) => {
  const { name, email, password, role = "attendee" } = payload;

  if (!name || !email || !password) {
    throw new Error("Name, email, and password are required");
  }

  if (role !== "attendee" && role !== "organizer") {
    throw new Error("Role must be either attendee or organizer");
  }

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [email]
  );
  if (existingUser.rows.length > 0) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    "INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, role, created_at, updated_at",
    [name, email, hashedPassword, role, new Date(), new Date()]
  );

  return result.rows[0];
};

const loginUser = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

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

  const secret = (process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET) as string;

  const accessToken = jwt.sign(jwtpayload, secret, {
    expiresIn: "7d",
  });

  const refreshToken = jwt.sign(
    jwtpayload,
    (process.env.JWT_REFRESH_SECRET || secret) as string,
    { expiresIn: "30d" }
  );

  const { password: _, ...userWithoutPassword } = user.rows[0];

  return {
    user: userWithoutPassword,
    token: accessToken,
    accessToken,
    refreshToken,
  };
};

export const authService = {
  registerUser,
  loginUser,
};