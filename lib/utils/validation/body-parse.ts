import { NextResponse } from "next/server";
import { ZodObject } from "zod";
import { HttpStatus } from "../http";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const parseBody = <T>(schema: ZodObject<any>, body: any): T | NextResponse => {
  try {
    return schema.parse(body) as T;
  } catch (e) {
    return new NextResponse(JSON.stringify({ message: "Invalid Body", statusCode: HttpStatus.BAD_REQUEST }), {
      status: HttpStatus.BAD_REQUEST
    });
  }
};