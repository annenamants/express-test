import { Id } from ".";

export type BoardIdParams = {
  board_id: Id;
};

export type ColumnIdParams = BoardIdParams & {
  column_id: Id;
};

export type CardIdParams = ColumnIdParams & {
  card_id: Id;
};
