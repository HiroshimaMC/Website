import { z } from "zod";

export const GetRankSchema = z.object({
  id: z.string()
});

export type GetRankParams = z.infer<typeof GetRankSchema>;