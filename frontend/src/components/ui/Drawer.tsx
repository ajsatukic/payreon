import { useEffect, type ReactNode } from "react";
import { motion } from "motion/react";
import { X, Check } from "lucide-react";
import { Feedback } from "./Feedback";
export function Drawer({
  title,
  children,
  onClose,
  onSave,
  busy,
  error,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  onSave: () => void; 
  busy: boolean;
  error: string;
}) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, busy]);
  return (
    <div className="overlay" onClick={() => !busy && onClose()}>
      <motion.form
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onSave();
        }}
      >
        <div className="toolbar">
          <h2>{title}</h2>
          <button
            type="button"
            className="icon"
            aria-label="Zatvori"
            disabled={busy}
            onClick={onClose}
          >
            <X />
          </button>
        </div>
        <Feedback error={error} />
        {children}
        <button className="primary" disabled={busy}>
          Sačuvaj <Check size={16} />
        </button>
      </motion.form>
    </div>
  );
}
