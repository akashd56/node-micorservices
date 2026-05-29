import { commonEnvSchema, validateEnv } from "@node-ms/common";
import z from "zod";
import "dotenv/config";

const authEnvSchema = commonEnvSchema.extend({
  PORT: z.coerce.number().default(3001),
  JWT_SECRET: z.string(),
  JWT_EXPIRATION: z.string(),
});

const env = validateEnv(authEnvSchema);

export { env };
