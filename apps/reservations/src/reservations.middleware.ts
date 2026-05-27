import type { Request, Response, NextFunction } from "express";
import z from "zod";

const validateCreateReservation =
  (schema: z.ZodObject) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync(req.body);

    if (!result.success) {
      return next(result.error);
    }

    req.body = result.data;

    next();
  };

export { validateCreateReservation };
