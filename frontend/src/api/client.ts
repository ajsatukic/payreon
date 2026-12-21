const KEY = "atlantic_token";
export const getToken = () => sessionStorage.getItem(KEY);
export function setToken(token: string | null) {
  if (token) sessionStorage.setItem(KEY, token);
  else sessionStorage.removeItem(KEY);
}
export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const token = getToken();
  let response: Response;
  try {
    response = await fetch("/api" + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new Error("Backend nije dostupan. Provjerite port 8000.");
  }
  const data: unknown = await response.json().catch(() => null);
  if (response.status === 401 && path !== "/auth/login") {
    setToken(null);
    window.dispatchEvent(new Event("atlantic:expired"));
  }
  if (!response.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data ? data.detail : null;
    const message =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail
              .map((item) => String(item.msg ?? "Neispravan podatak"))
              .join("; ")
          : response.status >= 500
            ? "Backend ili baza nisu dostupni."
            : "Greška " + response.status;
    throw new Error(message);
  }
  return data as T;
}
