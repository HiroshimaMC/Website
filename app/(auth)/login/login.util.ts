import { LoginPayload } from "./login.type";
import { request } from "@lib/utils/request";

export const login = async(payload: LoginPayload): Promise<void> => {
  const response = await request("POST", "/api/v1/web/auth/login", {
    body: JSON.stringify(payload)
  });

  if (!response.success) throw new Error("Invalid credentials");
};