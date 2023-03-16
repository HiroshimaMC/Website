import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { GetInviteParams, GetInviteSchema } from "./get-invite.type";

export const GET = async(request: NextRequest, { params }: { params: GetInviteParams }): Promise<NextResponse> => {
  const paramsValidation = parseBody<GetInviteParams>(GetInviteSchema, params);
  if (paramsValidation instanceof NextResponse) return paramsValidation;

  const userId = paramsValidation.userId;

  const invites = await prisma.discordInvite.findMany({
    where: {
      discordMemberId: userId
    },
    select: {
      createdAt: true,
      userId: true
    }
  });

  return new NextResponse(JSON.stringify(invites), { status: HttpStatus.OK });
};