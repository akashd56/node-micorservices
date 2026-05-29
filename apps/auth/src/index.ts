import express from "express";
import cors from "cors";
import { connectToDB, getLoggerMiddleware, validate } from "@node-ms/common";
import { env } from "./auth.config.js";
import { register } from "./auth.controller.js";
import { createUserSchema } from "./auth.dto.js";

const bootstrap = async () => {
  try {
    await connectToDB(env.MONGO_URI);
    const app = express();

    app.use(getLoggerMiddleware(env.NODE_ENV));
    app.use(cors());
    app.use(express.json());

    app.post("/auth/users", validate(createUserSchema), register);

    app.listen(env.PORT, () => {
      console.log(`auth service listening on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("failed to start auth service", error);
  }
};

bootstrap();
