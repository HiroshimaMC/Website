import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { DiscordTicketStatus } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { CreateMemberSchema } from "../../members/create/create.type";
import { CreateTicketBody } from "./create.type";

export const POST = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<CreateTicketBody>(CreateMemberSchema, await request.json());
  if (body instanceof NextResponse) return body;

  const userTickets = await prisma.discordTicket.findMany({
    where: {
      authorId: body.authorId,
      NOT: {
        status: DiscordTicketStatus.DELETED
      }
    }
  });
  if (userTickets.length >= 1) return new NextResponse(JSON.stringify({
    message: "User have to many opened tickets.",
    statusCode: HttpStatus.CONFLICT
  }), {
    status: HttpStatus.CONFLICT
  });

  let newTicket;
  try {
    newTicket = await prisma.discordTicket.create({
      data: {
        authorId: body.authorId,
        usersId: [body.authorId]
      }
    });
  } catch {
    const newMember = await prisma.discordMember.create({
      data: {
        id: body.authorId,
        username: body.authorUsername
      }
    });

    newTicket = await prisma.discordTicket.create({
      data: {
        authorId: newMember.id,
        usersId: [newMember.id]
      }
    });
  }

  return new NextResponse(JSON.stringify({ id: newTicket.id }), {
    status: HttpStatus.ACCEPTED
  });
};