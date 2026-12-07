import { Response, Request } from "express";
import { CreateColumnRequest } from "../../types/columns";

export const validateColumnInput = (
  { body }: Request<{}, {}, CreateColumnRequest>,
  response: Response,
  next: () => void,
): void => {
  if (typeof body !== "object" || !body.name || typeof body.name !== "string") {
    response.status(400).send({
      error: "Validation error",
    });

    return;
  }

  next();
};
