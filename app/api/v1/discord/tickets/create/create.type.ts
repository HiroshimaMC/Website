import { z } from "zod";

export const CreateTicketSchema = z.object({
  authorId: z.string(),
  authorUsername: z.string()
});

export type CreateTicketBody = z.infer<typeof CreateTicketSchema>;