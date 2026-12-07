import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { SQLITE_PATH } from "../config";

let db: DatabaseSync;

try {
  mkdirSync(dirname(SQLITE_PATH), { recursive: true });
  db = new DatabaseSync(SQLITE_PATH);
  console.log("Database connected:", SQLITE_PATH);
} catch (error) {
  console.error("Failed to connect to database:", error);
  process.exit(1);
}

export { db };
