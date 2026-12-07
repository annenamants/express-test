import { db } from "./db";
import { Column } from "../types/columns";
import { Id } from "../types/common";

export const isColumn = (data: unknown): data is Column => {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "string" &&
    "name" in data &&
    typeof data.name === "string" &&
    "board_id" in data &&
    typeof data.board_id === "string"
  );
};

export const createColumn = (column: Column): boolean => {
  const result = db.prepare(
    `
    INSERT INTO columns (id, name, board_id)
    SELECT ?, ?, id FROM boards WHERE id = ?;
  `,
  ).run(column.id, column.name, column.board_id);

  return result.changes > 0;
};

export const updateColumn = (column: Column): void => {
  db.prepare(
    `
    UPDATE columns
    SET name = ?
    WHERE id = ? AND board_id = ?;
  `,
  ).run(column.name, column.id, column.board_id);
};

export const deleteColumn = (id: Id, boardId: Id): void => {
  db.prepare(
    `
    DELETE FROM columns
    WHERE id = ? AND board_id = ?;
  `,
  ).run(id, boardId);
};

export const getOneColumn = (id: Id, boardId: Id): Column | null => {
  const row = db
    .prepare(
      `
      SELECT id, name, board_id
      FROM columns
      WHERE id = ? AND board_id = ?;
    `,
    )
    .get(id, boardId);

  return isColumn(row) ? row : null;
};

export const getManyColumns = (boardId: Id): Column[] => {
  const rows: unknown[] = db
    .prepare(
      `
      SELECT id, name, board_id
      FROM columns
      WHERE board_id = ?;
    `,
    )
    .all(boardId);

  return rows.filter(isColumn);
};
