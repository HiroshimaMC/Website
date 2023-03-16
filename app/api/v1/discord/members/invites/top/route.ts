import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { NextResponse } from "next/server";

export const GET = async(): Promise<NextResponse> => {
  const invites = await prisma.discordInvite.findMany();

  let filteredInvites: { inviterId: string, uses: number }[] = [];

  for (const invite of invites) {
    const exist = filteredInvites.find((i) => i.inviterId === invite.discordMemberId);
    if (exist) continue;

    filteredInvites.push({
      inviterId: invite.discordMemberId,
      uses: invites.filter((i) => i.discordMemberId === invite.discordMemberId).length
    });
  }

  filteredInvites = filteredInvites.sort((a, b) => b.uses - a.uses);

  console.log(filteredInvites);

  return new NextResponse(JSON.stringify(filteredInvites), { status: HttpStatus.OK });
};