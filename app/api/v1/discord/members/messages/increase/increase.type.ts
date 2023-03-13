import { z } from "zod";

export const IncreaseMessagesSchema = z.object({
  id: z.string(),
  username: z.string()
});

export type IncreaseMessagesBody = z.infer<typeof IncreaseMessagesSchema>;

export type XpCooldown = {
  id: string;
  time: number;
}