import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { adminNav, workerNav } from "../../constants/navigation";
export function CommandMenu({ onClose }: { onClose: () => void }) {
  const { user } = useAuth(),
    navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <div className="overlay" onClick={onClose}>
      <div 
        className="command"
        role="dialog"
        aria-modal="true"
        aria-label="Brza navigacija"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Brza navigacija</h2>
        <input
          autoFocus
          placeholder="Pronađi stranicu…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {(user?.uloga === "ADMIN" ? adminNav : workerNav)
          .filter((n) => n.title.toLowerCase().includes(q.toLowerCase()))
          .map(({ path, title, Icon }) => (
            <button
              key={path}
              onClick={() => {
                navigate(path);
                onClose();
              }}
            >
              <Icon size={18} />
              {title}
            </button>
          ))}
      </div>
    </div>
  );
}
