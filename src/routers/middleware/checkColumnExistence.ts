import { NextFunction, Request, Response } from "express";
import { ColumnIdParams } from "../../types/common/Params";
import { getOneColumn } from "../../database/columnsRepository";

export const checkColumnExistence = async (
  { params: { column_id, board_id } }: Request<ColumnIdParams>,
  response: Response,
  next: NextFunction,
): Promise<void> => {
  const column = await getOneColumn(column_id, board_id);

  if (column) {
    next();
    return;
  }

  response.status(404).send("Column not found");
};
