import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .email({ message: "Adresse email invalide" }),
  password: z.string()
});

export type LoginBody = z.infer<typeof LoginSchema>;