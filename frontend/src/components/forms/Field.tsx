import { CustomSelect } from "../ui/CustomSelect";
export type Option = { value: string | number; label: string };
export function Field({
  label,
  value,
  onChange,
  type = "text",
  options,
  optional = false,
  disabled = false,
  min,
  max,
  pattern,
  customSelect = false,
}: {
  label: string;
  value: string | number | boolean;
  onChange: (v: string) => void;
  type?: string;
  options?: Option[];
  optional?: boolean;
  disabled?: boolean;
  min?: string | number;
  max?: string | number;
  pattern?: string;
  customSelect?: boolean;
}) {
  if (options && customSelect) {
    return (
      <div className="custom-field">
        <span>{label}</span>
        <CustomSelect
          label={label}
          value={String(value)}
          onChange={onChange}
          disabled={disabled}
          options={optional
            ? [{ value: "", label: "Odaberite" }, ...options]
            : options}
        />
      </div>
    );
  }
  return (
    <label>
      {label}
      {options ? (
        <select
          required={!optional}
          disabled={disabled}
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Odaberite</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          required={!optional}
          disabled={disabled}
          type={type}
          step={type === "number" ? "0.01" : undefined}
          min={min}
          max={max}
          pattern={pattern}
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="toggle">
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}
