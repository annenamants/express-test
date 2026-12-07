import { Id, IIdentified } from "../common";

export interface Column extends IIdentified {
  name: string;
  board_id: Id;
}
