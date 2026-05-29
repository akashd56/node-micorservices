import z from "zod";

const createUserSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, { error: "password must at least be 8 characters" }),
});

type createUserDto = z.infer<typeof createUserSchema>;

export { createUserSchema, type createUserDto };
