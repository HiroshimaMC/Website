import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .email({
      message: "Adresse email invalide"
    })
    .min(1, {
      message: "Ce champ est requis"
    }),
  password: z
    .string()
    .min(1, {
      message: "Ce champ est requis"
    })
});

export type LoginPayload = z.infer<typeof LoginSchema>;