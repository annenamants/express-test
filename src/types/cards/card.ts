import { Id, IIdentified } from "../common";

export interface Card extends IIdentified {
  text: string;
  column_id: Id;
}
  