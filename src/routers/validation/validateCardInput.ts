import { Response, Request } from "express";
import { CreateCardRequest } from "../../types/cards";

export const validateCardInput = (
  { body }: Request<{}, {}, CreateCardRequest>,
  response: Response,
  next: () => void,
): void => {
  if (typeof body !== "object" || !body.text || typeof body.text !== "string") {
    response.status(400).send({
      error: "Validation error",
    });

    return;
  }

  next();
};
