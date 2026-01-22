import dotenv from "dotenv";
import { Pool } from "pg";

// Load environment variables FIRST
dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || "gestion_conges",
});

export default pool;
