import { z } from "zod";

export const SetChannelIdSchema = z.object({
  ticketId: z.number(),
  channelId: z.string()
});

export type SetChannelIdBody = z.infer<typeof SetChannelIdSchema>;