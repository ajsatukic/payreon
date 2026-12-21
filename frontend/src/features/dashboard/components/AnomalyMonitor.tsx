import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export function AnomalyMonitor({ count }: { count: number }) {
  return (
    <section className="monitor panel">
      <small>SQL MONITOR</small>
      <h1>{count}</h1>
      <p>Otvorene anomalije</p>
      <Link className="button monitorlink" to="/anomalije">
        Pregled nepravilnosti <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
