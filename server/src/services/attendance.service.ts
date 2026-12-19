import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getDatabasePool } from "../config/database.js";
import type { AttendanceInput, AttendanceRecord } from "../types/attendance.js";

interface AttendanceRow extends RowDataPacket {
  id: number;
  user_id: string;
  attendance_date: string | Date;
  status: AttendanceRecord["status"];
  check_in_time: string | null;
  check_out_time: string | null;
  created_at: string | Date;
  updated_at: string | Date;
}

function formatDate(value: string | Date): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return value.slice(0, 10);
}

function formatTimestamp(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

function mapRow(row: AttendanceRow): AttendanceRecord {
  return {
    id: row.id,
    userId: row.user_id,
    date: formatDate(row.attendance_date),
    status: row.status,
    checkInTime: row.check_in_time,
    checkOutTime: row.check_out_time,
    createdAt: formatTimestamp(row.created_at),
    updatedAt: formatTimestamp(row.updated_at)
  };
}

export async function createAttendance(input: AttendanceInput): Promise<AttendanceRecord> {
  const db = getDatabasePool();
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO attendance_records
      (user_id, attendance_date, status, check_in_time, check_out_time)
     VALUES (?, ?, ?, ?, ?)`,
    [input.userId, input.date, input.status, input.checkInTime ?? null, input.checkOutTime ?? null]
  );

  const record = await getAttendanceById(result.insertId);
  if (!record) {
    throw new Error("Attendance record could not be retrieved after creation");
  }

  return record;
}

export async function listAttendance(filters: {
  userId?: string;
  date?: string;
  status?: AttendanceRecord["status"];
}): Promise<AttendanceRecord[]> {
  const db = getDatabasePool();
  const conditions: string[] = [];
  const values: Array<string> = [];

  if (filters.userId) {
    conditions.push("user_id = ?");
    values.push(filters.userId);
  }
  if (filters.date) {
    conditions.push("attendance_date = ?");
    values.push(filters.date);
  }
  if (filters.status) {
    conditions.push("status = ?");
    values.push(filters.status);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await db.execute<AttendanceRow[]>(
    `SELECT * FROM attendance_records ${where} ORDER BY attendance_date DESC, id DESC`,
    values
  );

  return rows.map(mapRow);
}

export async function getAttendanceById(id: number): Promise<AttendanceRecord | null> {
  const db = getDatabasePool();
  const [rows] = await db.execute<AttendanceRow[]>(
    "SELECT * FROM attendance_records WHERE id = ?",
    [id]
  );

  return rows[0] ? mapRow(rows[0]) : null;
}

export async function updateAttendance(
  id: number,
  input: Partial<AttendanceInput>
): Promise<AttendanceRecord | null> {
  const existing = await getAttendanceById(id);
  if (!existing) {
    return null;
  }

  const db = getDatabasePool();
  await db.execute(
    `UPDATE attendance_records
     SET user_id = ?, attendance_date = ?, status = ?, check_in_time = ?, check_out_time = ?
     WHERE id = ?`,
    [
      input.userId ?? existing.userId,
      input.date ?? existing.date,
      input.status ?? existing.status,
      input.checkInTime !== undefined ? input.checkInTime : existing.checkInTime,
      input.checkOutTime !== undefined ? input.checkOutTime : existing.checkOutTime,
      id
    ]
  );

  return getAttendanceById(id);
}

export async function deleteAttendance(id: number): Promise<boolean> {
  const db = getDatabasePool();
  const [result] = await db.execute<ResultSetHeader>(
    "DELETE FROM attendance_records WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}
