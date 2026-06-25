import {
  Package,
  AlertTriangle,
  CalendarClock,
  Wallet,
} from "lucide-react";

const cards = [
  {
    title: "TOTAL INVENTORY",
    value: "1,284",
    subtitle: "+12% from last month",
    icon: Package,
  },
  {
    title: "LOW STOCK ALERTS",
    value: "18",
    subtitle: "Immediate restock required",
    icon: AlertTriangle,
  },
  {
    title: "EXPIRING SOON",
    value: "42",
    subtitle: "Within next 30 days",
    icon: CalendarClock,
  },
  {
    title: "TOTAL VALUE",
    value: "$24.5k",
    subtitle: "Calculated current cost",
    icon: Wallet,
  },
];

export default function MedicineStats() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border bg-white p-5"
        >
          <div className="flex justify-between">
            <p className="text-xs font-semibold text-slate-500">
              {card.title}
            </p>

            <card.icon size={18} />
          </div>

          <h2 className="mt-4 text-4xl font-bold">
            {card.value}
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            {card.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
}