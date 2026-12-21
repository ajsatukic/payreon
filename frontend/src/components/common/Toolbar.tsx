import type { ReactNode } from "react";
export function Toolbar({
  search,
  onSearch,
  children,
}: {
  search: string;
  onSearch: (s: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="toolbar">
      <input
        aria-label="Pretraga"
        placeholder="Pretraži…"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {children}
    </div>
  );
}
