import mysql, { Pool } from "mysql2/promise";

let pool: Pool | undefined;

export function getDatabasePool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "attendance_management",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
  }

  return pool;
}

export async function initializeDatabase(): Promise<void> {
  const db = getDatabasePool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS attendance_records (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      user_id VARCHAR(255) NOT NULL,
      attendance_date DATE NOT NULL,
      status ENUM('present', 'absent', 'late', 'excused') NOT NULL,
      check_in_time TIME NULL,
      check_out_time TIME NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY uq_attendance_user_date (user_id, attendance_date)
    )
  `);
}

