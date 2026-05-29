import type { Request, Response, NextFunction } from "express";
import z from "zod";
import { HttpStatus } from "../utils/constants.js";

import { AppError } from "../utils/errors.js";

const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof z.ZodError) {
    return res.status(HttpStatus.BAD_REQUEST).json({
      status: "VALIDATION_ERROR",
      errors: err.issues.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.name,
      message: err.message,
    });
  }

  const message = err instanceof Error ? err.message : String(err);

  return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
    status: "UNKNOWN_ERROR",
    message,
  });
};

export { errorHandler };
