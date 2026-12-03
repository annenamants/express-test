import { db } from "./db";
import { Card } from "../types/cards";
import { Id } from "../types/common";
import { CardIdParams, ColumnIdParams } from "../types/common/Params";

export const isCard = (data: unknown): data is Card => {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "string" &&
    "text" in data &&
    typeof data.text === "string" &&
    "column_id" in data &&
    typeof data.column_id === "string"
  );
};

export const createCard = (card: Card): void => {
  db.prepare(
    `
    INSERT INTO cards (id, text, column_id)
    VALUES (?, ?, ?);
  `,
  ).run(card.id, card.text, card.column_id);
};

export const updateCard = (card: Card, source: ColumnIdParams): boolean => {
  const result = db.prepare(
    `
    UPDATE cards
    SET text = ?, column_id = ?
    WHERE id = ?
      AND column_id = ?
      AND column_id IN (SELECT id FROM columns WHERE board_id = ?)
      AND ? IN (SELECT id FROM columns WHERE board_id = ?);
  `,
  ).run(
    card.text, card.column_id, card.id, source.column_id, source.board_id,
    card.column_id, source.board_id,
  );

  return result.changes > 0;
};

export const deleteCard = (cardId: Id, columnId: Id, boardId: Id): void => {
  db.prepare(
    `
    DELETE FROM cards
    WHERE id = ?
      AND column_id = ?
      AND column_id IN (SELECT id FROM columns WHERE board_id = ?);
  `,
  ).run(cardId, columnId, boardId);
};

export const getOneCard = ({
  card_id,
  column_id,
  board_id,
}: CardIdParams): Card | null => {
  const row = db
    .prepare(
      `
      SELECT cards.id, cards.text, cards.column_id
      FROM cards
      JOIN columns ON cards.column_id = columns.id
      WHERE cards.id = ? AND cards.column_id = ? AND columns.board_id = ?;
    `,
    )
    .get(card_id, column_id, board_id);

  return isCard(row) ? row : null;
};

export const getManyCards = ({
  board_id,
  column_id,
}: ColumnIdParams): Card[] => {
  const rows: unknown[] = db
    .prepare(
      `
      SELECT cards.id, cards.text, cards.column_id
      FROM cards
      JOIN columns ON cards.column_id = columns.id
      WHERE cards.column_id = ? AND columns.board_id = ?;
    `,
    )
    .all(column_id, board_id);

  return rows.filter(isCard);
};
