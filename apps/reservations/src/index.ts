import express from "express";
import { connectToDB } from "@node-ms/common";
import { env } from "./config/index.js";

const bootstrap = async () => {
  try {
    await connectToDB(env.MONGO_URI);

    const app = express();
    app.use(express.json());

    app.get("/health", (_req, res) => {
      res.send("<p>reservations service is running!</p>");
    });

    const PORT = env.PORT;

    app.listen(PORT, () => {
      console.log(`reservations service listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("encountered errors while starting reservations service");
  }
};

bootstrap();
