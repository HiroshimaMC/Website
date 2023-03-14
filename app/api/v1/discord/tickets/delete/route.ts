import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { DiscordTicketStatus } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { DeleteTicketBody, DeleteTicketSchema } from "./delete.type";

export const DELETE = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<DeleteTicketBody>(DeleteTicketSchema, await request.json());
  if (body instanceof NextResponse) return body;

  const ticket = await prisma.discordTicket.findUnique({
    where: {
      id: body.id
    }
  });
  if (!ticket || ticket.status === DiscordTicketStatus.DELETED) {
    return new NextResponse(JSON.stringify({ message: "ticket_cannot_be_deleted", statusCode: HttpStatus.CONFLICT }), {
      status: HttpStatus.CONFLICT
    });
  }

  await prisma.discordTicket.update({
    where: {
      id: ticket.id
    },
    data: {
      status: DiscordTicketStatus.DELETED
    }
  });

  return new NextResponse(JSON.stringify({ success: true }), {
    status: HttpStatus.ACCEPTED
  });
};