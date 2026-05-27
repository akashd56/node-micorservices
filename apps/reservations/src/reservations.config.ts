import { commonEnvSchema, validateEnv } from "@node-ms/common";
import * as z from "zod";

import "dotenv/config";

export const reservationEnvSchema = commonEnvSchema.extend({
  PORT: z.coerce.number().default(3000),
});

export const env = validateEnv(reservationEnvSchema);
