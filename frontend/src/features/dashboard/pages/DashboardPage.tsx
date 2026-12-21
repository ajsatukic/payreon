import { useState } from "react";
import { useDashboard } from "../hooks/useDashboard";
import { useMutation } from "../../../hooks/useMutation";
import { Feedback } from "../../../components/ui/Feedback";
import { PaymentForm } from "../../payments/components/PaymentForm";
import { paymentsService } from "../../payments/services/payments.service";
import { DashboardHeader } from "../components/DashboardHeader";
import { PayrollOverview } from "../components/PayrollOverview";
import { WorkforceChart } from "../components/WorkforceChart";
import { MonthlyPaymentsChart } from "../components/MonthlyPaymentsChart";
import { DepartmentTreemap } from "../components/DepartmentTreemap";
import { PaymentHeatmap } from "../components/PaymentHeatmap";
import { AnomalyMonitor } from "../components/AnomalyMonitor";
import { RecentTransactions } from "../components/RecentTransactions";
export function DashboardPage() {
  const dashboardQuery = useDashboard(),
    mutation = useMutation();
  const [open, setOpen] = useState(false);
  const d = dashboardQuery.data;
  return (
    <>
      <Feedback
        loading={dashboardQuery.loading}
        error={dashboardQuery.error || mutation.error}
        notice={mutation.notice}
      />
      {d && (
        <>
          <DashboardHeader
            onPayment={() => {
              mutation.clear();
              setOpen(true);
            }}
          />
          <div className="bento">
            <PayrollOverview stats={d.stats} payments={d.payments} />
            <WorkforceChart workers={d.workers} />
            <MonthlyPaymentsChart payments={d.payments} />
            <DepartmentTreemap
              payments={d.payments}
              workers={d.workers}
              departments={d.departments}
            />
            <PaymentHeatmap payments={d.payments} />
            <AnomalyMonitor count={d.stats.otvorene_anomalije} />
          </div>
          <RecentTransactions payments={d.payments} />
          {open && (
            <PaymentForm
              workers={d.workers}
              onClose={() => setOpen(false)}
              busy={mutation.busy}
              error={mutation.error}
              onSave={(v) =>
                void mutation.run(
                  () => paymentsService.create(v),
                  () => setOpen(false),
                )
              }
            />
          )}
        </>
      )}
    </>
  );
}
