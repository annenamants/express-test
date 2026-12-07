import { useEffect, useRef, useState } from "react";
import type { Board } from "../../entities/board/api";

export type Edit = {
  title: string;
  label?: string;
  value?: string;
  warning?: string;
  columns?: Board[];
  column?: string;
  save: (value: string, column: string) => Promise<void>;
};

export function Editor({ edit, close }: { edit: Edit; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState(edit.value ?? "");
  const [column, setColumn] = useState(edit.column ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { dialog.current?.showModal(); }, []);

  return <dialog ref={dialog} aria-labelledby="edit-title" onCancel={event => {
    event.preventDefault();
    if (!busy) close();
  }}>
    <form onSubmit={async event => {
      event.preventDefault();
      if (busy) return;
      setBusy(true);
      setError("");
      try {
        await edit.save(value.trim(), column);
        close();
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : "Не удалось сохранить изменения.");
        setBusy(false);
      }
    }}>
      <h2 id="edit-title">{edit.title}</h2>
      {edit.warning && <p>{edit.warning}</p>}
      {edit.label && <label>{edit.label}<textarea autoFocus required value={value} onChange={event => setValue(event.target.value)} /></label>}
      {edit.columns && <label>Колонка<select value={column} onChange={event => setColumn(event.target.value)}>
        {edit.columns.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>}
      {error && <p role="alert">{error}</p>}
      <footer><button type="button" disabled={busy} onClick={close}>Отмена</button>
        <button className={edit.warning ? "danger" : "primary"} disabled={busy || (!!edit.label && !value.trim())}>
          {busy ? "Сохранение…" : edit.warning ? "Удалить" : "Сохранить"}
        </button></footer>
    </form>
  </dialog>;
}
