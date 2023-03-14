export class HttpException extends Error {

  constructor(public statusCode: number, message: string) {
    super(message);
    Object.setPrototypeOf(this, HttpException.prototype);
  }

}