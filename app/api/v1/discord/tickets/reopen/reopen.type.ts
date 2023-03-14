import { z } from "zod";

export const ReopenTicketSchema = z.object({
  id: z.number()
});

export type ReopenTicketBody = z.infer<typeof ReopenTicketSchema>;