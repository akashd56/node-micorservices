import * as z from "zod";

const commonEnvSchema = z.object({
  NODE_ENV: z.enum(["DEVELOPMENT", "TEST", "PRODUCTION"]),
  MONGO_URI: z.url({ error: "MONGO_URI must be valid URI string" }),
});

const validateEnv = <T extends z.ZodType>(
  schema: T,
  envObject = process.env,
) => {
  const result = schema.safeParse(envObject);

  if (!result.success) {
    console.error(
      "errors were encountered while parsing the env schema: ",
      z.treeifyError(result.error),
    );

    process.exit(1);
  }

  return result.data;
};

export { commonEnvSchema, validateEnv };
