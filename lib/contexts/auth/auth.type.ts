import { WebRole } from "@prisma/client";

export type AuthUser = {
  id: number;
  username: string;
  head: string;
  role: WebRole;
};