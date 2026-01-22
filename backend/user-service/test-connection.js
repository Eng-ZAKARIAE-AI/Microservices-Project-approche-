#!/usr/bin/env node

const { Pool } = require("pg");
require("dotenv").config();

console.log("Database Connection Details:");
console.log("Host:", process.env.DB_HOST || "localhost");
console.log("User:", process.env.DB_USER || "postgres");
console.log("Password:", (process.env.DB_PASSWORD || "password").substring(0, 3) + "***");
console.log("Database:", process.env.DB_NAME || "user_service_db");
console.log("Port:", process.env.DB_PORT || 5432);

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || "user_service_db",
});

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("\n✅ Database connection successful!");
    console.log("Current time from database:", result.rows[0].now);
  } catch (err) {
    console.error("\n❌ Database connection failed!");
    console.error("Error:", err.message);
  } finally {
    await pool.end();
  }
}

testConnection();
