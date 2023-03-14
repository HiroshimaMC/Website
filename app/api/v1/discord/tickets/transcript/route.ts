import { HttpStatus } from "@lib/utils/http";
import prisma from "@lib/utils/prisma";
import { parseBody } from "@lib/utils/validation";
import { NextRequest, NextResponse } from "next/server";
import { TranscriptTicketsBody, TranscriptTicketsSchema } from "./transcript.type";

export const GET = async(request: NextRequest): Promise<NextResponse> => {
  const body = parseBody<TranscriptTicketsBody>(TranscriptTicketsSchema, await request.json());
  if (body instanceof NextResponse) return body;

  const { authorId, content, attachments, channelId, messageId } = body;
  try {
    await prisma.discordTicketMessage.create({
      data: {
        id: messageId,
        authorId,
        content,
        attachments,
        ticketChannelId: channelId
      }
    });
  } catch {
    return new NextResponse(JSON.stringify({
      error: "An error occurred.", statusCode: HttpStatus.INTERNAL_SERVER_ERROR
    }), {
      status: HttpStatus.ACCEPTED
    });
  }

  return new NextResponse(JSON.stringify({ success: true }), { status: HttpStatus.ACCEPTED });
};