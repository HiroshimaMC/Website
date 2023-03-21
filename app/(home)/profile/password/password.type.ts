import { z } from "zod";

export const PasswordSchema = z.object({
  oldPassword: z
    .string()
    .min(1, {
      message: "Ce champ est requis"
    }),
  newPassword: z
    .string()
    .min(1, {
      message: "Ce champ est requis"
    }),
  confirmNewPassword: z
    .string()
    .min(1, {
      message: "Ce champ est requis"
    })
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Mots de passes non identiques",
  path: ["confirmNewPassword"]
});

export type PasswordPayload = z.infer<typeof PasswordSchema>;