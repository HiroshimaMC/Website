import jwt from "jsonwebtoken";
import crypto from "crypto";
import { AuthUser } from "@lib/contexts/auth";
import { WebRole } from "@prisma/client";

export const generateAccessToken = (userId: number): string => {
  return jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "10m"
  });
};

export const generateRefreshToken = (userId: number, jti: string): string => {
  return jwt.sign({ userId, jti }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: "15d"
  });
};

export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

export const generateTokens = (userId: number, jti: string): Tokens => {
  return {
    accessToken: generateAccessToken(userId),
    refreshToken: generateRefreshToken(userId, jti)
  };
};

export const hashToken = (token: string): string => {
  return crypto.createHash("sha512").update(token).digest("hex");
};

export const getUser = async(): Promise<AuthUser | null> => {
  return {
    id: 1,
    username: "RomainSav",
    head: "https://mc-heads.net/avatar/RomainSav",
    role: WebRole.ADMIN
  };
  // return null;
};