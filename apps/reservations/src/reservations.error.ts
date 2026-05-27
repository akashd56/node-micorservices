import { HttpStatus } from "./reservations.constants.js";

abstract class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

/**
 * 404 Not Found
 */
class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(message, HttpStatus.NOT_FOUND);
  }
}

/**
 * 400 Bad Request
 */
class BadRequestError extends AppError {
  constructor(message: string = "Bad request") {
    super(message, HttpStatus.BAD_REQUEST);
  }
}

export { AppError, NotFoundError, BadRequestError };
