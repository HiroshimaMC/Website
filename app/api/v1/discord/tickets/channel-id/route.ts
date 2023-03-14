import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { SetChannelIdBody, SetChannelIdSchema } from "./channel-id.type";

export const PATCH = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<SetChannelIdBody>(SetChannelIdSchema, await request.json());
  if (body instanceof NextResponse) return body;

  try {
    await prisma.discordTicket.update({
      where: {
        id: body.ticketId
      },
      data: {
        channelId: body.channelId
      }
    });
  } catch {
    return new NextResponse(JSON.stringify({ message: "Ticket not found", statusCode: HttpStatus.NOT_FOUND }), {
      status: HttpStatus.NOT_FOUND
    });
  }

  return new NextResponse(JSON.stringify({ success: true }), {
    status: HttpStatus.ACCEPTED
  });
};