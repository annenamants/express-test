import { db } from "./db";
import { Board } from "../types/boards";
import { Id } from "../types/common";

export const isBoard = (data: unknown): data is Board => {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "string" &&
    "name" in data &&
    typeof data.name === "string"
  );
};

export const createBoard = (board: Board): void => {
  db.prepare(
    `
    INSERT INTO boards (id, name)
    VALUES (?, ?);
  `,
  ).run(board.id, board.name);
};

export const updateBoard = (board: Board): void => {
  db.prepare(
    `
    UPDATE boards
    SET name = ?
    WHERE id = ?;
  `,
  ).run(board.name, board.id);
};

export const deleteBoard = (id: Id): void => {
  db.prepare(
    `
    DELETE FROM boards
    WHERE id = ?;
  `,
  ).run(id);
};

export const getOneBoard = (id: Id): Board | null => {
  const row = db
    .prepare(
      `
      SELECT id, name
      FROM boards
      WHERE id = ?;
    `,
    )
    .get(id);

  return isBoard(row) ? row : null;
};

export const getManyBoards = (): Board[] => {
  const rows: unknown[] = db
    .prepare(
      `
      SELECT id, name
      FROM boards;
    `,
    )
    .all();

  return rows.filter(isBoard);
};
