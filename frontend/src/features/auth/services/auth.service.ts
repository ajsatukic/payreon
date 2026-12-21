import { api } from "../../../api/client";
import type { User } from "../../../types/models";
export const authService = {
  login: (korisnicko_ime: string, lozinka: string) =>
    api<{ access_token: string; user: User }>("/auth/login", "POST", {
      korisnicko_ime,
      lozinka,
    }),
  me: () => api<User>("/auth/me"),
};
