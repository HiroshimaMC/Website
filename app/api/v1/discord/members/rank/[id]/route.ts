import { HttpStatus } from "@lib/utils/http";
import { neededXp } from "@lib/utils/math";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { GetRankParams, GetRankSchema } from "./get-rank.type";

export const GET = async(request: NextRequest, { params }: { params: GetRankParams }): Promise<NextResponse> => {
  const paramsValidation = parseBody<GetRankParams>(GetRankSchema, params);
  if (paramsValidation instanceof NextResponse) return paramsValidation;

  const id = paramsValidation.id;

  const members = await prisma.discordMember.findMany({
    orderBy: {
      xp: "desc"
    }
  });

  const member = members.find((m) => m.id === id);
  if (!member) {
    return new NextResponse(JSON.stringify({
      xp: 0,
      requiredXp: neededXp(1),
      level: 1,
      rank: members.length + 1
    }), {
      status: HttpStatus.ACCEPTED
    });
  }

  return new NextResponse(JSON.stringify({
    xp: member.xp,
    requiredXp: neededXp(member.level),
    level: member.level,
    rank: members.findIndex((member) => member.id === id) + 1
  }), {
    status: HttpStatus.ACCEPTED
  });
};