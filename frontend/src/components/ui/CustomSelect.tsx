import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import "../../styles/custom-select.css";

type Props = {
  label: string;
  value: string | number;
  options: { value: string | number; label: string }[];
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function CustomSelect({
  label, value, options, onChange, disabled = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const selected = options.find((o) => String(o.value) === String(value));

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  useEffect(() => {
    if (open) {
      const option = root.current?.querySelector<HTMLButtonElement>(
        '[aria-selected="true"]'
      ) ?? root.current?.querySelector<HTMLButtonElement>('[role="option"]');
      option?.focus();
    }
  }, [open]);

  return (
    <div className="custom-select" ref={root}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          e.stopPropagation();
          trigger.current?.focus();
          setOpen(false);
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!open) {
            setOpen(true);
            return;
          }
          const buttons = Array.from(
            root.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []
          );
          const index = buttons.findIndex((button) => button === document.activeElement);
          const next = e.key === "ArrowDown" ? index + 1 : index - 1;
          buttons[Math.max(0, Math.min(next, buttons.length - 1))]?.focus();
        }
      }}
    >
      <button type="button" ref={trigger} disabled={disabled}
        className="custom-select-trigger"
        aria-label={label + ": " + (selected?.label ?? "Odaberite")}
        aria-haspopup="listbox" aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(!open)}
      >
        <span>{selected?.label ?? "Odaberite"}</span>
        <ChevronDown size={15} className={open ? "rotated" : ""} />
      </button>
      {open && (
        <div className="custom-select-menu" id={listId} role="listbox" aria-label={label}>
          {options.map((option) => {
            const active = String(option.value) === String(value);
            return (
              <button type="button" key={option.value} role="option"
                aria-selected={active}
                className={active ? "selected" : ""}
                onClick={() => {
                  onChange(String(option.value));
                  trigger.current?.focus();
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {active && <Check size={15} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
