import { useState } from "react";
import { errorMessage } from "../utils/format";
export function useMutation() {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  async function run(fn: () => Promise<unknown>, onSuccess?: () => void) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await fn();
      onSuccess?.();
      setNotice("Promjene su sačuvane.");
      window.dispatchEvent(new Event("atlantic:refresh"));
      return true;
    } catch (e) {
      setError(errorMessage(e));
      return false;
    } finally {
      setBusy(false);
    }
  }
  return {
    busy,
    error,
    notice,
    run,
    clear: () => {
      setError("");
      setNotice("");
    },
  };
}
