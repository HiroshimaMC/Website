import { z } from "zod";

export const CreateMemberSchema = z.object({
  id: z.string(),
  username: z.string()
});

export type CreateMemberBody = z.infer<typeof CreateMemberSchema>;