import { ZodObject } from "zod";
import { HttpException, HttpStatus } from "../http";

export const parseBody = (schema: ZodObject<never>, body: unknown): void | HttpException => {
  try {
    schema.parse(body);
  } catch {
    throw new HttpException(HttpStatus.BAD_REQUEST, "Invalid Body");
  }
};