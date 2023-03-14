import { HttpStatus } from "@lib/utils/http";
import { neededXp, random } from "@lib/utils/math";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { IncreaseMessagesBody, IncreaseMessagesSchema, XpCooldown } from "./increase.type";

let xpCooldown: XpCooldown[] = [];

const hasCooldown = (id: string): boolean => {
  return !!xpCooldown.find((cooldown) => cooldown.id === id && cooldown.time > Date.now());
};

const addCooldown = (id: string): void => {
  xpCooldown = xpCooldown.filter((cooldown) => cooldown.id !== id);
  xpCooldown.push({
    id,
    time: Date.now() + 20_000
  });
};

export const PATCH = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<IncreaseMessagesBody>(IncreaseMessagesSchema, await request.json());
  if (body instanceof NextResponse) return body;

  let gainXp = 0;
  if (!hasCooldown(body.id)) {
    addCooldown(body.id);
    gainXp = random(1, 5);
  }

  // Find user and increases messages
  try {
    const member = await prisma.discordMember.update({
      where: {
        id: body.id
      },
      data: {
        messagesCount: { increment: 1 },
        xp: { increment: gainXp }
      }
    });

    const upLevel = member.xp >= neededXp(member.level);

    if (upLevel) {
      await prisma.discordMember.update({
        where: {
          id: member.id
        },
        data: {
          level: { increment: 1 }
        }
      });
    }

    return new NextResponse(JSON.stringify({
      level: member.level + (upLevel ? 1 : 0),
      upLevel
    }), {
      status: HttpStatus.ACCEPTED
    });
  } catch {
    // If user does not exist, create new one
    await prisma.discordMember.create({
      data: {
        messagesCount: 1,
        xp: gainXp,
        ...body
      }
    });

    return new NextResponse(JSON.stringify({
      level: 1,
      upLevel: false
    }), {
      status: HttpStatus.ACCEPTED
    });
  }
};