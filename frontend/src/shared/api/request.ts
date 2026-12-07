const base = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export function credentials(login: string, password: string) {
  const bytes = new TextEncoder().encode(login + ":" + password);
  return "Basic " + btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(""));
}

export async function request<T>(auth: string, path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(base + path, {
    method,
    headers: {
      Authorization: auth,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) {
    if (response.status === 401) throw new Error("Проверьте логин и пароль.");
    if (response.status === 404) throw new Error("Объект больше недоступен. Обновите доску.");
    throw new Error("Ошибка запроса (" + response.status + ").");
  }
  return response.status === 204 ? undefined : response.json();
}
