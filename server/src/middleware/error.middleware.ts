import { Request, Response, NextFunction } from "express";

export const notFoundHandler = (
  req: Request,
  res: Response
) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.originalUrl} not found`
  });
};

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  res.status(500).json({
    status: "error",
    message: "Internal server error"
  });
};