import { db } from "./db";
import { Board } from "../types/boards";
import { Id } from "../types/common";
import { GetBoardResponse, GetBoardResponseColumn } from "../types/boards/getBoard.response";

type OneBoardDatabaseResult = {
  boards_id: Id;
  boards_name: string;
  columns_id: Id | null;
  columns_name: string | null;
  cards_id: Id | null;
  cards_text: string | null;
};

export const isOneBoardResult = (data: unknown): data is OneBoardDatabaseResult => {
  return (
    typeof data === "object" &&
    data !== null &&
    "boards_id" in data && typeof data.boards_id === "string" &&
    "boards_name" in data && typeof data.boards_name === "string" &&
    "columns_id" in data && (data.columns_id === null || typeof data.columns_id === "string") &&
    "columns_name" in data && (data.columns_name === null || typeof data.columns_name === "string") &&
    "cards_id" in data && (data.cards_id === null || typeof data.cards_id === "string") &&
    "cards_text" in data && (data.cards_text === null || typeof data.cards_text === "string")
  );
};

const mapOneBoardResult = (data: OneBoardDatabaseResult[]): GetBoardResponse => {
  const columns: GetBoardResponseColumn[] = [];
  let column: GetBoardResponseColumn | undefined;

  for (const row of data) {
    if (row.columns_id === null || row.columns_name === null) continue;

    if (!column || column.id !== row.columns_id) {
      column = { id: row.columns_id, name: row.columns_name, cards: [] };
      columns.push(column);
    }

    if (row.cards_id !== null && row.cards_text !== null) {
      column.cards.push({ id: row.cards_id, text: row.cards_text });
    }
  }

  return { id: data[0].boards_id, name: data[0].boards_name, columns };
};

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

export const updateBoard = (board: Board): boolean => {
  const result = db.prepare(
    `
    UPDATE boards
    SET name = ?
    WHERE id = ?;
  `,
  ).run(board.name, board.id);

  return result.changes > 0;
};

export const deleteBoard = (id: Id): void => {
  db.prepare(
    `
    DELETE FROM boards
    WHERE id = ?;
  `,
  ).run(id);
};

export const getOneBoard = (id: Id): GetBoardResponse | null => {
  const rows: unknown[] = db
    .prepare(
      `
      SELECT boards.id AS boards_id, boards.name AS boards_name,
             columns.id AS columns_id, columns.name AS columns_name,
             cards.id AS cards_id, cards.text AS cards_text
      FROM boards
      LEFT JOIN columns ON boards.id = columns.board_id
      LEFT JOIN cards ON columns.id = cards.column_id
      WHERE boards.id = ?
      ORDER BY columns.name, columns.id, cards.text, cards.id;
    `,
    )
    .all(id);

  return rows.length > 0 && rows.every(isOneBoardResult)
    ? mapOneBoardResult(rows)
    : null;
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
