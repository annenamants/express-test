import express, { Response, Request } from "express";
import { randomUUID } from "node:crypto";
import { Card, CreateCardRequest, GetCardsResponse } from "../types/cards";
import { IIdentified } from "../types/common";
import {
  createCard,
  deleteCard,
  getManyCards,
  getOneCard,
  updateCard,
} from "../database/cardsRepository";

export const cardsRoute = "/cards";
export const cardsRouter = express.Router();

// Получить все карточки
cardsRouter.get(
  "/",
  (_request: Request, response: Response<GetCardsResponse>) => {
    const cards = getManyCards();
    response.json(cards);
  },
);

// Получить одну карточку по id
cardsRouter.get(
  "/:id",
  (request: Request<IIdentified>, response: Response<Card>) => {
    const card = getOneCard(request.params.id);

    if (!card) {
      response.sendStatus(404);
      return;
    }

    response.json(card);
  },
);

// Создать карточку
cardsRouter.post(
  "/",
  (request: Request<{}, {}, CreateCardRequest>, response: Response<Card>) => {
    const newCard: Card = {
      id: randomUUID(),
      text: request.body.text,
    };

    createCard(newCard);
    response.status(201).json(newCard);
  },
);

// Обновить карточку
cardsRouter.put(
  "/:id",
  (request: Request<IIdentified, {}, Card>, response: Response<Card>) => {
    const existing = getOneCard(request.params.id);

    if (!existing) {
      response.sendStatus(404);
      return;
    }

    const updatedCard: Card = {
      id: request.params.id,
      text: request.body.text,
    };

    updateCard(updatedCard);
    response.json(updatedCard);
  },
);

// Удалить карточку
cardsRouter.delete(
  "/:id",
  (request: Request<IIdentified>, response: Response<void>) => {
    deleteCard(request.params.id);
    response.sendStatus(204);
  },
);
