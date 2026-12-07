import { randomUUID } from "crypto";
import { Id } from "../common";

const board = {
  id: randomUUID(),
  name: "board 1",
  columns: [
    {
      id: randomUUID(),
      name: "column 1",
      cards: [
        {
          id: randomUUID(),
          text: "card text",
        },
      ],
    },
  ],
};

export type GetBoardResponseCard = {
  id: Id;
  text: string;
};

export type GetBoardResponseColumn = {
  id: Id;
  name: string;
  cards: GetBoardResponseCard[];
};

export type GetBoardResponse = {
  id: Id;
  name: string;
  columns: GetBoardResponseColumn[];
};
