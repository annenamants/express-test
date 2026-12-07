import { request } from "../../shared/api/request";

export type Board = { id: string; name: string };
export type Card = { id: string; text: string };
export type Column = Board & { cards: Card[] };
export type BoardDetails = Board & { columns: Column[] };

export const boardsPath = "/boards";
export const boardPath = (id: string) => boardsPath + "/" + encodeURIComponent(id);
export const columnsPath = (id: string) => boardPath(id) + "/columns";
export const columnPath = (board: string, column: string) => columnsPath(board) + "/" + encodeURIComponent(column);
export const cardsPath = (board: string, column: string) => columnPath(board, column) + "/cards";
export const cardPath = (board: string, column: string, card: string) => cardsPath(board, column) + "/" + encodeURIComponent(card);
export const listBoards = (auth: string) => request<Board[]>(auth, boardsPath);
export const readBoard = (auth: string, id: string) => request<BoardDetails>(auth, boardPath(id));
