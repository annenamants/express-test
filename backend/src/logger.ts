import { Response, Request } from "express";

export const logger = (
  request: Request,
  response: Response,
  next: () => void,
): void => {
  console.log(request.method);
  console.log(request.originalUrl);
  next();
};
