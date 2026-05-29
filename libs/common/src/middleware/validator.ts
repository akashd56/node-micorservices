import z from "zod";
import type { Request, Response, NextFunction } from "express";

const validate =
  (schema: z.ZodObject) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync(req.body);

    if (!result.success) {
      return next(result.error);
    }

    req.body = result.data;

    return next();
  };

export { validate };
