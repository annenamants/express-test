import express from "express";
import { ADMIN_LOGIN, ADMIN_PASSWORD, PORT } from "./config";
import { cardsRoute, cardsRouter } from "./routers/cards.router";
import { createTables } from "./database/createTables";
import basicAuth from "express-basic-auth";
import { logger } from "./logger";
import { boardsRoute, boardsRouter } from "./routers/boards.router";
import { columnsRoute, columnsRouter } from "./routers/columns.router";

const ADMIN = {
  [ADMIN_LOGIN]: ADMIN_PASSWORD,
};

try {
  createTables();

  const server = express();

  const origin = process.env.CORS_ORIGIN;
  if (origin) {
    server.use((request, response, next) => {
      response.vary("Origin");
      if (request.get("Origin") === origin) {
        response.set("Access-Control-Allow-Origin", origin);
        if (request.method === "OPTIONS") {
          response.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
          response.set("Access-Control-Allow-Headers", "Authorization, Content-Type");
          response.sendStatus(204);
          return;
        }
      }
      next();
    });
  }

  server.use(
    basicAuth({
      users: ADMIN,
      challenge: true,
    }),
  );
  server.use(express.json());
  server.use(boardsRoute, boardsRouter);
  server.use(columnsRoute, columnsRouter);
  server.use(cardsRoute, cardsRouter);
  server.use(logger);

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
