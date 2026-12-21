import { useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useResource } from "../../../hooks/useResource";
import { workersService } from "../services/workers.service";
import { paymentsService } from "../../payments/services/payments.service";
import { certificatesService } from "../../certificates/services/certificates.service";
import { Feedback } from "../../../components/ui/Feedback";
import { WorkerProfile } from "../components/WorkerProfile";
import { ArrowLeft } from "lucide-react";
export function WorkerDetailsPage() {
  const { id } = useParams(),
    { user } = useAuth();
  const workerId =
    user?.uloga === "ADMIN" ? Number(id) : (user?.radnik_id ?? 0);
  const workerQuery = useResource(
    useCallback(async () => {
      if (!workerId) throw Error("Radnik nije pronađen.");
      const [worker, payments, certificates, total] = await Promise.all([
        workersService.get(workerId),
        paymentsService.list(workerId),
        certificatesService.list(workerId),
        workersService.total(workerId, "1000-01-01", "9999-12-31"),
      ]);
      return { worker, payments, certificates, total: total.ukupno };
    }, [workerId]),
  );
  return (
    <>
      {user?.uloga === "ADMIN" && (
        <Link className="worker-back-link" to="/radnici"><ArrowLeft size={16} /> Svi radnici</Link>
      )}
      <Feedback error={workerQuery.error} loading={workerQuery.loading} />
      {workerQuery.data && workerQuery.data.worker.id === workerId && (
        <WorkerProfile key={workerId} {...workerQuery.data} />
      )}
    </>
  );
}
