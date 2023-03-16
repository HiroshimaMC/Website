import { z } from "zod";

export const CreateInviteSchema = z.object({
  inviterId: z.string(),
  joinerId: z.string()
});

export type CreateInviteBody = z.infer<typeof CreateInviteSchema>;