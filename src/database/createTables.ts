import { db } from "./db";

export const createTables = (): void => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS cards (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL
    );
  `);
};
