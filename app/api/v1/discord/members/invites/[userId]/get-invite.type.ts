import { z } from "zod";

export const GetInviteSchema = z.object({
  userId: z.string()
});

export type GetInviteParams = z.infer<typeof GetInviteSchema>;