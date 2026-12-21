import { Edit, Trash2 } from "lucide-react";
export function RowActions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <>
      <button className="icon" title="Uredi" onClick={onEdit}>
        <Edit size={16} />
      </button>
      <button 
        className="icon"
        title="Obriši"
        onClick={() => {
          if (confirm("Trajno obrisati ovaj zapis?")) onDelete();
        }}
      >
        <Trash2 size={16} />
      </button>
    </>
  );
}
