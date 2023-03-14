import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { CreateMemberBody, CreateMemberSchema } from "./create.type";

export const POST = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<CreateMemberBody>(CreateMemberSchema, await request.json());
  if (body instanceof NextResponse) return body;

  try {
    await prisma.discordMember.create({
      data: body
    });

    return new NextResponse(JSON.stringify({ success: true }), {
      status: HttpStatus.CREATED
    });
  } catch {
    return new NextResponse(JSON.stringify({ message: "Member already exist.", statusCode: HttpStatus.BAD_REQUEST }), {
      status: HttpStatus.BAD_REQUEST
    });
  }
};