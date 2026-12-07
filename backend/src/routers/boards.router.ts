import express, { Response, Request } from "express";
import { randomUUID } from "node:crypto";
import { Board, CreateBoardRequest, GetBoardsResponse } from "../types/boards";
import {
  createBoard,
  deleteBoard,
  getManyBoards,
  getOneBoard,
  updateBoard,
} from "../database/boardsRepository";
import { validateBoardInput } from "./validation";
import { BoardIdParams } from "../types/common/Params";
import { GetBoardResponse } from "../types/boards/getBoard.response";

export const boardsRoute = "/boards";
export const boardsRouter = express.Router();

boardsRouter.get(
  "/",
  (_request: Request, response: Response<GetBoardsResponse>) => {
    const boards = getManyBoards();
    response.json(boards);
  },
);

boardsRouter.get(
  "/:board_id",
  (
    request: Request<BoardIdParams, GetBoardResponse | string, {}>,
    response: Response<GetBoardResponse | string>,
  ) => {
    const board = getOneBoard(request.params.board_id);

    if (!board) {
      response.sendStatus(404);
      return;
    }

    response.json(board);
  },
);

boardsRouter.post(
  "/",
  validateBoardInput,
  (request: Request<{}, {}, CreateBoardRequest>, response: Response<Board>) => {
    const newBoard: Board = {
      id: randomUUID(),
      name: request.body.name,
    };

    createBoard(newBoard);
    response.status(201).json(newBoard);
  },
);

boardsRouter.put(
  "/:board_id",
  validateBoardInput,
  (
    request: Request<BoardIdParams, Board, CreateBoardRequest>,
    response: Response<Board>,
  ) => {
    const updatedBoard: Board = {
      id: request.params.board_id,
      name: request.body.name,
    };

    if (!updateBoard(updatedBoard)) {
      response.sendStatus(404);
      return;
    }

    response.json(updatedBoard);
  },
);

boardsRouter.delete(
  "/:board_id",
  (request: Request<BoardIdParams>, response: Response<void>) => {
    deleteBoard(request.params.board_id);
    response.sendStatus(204);
  },
);
