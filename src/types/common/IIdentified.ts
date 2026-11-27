/**
 * Тип ID в БД
 */
export type Id = number;

/**
 * Сущность с ID
 */
export interface IIdentified {
  /**
   * Идентификатор в БД
   */
  id: Id;
}
