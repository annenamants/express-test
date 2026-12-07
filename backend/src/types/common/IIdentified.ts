/**
 * Тип ID в БД
 */
export type Id = string;

/**
 * Сущность с ID
 */
export interface IIdentified {
  /**
   * Идентификатор в БД
   */
  id: Id;
}
