import { useState } from "react";
import { createRoot } from "react-dom/client";
import { listBoards, type Board } from "../entities/board/api";
import { Workspace } from "../pages/workspace/Workspace";
import { credentials } from "../shared/api/request";
import "./style.css";

function App() {
  const [session, setSession] = useState<{ auth: string; boards: Board[] } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (session) return <Workspace {...session} logout={() => setSession(null)} />;
  return <main className="login"><form onSubmit={async event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const auth = credentials(String(data.get("login")), String(data.get("password")));
    setBusy(true);
    setError("");
    try { setSession({ auth, boards: await listBoards(auth) }); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Не удалось подключиться."); }
    finally { setBusy(false); }
  }}>
    <div className="brand"><i aria-hidden="true">▥</i> Бюро</div>
    <h1>Вход в рабочее пространство</h1>
    <label>Логин<input name="login" autoComplete="username" required /></label>
    <label>Пароль<input name="password" type="password" autoComplete="current-password" required /></label>
    {error && <p role="alert">{error}</p>}
    <button className="primary" disabled={busy}>{busy ? "Подключение…" : "Войти"}</button>
  </form></main>;
}

createRoot(document.getElementById("root")!).render(<App />);
