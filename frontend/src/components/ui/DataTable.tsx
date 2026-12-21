import { useState, useMemo, type ReactNode } from "react";
export type Column<T> = {
  key: string;
  label: string;
  cell: (row: T) => ReactNode;
  sort?: (row: T) => string | number;
};
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  actions,
  search = "",
  pageSize = 10, 
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string | number;
  actions?: (row: T) => ReactNode;
  search?: string;
  pageSize?: number;
}) {
  const [page, setPage] = useState(0),
    [sort, setSort] = useState<{ key: string; asc: boolean } | null>(null);
  const filtered = useMemo(() => {
    const list = rows.filter((r) =>
      Object.values(r as object)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
    const col = columns.find((c) => c.key === sort?.key);
    if (col?.sort && sort) {
      const fn = col.sort;
      list.sort((a, b) => {
        const x = fn(a),
          y = fn(b);
        return (
          (typeof x === "number" && typeof y === "number"
            ? x - y
            : String(x).localeCompare(String(y), "bs")) * (sort.asc ? 1 : -1)
        );
      });
    }
    return list;
  }, [rows, search, sort, columns]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize)),
    current = Math.min(page, pages - 1);
  return (
    <>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>
                  {c.sort ? (
                    <button
                      className="sort"
                      onClick={() => {
                        setSort({
                          key: c.key,
                          asc: sort?.key === c.key ? !sort.asc : true,
                        });
                        setPage(0);
                      }}
                    >
                      {c.label}
                      {sort?.key === c.key ? (sort.asc ? " ↑" : " ↓") : ""}
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              ))}
              {actions && <th>Akcije</th>}
            </tr>
          </thead>
          <tbody>
            {filtered
              .slice(current * pageSize, (current + 1) * pageSize)
              .map((r) => (
                <tr key={rowKey(r)}>
                  {columns.map((c) => (
                    <td key={c.key}>{c.cell(r)}</td>
                  ))}
                  {actions && <td className="actions">{actions(r)}</td>}
                </tr>
              ))}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="empty">Nema zapisa za prikaz.</div>
        )}
      </div>
      {pages > 1 && (
        <div className="pagination">
          <span>
            {filtered.length} zapisa · {current + 1}/{pages}
          </span>
          <button disabled={current === 0} onClick={() => setPage(current - 1)}>
            Prethodna
          </button>
          <button
            disabled={current === pages - 1}
            onClick={() => setPage(current + 1)}
          >
            Sljedeća
          </button>
        </div>
      )}
    </>
  );
}
