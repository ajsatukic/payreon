import { NavLink } from "react-router-dom";
import { Menu, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { adminNav, workerNav } from "../constants/navigation";

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const { user, logout } = useAuth();

  const nav = user?.uloga === "ADMIN" ? adminNav : workerNav;

  return (
    <aside className="sidebar">
      <button
        className="sidebar-toggle"
        onClick={onToggle}
        aria-label={collapsed ? "Otvori meni" : "Zatvori meni"}
        aria-expanded={!collapsed}
      >
        {collapsed ? (
          <Menu size={26} />
        ) : (
          <>
            <div className="brand">
              payreon<span>.</span>
            </div>

            <small>Radnici i isplate</small>
          </>
        )}
      </button>

      <nav className="sidebar-nav">
        {nav.map(({ path, title, Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              "navbtn " + (isActive ? "active" : "")
            }
            title={title}
          >
            <Icon size={19} />

            {!collapsed && <span>{title}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        className="navbtn logout"
        onClick={logout}
        title="Odjava"
      >
        <LogOut size={19} />

        {!collapsed && <span>Odjava</span>}
      </button>
    </aside>
  );
}