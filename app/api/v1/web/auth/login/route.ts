import { compareSync } from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { LoginBody, LoginSchema } from "./login.type";
import { generateTokens, hashToken } from "@lib/utils/jwt";
import { HttpStatus } from "@lib/utils/http";

export const POST = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<LoginBody>(LoginSchema, await request.json());
  if (body instanceof NextResponse) return body;

  const user = await prisma.webUser.findUnique({
    where: {
      email: body.email
    }
  });

  if (!user) return new NextResponse(JSON.stringify({
    message: "Invalid credentials.",
    statusCode: HttpStatus.CONFLICT
  }), {
    status: HttpStatus.CONFLICT
  });

  const isPasswordValid = compareSync(body.password, user.password);
  if (!isPasswordValid) return new NextResponse(JSON.stringify({
    message: "Invalid credentials.",
    statusCode: HttpStatus.CONFLICT
  }), {
    status: HttpStatus.CONFLICT
  });

  // Generate access and refresh tokens
  const jti = uuidv4();
  const { accessToken, refreshToken } = generateTokens(user.id, jti);
  await prisma.webRefreshToken.create({
    data: {
      id: jti,
      hashedToken: hashToken(refreshToken),
      userId: user.id
    }
  });

  const response = new NextResponse(JSON.stringify({ success: true }));

  response.cookies.set("accessToken", `Bearer ${accessToken}`, { path: "/", maxAge: 15 * 24 * 60 * 60 });
  response.cookies.set("refreshToken", refreshToken, { path: "/", maxAge: 15 * 24 * 60 * 60 });

  return response;
};