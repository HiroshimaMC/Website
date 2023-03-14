import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { DiscordTicketStatus } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { CloseTicketBody, CloseTicketSchema } from "./close.type";

export const PATCH = async (request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<CloseTicketBody>(CloseTicketSchema, await request.json());
  if (body instanceof NextResponse) return body;

  // Check if ticket exist and if is open
  const ticket = await prisma.discordTicket.findUnique({
    where: {
      id: body.id
    }
  });
  if (!ticket || ticket.status !== DiscordTicketStatus.OPENED) {
    return new NextResponse(JSON.stringify({
      message: "ticket_cannot_be_closed",
      statusCode: HttpStatus.CONFLICT
    }), {
      status: HttpStatus.CONFLICT
    });
  }

  const closedTicket = await prisma.discordTicket.update({
    where: {
      id: ticket.id
    },
    data: {
      status: DiscordTicketStatus.CLOSED,
      closedAt: new Date()
    }
  });

  return new NextResponse(JSON.stringify({ usersId: closedTicket.usersId }), {
    status: HttpStatus.ACCEPTED
  });
};