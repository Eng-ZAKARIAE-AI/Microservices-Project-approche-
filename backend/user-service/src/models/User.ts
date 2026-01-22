import pool from "../config/database";
import bcrypt from "bcrypt";

export async function createUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  role: string = "employee"
) {
  const hashedPassword = await bcrypt.hash(password, 10);

  const query =
    "INSERT INTO users (email, password, first_name, last_name, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, first_name, last_name, role, created_at";

  const result = await pool.query(query, [
    email,
    hashedPassword,
    firstName,
    lastName,
    role,
  ]);

  return result.rows[0];
}

export async function getUserByEmail(email: string) {
  const query = "SELECT * FROM users WHERE email = $1";
  const result = await pool.query(query, [email]);
  return result.rows[0];
}

export async function getUserById(id: string) {
  const query =
    "SELECT id, email, first_name, last_name, role, created_at FROM users WHERE id = $1";
  const result = await pool.query(query, [id]);
  return result.rows[0];
}

export async function getAllUsers() {
  const query =
    "SELECT id, email, first_name, last_name, role, created_at FROM users ORDER BY created_at DESC";
  const result = await pool.query(query);
  return result.rows;
}

export async function updateUser(
  id: string,
  firstName: string,
  lastName: string
) {
  const query =
    "UPDATE users SET first_name = $1, last_name = $2 WHERE id = $3 RETURNING id, email, first_name, last_name, role, created_at";

  const result = await pool.query(query, [firstName, lastName, id]);
  return result.rows[0];
}

export async function deleteUser(id: string) {
  const query = "DELETE FROM users WHERE id = $1";
  await pool.query(query, [id]);
}
