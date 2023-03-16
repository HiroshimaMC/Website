import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { CreateInviteBody, CreateInviteSchema } from "./create-invite.type";

export const POST = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<CreateInviteBody>(CreateInviteSchema, await request.json());
  if (body instanceof NextResponse) return body;

  if (body.inviterId !== body.joinerId) {
    const hasAlreadyJoin = await prisma.discordInvite.findFirst({
      where: {
        discordMemberId: body.inviterId,
        userId: body.joinerId
      }
    });

    if (!hasAlreadyJoin) {
      await prisma.discordInvite.create({
        data: {
          discordMemberId: body.inviterId,
          userId: body.joinerId
        }
      });
    }
  }

  return new NextResponse(JSON.stringify({ success: true }), { status: HttpStatus.OK });
};