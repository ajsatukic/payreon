import { useState, useEffect, useCallback, useRef } from "react";
import { errorMessage } from "../utils/format";
export function useResource<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const sequence = useRef(0);
  const reload = useCallback(async () => {
    const id = ++sequence.current;
    setLoading(true);
    setError("");
    try {
      const result = await loader();
      if (id === sequence.current) setData(result);
    } catch (e) {
      if (id === sequence.current) {
        setData(null);
        setError(errorMessage(e));
      }
    } finally {
      if (id === sequence.current) setLoading(false);
    }
  }, [loader]);
  useEffect(() => {
    void reload();
    return () => {
      sequence.current++;
    };
  }, [reload]);
  useEffect(() => {
    const listener = () => void reload();
    window.addEventListener("atlantic:refresh", listener);
    return () => window.removeEventListener("atlantic:refresh", listener);
  }, [reload]);
  return { data, loading, error, reload };
}
