import { z } from "zod";

export const CloseTicketSchema = z.object({
  id: z.number()
});

export type CloseTicketBody = z.infer<typeof CloseTicketSchema>;