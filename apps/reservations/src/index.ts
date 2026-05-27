import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";

import { connectToDB, getLoggerMiddleware } from "@node-ms/common";
import { env } from "./reservations.config.js";

import { HttpStatus } from "./reservations.constants.js";

import {
  createReservation,
  getReservations,
  getReservation,
} from "./reservations.controller.js";

import { AppError } from "./reservations.error.js";
import { validateCreateReservation } from "./reservations.middleware.js";
import { createReservationSchema } from "./reservations.dto.js";
import z from "zod";

const bootstrap = async () => {
  try {
    await connectToDB(env.MONGO_URI);

    const app = express();

    app.use(getLoggerMiddleware(env.NODE_ENV));
    app.use(cors());
    app.use(express.json());

    app.get("/health", (_req, res) => {
      res.status(HttpStatus.OK).send("<p>reservations service is running!</p>");
    });

    app.post(
      "/reservations",
      validateCreateReservation(createReservationSchema),
      createReservation,
    );

    app.get("/", (_req, res) =>
      res.json({ message: "Reservations service is running!" }),
    );

    app.get("/reservations", getReservations);
    app.get("/reservations/:id", getReservation);

    app.use(
      (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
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
      },
    );

    app.listen(env.PORT, () => {
      console.log(`reservations service listening on PORT ${env.PORT}`);
    });
  } catch (error: unknown) {
    console.error(
      "encountered errors while starting reservations service",
      error,
    );
  }
};

bootstrap();
