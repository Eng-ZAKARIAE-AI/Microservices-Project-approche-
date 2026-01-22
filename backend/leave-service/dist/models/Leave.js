"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllLeaveTypes = getAllLeaveTypes;
exports.createLeave = createLeave;
exports.getLeaves = getLeaves;
exports.getLeavesByUserId = getLeavesByUserId;
exports.getLeaveById = getLeaveById;
exports.updateLeaveStatus = updateLeaveStatus;
exports.deleteLeave = deleteLeave;
const database_1 = __importDefault(require("../config/database"));
async function getAllLeaveTypes() {
    const query = "SELECT id, name, description FROM leave_types ORDER BY name";
    const result = await database_1.default.query(query);
    return result.rows;
}
async function createLeave(userId, startDate, endDate, leaveTypeId, reason) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const query = "INSERT INTO leaves (user_id, start_date, end_date, leave_type_id, reason, days, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *";
    const result = await database_1.default.query(query, [
        userId,
        startDate,
        endDate,
        leaveTypeId,
        reason,
        days,
        "pending",
    ]);
    return result.rows[0];
}
async function getLeaves() {
    const query = `SELECT l.*, lt.name as leave_type_name 
                 FROM leaves l 
                 LEFT JOIN leave_types lt ON l.leave_type_id = lt.id 
                 ORDER BY l.created_at DESC`;
    const result = await database_1.default.query(query);
    return result.rows;
}
async function getLeavesByUserId(userId) {
    const query = "SELECT * FROM leaves WHERE user_id = $1 ORDER BY created_at DESC";
    const result = await database_1.default.query(query, [userId]);
    return result.rows;
}
async function getLeaveById(leaveId) {
    const query = "SELECT * FROM leaves WHERE id = $1";
    const result = await database_1.default.query(query, [leaveId]);
    return result.rows[0];
}
async function updateLeaveStatus(leaveId, status, approvedBy) {
    const query = "UPDATE leaves SET status = $1, approved_by = $2 WHERE id = $3 RETURNING *";
    const result = await database_1.default.query(query, [status, approvedBy, leaveId]);
    return result.rows[0];
}
async function deleteLeave(leaveId) {
    const query = "DELETE FROM leaves WHERE id = $1";
    await database_1.default.query(query, [leaveId]);
}
//# sourceMappingURL=Leave.js.map