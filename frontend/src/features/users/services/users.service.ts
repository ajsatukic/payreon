import { api } from "../../../api/client";
import type { User, AccountInput } from "../../../types/models";
export const usersService = {
  list: () => api<User[]>("/korisnici"),
  create: (input: AccountInput) => api<unknown>("/korisnici", "POST", input),
};
