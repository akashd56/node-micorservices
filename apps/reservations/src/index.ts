import express from "express";
import cors from "cors";

import { connectToDB, getLoggerMiddleware } from "@node-ms/common";
import { env } from "./reservations.config.js";

import { HttpStatus } from "@node-ms/common";

import {
  createReservation,
  getReservations,
  getReservation,
} from "./reservations.controller.js";

import { validate, errorHandler } from "@node-ms/common";
import { createReservationSchema } from "./reservations.dto.js";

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
      validate(createReservationSchema),
      createReservation,
    );

    app.get("/", (_req, res) =>
      res.json({ message: "Reservations service is running!" }),
    );

    app.get("/reservations", getReservations);
    app.get("/reservations/:id", getReservation);

    app.use(errorHandler);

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
