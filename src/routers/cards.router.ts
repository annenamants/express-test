import express, { Response, Request } from "express";
import { Card, CreateCardRequest, GetCardsResponse } from "../types/cards";
import { IIdentified } from "../types/common";

export const cardsRoute = "/cards";
export const cardsRouter = express.Router();

cardsRouter.get(
  "/",
  (request: Request<{}, {}>, response: Response<GetCardsResponse>) => {},
);

cardsRouter.get(
  "/:id",
  (request: Request<IIdentified, {}>, response: Response<Card>) => {},
);

cardsRouter.post(
  "/",
  (request: Request<{}, CreateCardRequest>, response: Request<Card>) => {},
);

cardsRouter.put(
  "/:id",
  (request: Request<IIdentified, Card>, response: Request<Card>) => {},
);

cardsRouter.delete(
  "/",
  (request: Request<IIdentified>, response: Response<void>) => {},
);
