import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { adminNav, workerNav } from "../constants/navigation";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { CommandMenu } from "../components/common/CommandMenu";
export function WorkspaceLayout() {
  const [collapsed, setCollapsed] = useState(false),
    [palette, setPalette] = useState(false);
  const { user } = useAuth(),
    location = useLocation();
  const title =
    (user?.uloga === "ADMIN" ? adminNav : workerNav).find((n) =>
      location.pathname.startsWith(n.path),
    )?.title ?? "Pregled";
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  return (
    <div className={"shell " + (collapsed ? "compact" : "")}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main>
        <Header title={title} onSearch={() => setPalette(true)} />
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="content"
        >
          <Outlet />
        </motion.div>
      </main>
      {palette && <CommandMenu onClose={() => setPalette(false)} />}
    </div>
  );
}
