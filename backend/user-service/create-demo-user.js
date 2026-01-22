#!/usr/bin/env node

/**
 * Script to create a demo user for testing the Gestion des Congés application
 * Run with: node create-demo-user.js
 */

const { Pool } = require("pg");
const bcrypt = require("bcrypt");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || "user_service_db",
});

async function createDemoUser() {
  const client = await pool.connect();
  try {
    const email = "demo@example.com";
    const password = "demo123456";
    const firstName = "Demo";
    const lastName = "User";
    const role = "user";

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if user already exists
    const existingUser = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      console.log("✅ Demo user already exists!");
      const user = existingUser.rows[0];
      console.log(`   ID: ${user.id}`);
      console.log(`   Email: ${email}`);
      console.log(`   Password: ${password}`);
      return;
    }

    // Insert the demo user
    const result = await client.query(
      `INSERT INTO users (email, password, first_name, last_name, role, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING id, email, first_name, last_name, role`,
      [email, hashedPassword, firstName, lastName, role]
    );

    const newUser = result.rows[0];
    console.log("✅ Demo user created successfully!");
    console.log(`   ID: ${newUser.id}`);
    console.log(`   Email: ${newUser.email}`);
    console.log(`   Name: ${newUser.first_name} ${newUser.last_name}`);
    console.log(`   Role: ${newUser.role}`);
    console.log(`   Password: ${password}`);
  } catch (err) {
    console.error("❌ Error creating demo user:", err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

createDemoUser();
