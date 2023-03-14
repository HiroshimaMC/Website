
import { z } from "zod";

export const TranscriptTicketsSchema = z.object({
  authorId: z.string(),
  content: z.string().optional(),
  attachments: z.array(z.string()),
  channelId: z.string(),
  messageId: z.string()
});

export type TranscriptTicketsBody = z.infer<typeof TranscriptTicketsSchema>;