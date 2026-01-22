import pool from "../config/database";

export interface Leave {
  id: string;
  user_id: string;
  start_date: Date;
  end_date: Date;
  reason: string;
  status: "pending" | "approved" | "rejected";
  approved_by: string | null;
  days: number;
  created_at: Date;
}

export async function getAllLeaveTypes() {
  const query = "SELECT id, name, description FROM leave_types ORDER BY name";
  const result = await pool.query(query);
  return result.rows;
}

export async function createLeave(
  userId: string,
  startDate: string,
  endDate: string,
  leaveTypeId: string,
  reason: string
) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  const query =
    "INSERT INTO leaves (user_id, start_date, end_date, leave_type_id, reason, days, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *";

  const result = await pool.query(query, [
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

export async function getLeaves() {
  const query = `SELECT l.*, lt.name as leave_type_name 
                 FROM leaves l 
                 LEFT JOIN leave_types lt ON l.leave_type_id = lt.id 
                 ORDER BY l.created_at DESC`;
  const result = await pool.query(query);
  return result.rows;
}

export async function getLeavesByUserId(userId: string) {
  const query =
    "SELECT * FROM leaves WHERE user_id = $1 ORDER BY created_at DESC";
  const result = await pool.query(query, [userId]);
  return result.rows;
}

export async function getLeaveById(leaveId: string) {
  const query =
    "SELECT * FROM leaves WHERE id = $1";
  const result = await pool.query(query, [leaveId]);
  return result.rows[0];
}

export async function updateLeaveStatus(
  leaveId: string,
  status: string,
  approvedBy: string
) {
  const query =
    "UPDATE leaves SET status = $1, approved_by = $2 WHERE id = $3 RETURNING *";

  const result = await pool.query(query, [status, approvedBy, leaveId]);
  return result.rows[0];
}

export async function deleteLeave(leaveId: string) {
  const query = "DELETE FROM leaves WHERE id = $1";
  await pool.query(query, [leaveId]);
}
