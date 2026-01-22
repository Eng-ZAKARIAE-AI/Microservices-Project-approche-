"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.getUserByEmail = getUserByEmail;
exports.getUserById = getUserById;
exports.getAllUsers = getAllUsers;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
const database_1 = __importDefault(require("../config/database"));
const bcrypt_1 = __importDefault(require("bcrypt"));
async function createUser(email, password, firstName, lastName, role = "employee") {
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    const query = "INSERT INTO users (email, password, first_name, last_name, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, first_name, last_name, role, created_at";
    const result = await database_1.default.query(query, [
        email,
        hashedPassword,
        firstName,
        lastName,
        role,
    ]);
    return result.rows[0];
}
async function getUserByEmail(email) {
    const query = "SELECT * FROM users WHERE email = $1";
    const result = await database_1.default.query(query, [email]);
    return result.rows[0];
}
async function getUserById(id) {
    const query = "SELECT id, email, first_name, last_name, role, created_at FROM users WHERE id = $1";
    const result = await database_1.default.query(query, [id]);
    return result.rows[0];
}
async function getAllUsers() {
    const query = "SELECT id, email, first_name, last_name, role, created_at FROM users ORDER BY created_at DESC";
    const result = await database_1.default.query(query);
    return result.rows;
}
async function updateUser(id, firstName, lastName) {
    const query = "UPDATE users SET first_name = $1, last_name = $2 WHERE id = $3 RETURNING id, email, first_name, last_name, role, created_at";
    const result = await database_1.default.query(query, [firstName, lastName, id]);
    return result.rows[0];
}
async function deleteUser(id) {
    const query = "DELETE FROM users WHERE id = $1";
    await database_1.default.query(query, [id]);
}
//# sourceMappingURL=User.js.map