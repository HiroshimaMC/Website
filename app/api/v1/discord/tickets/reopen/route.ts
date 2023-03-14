import { parseBody } from "@lib/utils/validation";
import { ReopenTicketSchema, ReopenTicketBody } from "./reopen.type";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@lib/utils/prisma";
import { DiscordTicketStatus } from "@prisma/client";
import { HttpStatus } from "@lib/utils/http";

export const PATCH = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<ReopenTicketBody>(ReopenTicketSchema, await request.json());
  if (body instanceof NextResponse) return body;

  const ticket = await prisma.discordTicket.findUnique({
    where: {
      id: body.id
    }
  });
  if (!ticket || ticket.status !== DiscordTicketStatus.CLOSED) {
    return new NextResponse(JSON.stringify({ message: "ticket_cannot_be_closed", statusCode: HttpStatus.CONFLICT }), {
      status: HttpStatus.CONFLICT
    });
  }

  const closedTicket = await prisma.discordTicket.update({
    where: {
      id: ticket.id
    },
    data: {
      status: DiscordTicketStatus.OPENED,
      closedAt: null
    }
  });

  return new NextResponse(JSON.stringify({
    usersId: closedTicket.usersId
  }), {
    status: HttpStatus.ACCEPTED
  });
};