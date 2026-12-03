import express, { Response, Request } from "express";
import { randomUUID } from "node:crypto";
import {
  Column,
  CreateColumnRequest,
  GetColumnsResponse,
} from "../types/columns";
import {
  createColumn,
  deleteColumn,
  getManyColumns,
  getOneColumn,
  updateColumn,
} from "../database/columnsRepository";
import { validateColumnInput } from "./validation";
import { BoardIdParams, ColumnIdParams } from "../types/common/Params";

export const columnsRoute = "/boards/:board_id/columns";
export const columnsRouter = express.Router({ mergeParams: true });

columnsRouter.get(
  "/",
  (request: Request<BoardIdParams>, response: Response<GetColumnsResponse>) => {
    const columns = getManyColumns(request.params.board_id);
    response.json(columns);
  },
);

columnsRouter.get(
  "/:column_id",
  (request: Request<ColumnIdParams>, response: Response<Column>) => {
    const column = getOneColumn(
      request.params.column_id,
      request.params.board_id,
    );

    if (!column) {
      response.sendStatus(404);
      return;
    }

    response.json(column);
  },
);

columnsRouter.post(
  "/",
  validateColumnInput,
  (
    request: Request<BoardIdParams, {}, CreateColumnRequest>,
    response: Response<Column>,
  ) => {
    const newColumn: Column = {
      id: randomUUID(),
      name: request.body.name,
      board_id: request.params.board_id,
    };

    if (!createColumn(newColumn)) {
      response.sendStatus(404);
      return;
    }

    response.status(201).json(newColumn);
  },
);

columnsRouter.put(
  "/:column_id",
  validateColumnInput,
  (
    request: Request<ColumnIdParams, Column, CreateColumnRequest>,
    response: Response<Column>,
  ) => {
    const existing = getOneColumn(
      request.params.column_id,
      request.params.board_id,
    );

    if (!existing) {
      response.sendStatus(404);
      return;
    }

    const updatedColumn: Column = {
      id: request.params.column_id,
      name: request.body.name,
      board_id: request.params.board_id,
    };

    updateColumn(updatedColumn);
    response.json(updatedColumn);
  },
);

columnsRouter.delete(
  "/:column_id",
  (request: Request<ColumnIdParams>, response: Response<void>) => {
    deleteColumn(request.params.column_id, request.params.board_id);
    response.sendStatus(204);
  },
);