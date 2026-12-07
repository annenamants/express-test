import { useEffect, useState } from "react";
import { boardPath, boardsPath, cardPath, cardsPath, columnPath, columnsPath, readBoard, type Board, type BoardDetails } from "../../entities/board/api";
import { Editor, type Edit } from "../../features/board-editor/Editor";
import { request } from "../../shared/api/request";

type Props = { auth: string; boards: Board[]; logout: () => void };

export function Workspace({ auth, boards, logout }: Props) {
  const [items, setItems] = useState(boards);
  const [id, select] = useState(boards[0]?.id ?? "");
  const [data, setData] = useState<BoardDetails | null>(null);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [error, setError] = useState("");
  const [revision, refresh] = useState(0);
  const selected = items.find(item => item.id === id);
  const board = data?.id === id ? data : null;

  useEffect(() => {
    let active = true;
    setError("");
    setData(null);
    if (id) readBoard(auth, id).then(result => {
      if (active) setData(result);
    }).catch(reason => {
      if (active) setError(reason instanceof Error ? reason.message : "Не удалось открыть доску.");
    });
    return () => { active = false; };
  }, [auth, id, revision]);

  function createBoard() {
    setEdit({ title: "Новая доска", label: "Название", save: async name => {
      const item = await request<Board>(auth, boardsPath, "POST", { name });
      setItems(previous => [...previous, item]);
      select(item.id);
    } });
  }

  function renameBoard() {
    setEdit({ title: "Переименовать доску", label: "Название", value: selected?.name, save: async name => {
      const result = await request<Board>(auth, boardPath(id), "PUT", { name });
      setItems(previous => previous.map(item => item.id === id ? result : item));
    } });
  }

  function remove(title: string, warning: string, path: string, after?: () => void) {
    setEdit({ title, warning, save: async () => {
      await request(auth, path, "DELETE");
      if (after) after();
      else refresh(value => value + 1);
    } });
  }

  function editColumn(column?: Board) {
    setEdit({ title: column ? "Переименовать колонку" : "Новая колонка", label: "Название", value: column?.name, save: async name => {
      await request(auth, column ? columnPath(id, column.id) : columnsPath(id), column ? "PUT" : "POST", { name });
      refresh(value => value + 1);
    } });
  }

  return <div className="layout">
    <aside><div className="brand"><i aria-hidden="true">▥</i> Бюро</div>
      <div className="navTitle"><h2>Мои доски</h2><button aria-label="Создать доску" onClick={createBoard}>＋</button></div>
      <nav aria-label="Доски">{items.map(item => <button key={item.id} aria-current={item.id === id ? "page" : undefined} onClick={() => select(item.id)}>{item.name}</button>)}</nav>
      <button className="logout" onClick={logout}>Выйти</button>
    </aside>
    <main className="workspace">
      <header><h1>{selected?.name ?? "Мои доски"}</h1>
        {selected && <div className="actions"><button onClick={renameBoard}>Переименовать</button>
          <button onClick={() => remove("Удалить доску?", "Доска «" + selected.name + "», её колонки и карточки будут удалены.", boardPath(id), () => {
            const remaining = items.filter(item => item.id !== id);
            setItems(remaining);
            select(remaining[0]?.id ?? "");
          })}>Удалить доску</button></div>}
      </header>
      {!selected ? <section className="empty"><h2>Создайте первую доску</h2><button className="primary" onClick={createBoard}>Создать доску</button></section>
        : error ? <section><p role="alert">{error}</p><button onClick={() => refresh(value => value + 1)}>Повторить</button></section>
        : !board ? <p role="status">Загрузка доски…</p>
        : <><div className="toolbar"><h2>Колонки <small>{board.columns.length}</small></h2><button className="primary" onClick={() => editColumn()}>＋ Колонка</button></div>
          <div className="lanes">{board.columns.map(column => <section className="lane" key={column.id}>
            <div className="laneHead"><h3>{column.name} <small>{column.cards.length}</small></h3>
              <details><summary aria-label={"Действия с колонкой " + column.name}>⋯</summary>
                <div className="menu"><button onClick={() => editColumn(column)}>Переименовать</button>
                  <button onClick={() => remove("Удалить колонку?", "Колонка «" + column.name + "» будет удалена вместе с карточками.", columnPath(id, column.id))}>Удалить</button></div>
              </details></div>
            {column.cards.map(card => <article key={card.id}><button className="card" onClick={() => setEdit({
              title: "Изменить карточку", label: "Текст", value: card.text, columns: board.columns, column: column.id,
              save: async (text, target) => {
                await request(auth, cardPath(id, column.id, card.id), "PUT", { text, column_id: target });
                refresh(value => value + 1);
              },
            })}>{card.text}</button><button className="deleteCard" aria-label={"Удалить карточку «" + card.text + "»"} onClick={() => remove("Удалить карточку?", card.text, cardPath(id, column.id, card.id))}>×</button></article>)}
            <button className="addCard" onClick={() => setEdit({ title: "Новая карточка", label: "Текст", save: async text => {
              await request(auth, cardsPath(id, column.id), "POST", { text });
              refresh(value => value + 1);
            } })}>＋ Карточка</button>
          </section>)}</div></>}
    </main>{edit && <Editor edit={edit} close={() => setEdit(null)} />}
  </div>;
}
