const stats = [
  {
    title: "Total Outstanding",
    value: "$142,580.00",
    footer: "▼ -4.2% from last month",
    footerColor: "text-red-500",
  },
  {
    title: "Revenue this Month",
    value: "$89,240.50",
    footer: "▲ +12.8% vs target",
    footerColor: "text-green-500",
    valueColor: "text-blue-600",
  },
  {
    title: "Pending Claims",
    value: "64",
    footer: "8 critical actions required",
    footerColor: "text-orange-500",
  },
];

export default function BillingStats() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <p className="text-xs text-slate-500">{item.title}</p>

          <h2
            className={`mt-2 text-3xl font-bold ${
              item.valueColor || "text-slate-900"
            }`}
          >
            {item.value}
          </h2>

          <p className={`mt-2 text-xs ${item.footerColor}`}>
            {item.footer}
          </p>
        </div>
      ))}
    </div>
  );
}