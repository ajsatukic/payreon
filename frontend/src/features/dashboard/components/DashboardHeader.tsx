import { Plus } from "lucide-react";

export function DashboardHeader({
  onPayment,
}: {
  onPayment: () => void;
}) {
  const date = new Date();

  const months = [
    "Januar",
    "Februar",
    "Mart",
    "April",
    "Maj",
    "Juni",
    "Juli",
    "August",
    "Septembar",
    "Oktobar",
    "Novembar",
    "Decembar",
  ];

  const currentMonth = months[date.getMonth()];
  const currentYear = date.getFullYear();

  return (
    <div className="intro">
      <p>
        Finansije i radna snaga · {currentMonth} {currentYear}.
      </p>

      <button className="primary" onClick={onPayment}>
        <Plus size={17} /> Nova isplata
      </button>
    </div>
  );
}