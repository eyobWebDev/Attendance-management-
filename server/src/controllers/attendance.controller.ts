import type { NextFunction, Request, Response } from "express";
import {
  createAttendance,
  deleteAttendance,
  getAttendanceById,
  listAttendance,
  updateAttendance
} from "../services/attendance.service.js";
import {
  ATTENDANCE_STATUSES,
  type AttendanceStatus
} from "../types/attendance.js";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

function parseId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function getRouteParam(value: string | string[] | undefined): string | null {
  return typeof value === "string" ? value : null;
}

function validateBody(body: Record<string, unknown>, requireAll: boolean) {
  const errors: string[] = [];

  if (requireAll || body.userId !== undefined) {
    if (typeof body.userId !== "string" || !body.userId.trim()) {
      errors.push("userId is required and must be a non-empty string");
    }
  }
  if (requireAll || body.date !== undefined) {
    if (typeof body.date !== "string" || !datePattern.test(body.date)) {
      errors.push("date is required and must use YYYY-MM-DD format");
    }
  }
  if (requireAll || body.status !== undefined) {
    if (!ATTENDANCE_STATUSES.includes(body.status as AttendanceStatus)) {
      errors.push(`status must be one of: ${ATTENDANCE_STATUSES.join(", ")}`);
    }
  }

  for (const field of ["checkInTime", "checkOutTime"] as const) {
    if (body[field] !== undefined && body[field] !== null) {
      if (typeof body[field] !== "string" || !timePattern.test(body[field])) {
        errors.push(`${field} must use HH:mm or HH:mm:ss format`);
      }
    }
  }

  return errors;
}

export async function create(req: Request, res: Response, next: NextFunction) {
  const errors = validateBody(req.body, true);
  if (errors.length) {
    res.status(400).json({ status: "error", message: "Validation failed", errors });
    return;
  }

  try {
    const record = await createAttendance({
      userId: req.body.userId.trim(),
      date: req.body.date,
      status: req.body.status,
      checkInTime: req.body.checkInTime ?? null,
      checkOutTime: req.body.checkOutTime ?? null
    });
    res.status(201).json({ status: "success", data: record });
  } catch (error) {
    next(error);
  }
}

export async function list(req: Request, res: Response, next: NextFunction) {
  const status = req.query.status;
  if (status !== undefined && !ATTENDANCE_STATUSES.includes(status as AttendanceStatus)) {
    res.status(400).json({
      status: "error",
      message: `status must be one of: ${ATTENDANCE_STATUSES.join(", ")}`
    });
    return;
  }

  const date = req.query.date;
  if (date !== undefined && (typeof date !== "string" || !datePattern.test(date))) {
    res.status(400).json({ status: "error", message: "date must use YYYY-MM-DD format" });
    return;
  }

  try {
    const records = await listAttendance({
      userId: typeof req.query.userId === "string" ? req.query.userId : undefined,
      date: typeof date === "string" ? date : undefined,
      status: typeof status === "string" ? status as AttendanceStatus : undefined
    });
    res.status(200).json({ status: "success", data: records });
  } catch (error) {
    next(error);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  const idValue = getRouteParam(req.params.id);
  const id = idValue ? parseId(idValue) : null;
  if (!id) {
    res.status(400).json({ status: "error", message: "id must be a positive integer" });
    return;
  }

  try {
    const record = await getAttendanceById(id);
    if (!record) {
      res.status(404).json({ status: "error", message: "Attendance record not found" });
      return;
    }
    res.status(200).json({ status: "success", data: record });
  } catch (error) {
    next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  const idValue = getRouteParam(req.params.id);
  const id = idValue ? parseId(idValue) : null;
  if (!id) {
    res.status(400).json({ status: "error", message: "id must be a positive integer" });
    return;
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({ status: "error", message: "At least one field is required" });
    return;
  }

  const errors = validateBody(req.body, false);
  if (errors.length) {
    res.status(400).json({ status: "error", message: "Validation failed", errors });
    return;
  }

  try {
    const record = await updateAttendance(id, {
      userId: typeof req.body.userId === "string" ? req.body.userId.trim() : undefined,
      date: req.body.date,
      status: req.body.status,
      checkInTime: req.body.checkInTime,
      checkOutTime: req.body.checkOutTime
    });
    if (!record) {
      res.status(404).json({ status: "error", message: "Attendance record not found" });
      return;
    }
    res.status(200).json({ status: "success", data: record });
  } catch (error) {
    next(error);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  const idValue = getRouteParam(req.params.id);
  const id = idValue ? parseId(idValue) : null;
  if (!id) {
    res.status(400).json({ status: "error", message: "id must be a positive integer" });
    return;
  }

  try {
    const deleted = await deleteAttendance(id);
    if (!deleted) {
      res.status(404).json({ status: "error", message: "Attendance record not found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
