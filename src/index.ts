import express from "express";
import { PORT } from "./config";
import { cardsRoute, cardsRouter } from "./routers/cards.router";

const server = express();

server.get("/", (request, response) => {
  response.send("It's OKAY!");
});

server.use(cardsRoute, cardsRouter);

server.listen(PORT);
