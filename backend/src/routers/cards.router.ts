import express, { Response, Request } from "express";
import { randomUUID } from "node:crypto";
import {
  Card,
  CreateCardRequest,
  GetCardsResponse,
  UpdateCardRequest,
} from "../types/cards";
import {
  createCard,
  deleteCard,
  getManyCards,
  getOneCard,
  updateCard,
} from "../database/cardsRepository";
import { validateCardInput } from "./validation/validateCardInput";
import { CardIdParams, ColumnIdParams } from "../types/common/Params";
import { checkCardExistence, checkColumnExistence } from "./middleware";
import { getOneColumn } from "../database/columnsRepository";

export const cardsRoute = "/boards/:board_id/columns/:column_id/cards";
export const cardsRouter = express.Router({ mergeParams: true });

cardsRouter.get(
  "/",
  (request: Request<ColumnIdParams>, response: Response<GetCardsResponse>) => {
    const cards = getManyCards(request.params);
    response.json(cards);
  },
);

cardsRouter.get(
  "/:card_id",
  (request: Request<CardIdParams>, response: Response<Card>) => {
    const card = getOneCard(request.params);

    if (!card) {
      response.sendStatus(404);
      return;
    }

    response.json(card);
  },
);

cardsRouter.post(
  "/",
  validateCardInput,
  checkColumnExistence,
  (
    request: Request<ColumnIdParams, Card, CreateCardRequest>,
    response: Response<Card>,
  ) => {
    const newCard: Card = {
      id: randomUUID(),
      text: request.body.text,
      column_id: request.params.column_id,
    };

    createCard(newCard);
    response.status(201).json(newCard);
  },
);

cardsRouter.put(
  "/:card_id",
  validateCardInput,
  (
    { body, params }: Request<CardIdParams, Card, UpdateCardRequest>,
    response: Response<Card | string | { error: string }>,
  ) => {
    if (typeof body.column_id !== "string" || !body.column_id.trim()) {
      response.status(400).send({ error: "Validation error" });
      return;
    }

    if (params.column_id !== body.column_id) {
      const column = getOneColumn(body.column_id, params.board_id);

      if (!column) {
        response.status(404).send("Column not found");
        return;
      }
    }

    const updatedCard: Card = {
      id: params.card_id,
      text: body.text,
      column_id: body.column_id,
    };

    if (!updateCard(updatedCard, params)) {
      response.status(404).send("Card not found");
      return;
    }

    response.json(updatedCard);
  },
);

cardsRouter.delete(
  "/:card_id",
  checkCardExistence,
  (request: Request<CardIdParams>, response: Response<void>) => {
    deleteCard(
      request.params.card_id,
      request.params.column_id,
      request.params.board_id,
    );
    response.sendStatus(204);
  },
);
