import express from "express";
import { PORT } from "./config";
import { cardsRoute, cardsRouter } from "./routers/cards.router";
import { createTables } from "./database/createTables";

try {
  createTables();

  const server = express();
  server.use(express.json());
  server.use(cardsRoute, cardsRouter);

  server.get("/", (request, response) => {
    response.send("It's OKAY!");
  });

  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error("Failed to start server:", error);
  process.exit(1);
}
