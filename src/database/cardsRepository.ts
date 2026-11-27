import { db } from "../database/db"; // укажите ваш путь к файлу с db
import { Card } from "../types/cards";

export const isCard = (data: unknown): data is Card => {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "string" &&
    "text" in data &&
    typeof data.text === "string"
  );
};

// create
export const createCard = (card: Card): void => {
  db.prepare(
    `
    INSERT INTO cards (id, text)
    VALUES (?, ?);
  `,
  ).run(card.id, card.text);
};

// update
export const updateCard = (card: Card): void => {
  db.prepare(
    `
    UPDATE cards
    SET text = ?
    WHERE id = ?;
  `,
  ).run(card.text, card.id);
};

// delete
export const deleteCard = (id: string): void => {
  db.prepare(
    `
    DELETE FROM cards
    WHERE id = ?;
  `,
  ).run(id);
};

// getOne
export const getOneCard = (id: string): Card | null => {
  const row = db
    .prepare(
      `
      SELECT id, text
      FROM cards
      WHERE id = ?;
    `,
    )
    .get(id);

  return isCard(row) ? row : null;
};

// getMany
export const getManyCards = (): Card[] => {
  const rows: unknown[] = db
    .prepare(
      `
      SELECT id, text
      FROM cards;
    `,
    )
    .all();

  return rows.filter(isCard);
};
