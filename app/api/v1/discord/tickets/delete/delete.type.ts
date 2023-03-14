import { z } from "zod";

export const DeleteTicketSchema = z.object({
  id: z.number()
});

export type DeleteTicketBody = z.infer<typeof DeleteTicketSchema>;