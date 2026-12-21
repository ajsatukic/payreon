import { Search, RefreshCw, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Header({
  title,
  onSearch,
}: {
  title: string;
  onSearch: () => void;
}) {
  const { user } = useAuth();

  const days = [
  "Nedjelja",
  "Ponedjeljak",
  "Utorak",
  "Srijeda",
  "Četvrtak",
  "Petak",
  "Subota",
];

const months = [
  "januar",
  "februar",
  "mart",
  "april",
  "maj",
  "juni",
  "juli",
  "august",
  "septembar",
  "oktobar",
  "novembar",
  "decembar",
];

const today = new Date();

const currentDate =
  `${days[today.getDay()]}, ${today.getDate()}. ` +
  `${months[today.getMonth()]} ${today.getFullYear()}.`;

  const initials = user?.korisnicko_ime
    .slice(0, 2)
    .toUpperCase();

  const role =
    user?.uloga === "ADMIN" ? "Administrator" : "Radnik";

  const pageTitle =
    title === "Pregled" ? "Pregled poslovanja" : title;

  return (
    <header className="workspace-header">
      <div className="header-title">
        <h1>{pageTitle}</h1>

        <div className="header-date">
          <CalendarDays size={16} />
          <span>{currentDate}</span>
        </div>
      </div>

      <div className="headeractions">
        <button
          className="icon"
          onClick={onSearch}
          title="Pretraga Ctrl+K"
          aria-label="Pretraga"
        >
          <Search />
        </button>

        <button
          className="icon"
          onClick={() =>
            window.dispatchEvent(
              new Event("atlantic:refresh")
            )
          }
          title="Osvježi"
          aria-label="Osvježi podatke"
        >
          <RefreshCw size={20} />
        </button>

        <div className="header-divider" />

        <div className="header-profile">
          <div className="profile-avatar">
            {initials}
          </div>

          <div className="profile-info">
            <strong>{user?.korisnicko_ime}</strong>
            <small>{role}</small>
          </div>
        </div>
      </div>
    </header>
  );
}