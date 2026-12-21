import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { errorMessage } from "../../../utils/format";

export function useLogin() {
  const { user, login, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn(username: string, password: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await login(username, password);
    } catch (err) {
      const message = errorMessage(err);
      setError(message === "Pogresno korisnicko ime ili lozinka"
        ? "Pogrešno korisničko ime ili lozinka." : message);
    } finally {
      setBusy(false);
    }
  }

  return { user, loading, busy, error, signIn };
}
