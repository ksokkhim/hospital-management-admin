const invoices = [
  {
    id: "#INV-8821",
    patient: "Eleanor Shellstrop",
    amount: "$1,250.00",
    date: "Oct 24, 2023",
    status: "PAID",
  },
  {
    id: "#INV-8822",
    patient: "Chidi Anagonye",
    amount: "$420.50",
    date: "Oct 25, 2023",
    status: "PENDING",
  },
  {
    id: "#INV-8823",
    patient: "Tahani Al-Jamil",
    amount: "$12,800.00",
    date: "Oct 20, 2023",
    status: "OVERDUE",
  },
  {
    id: "#INV-8824",
    patient: "Jason Mendoza",
    amount: "$85.00",
    date: "Oct 26, 2023",
    status: "PAID",
  },
  {
    id: "#INV-8825",
    patient: "Michael K.",
    amount: "$2,100.00",
    date: "Oct 26, 2023",
    status: "PENDING",
  },
];

const statusStyles = {
  PAID: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  OVERDUE: "bg-red-100 text-red-700",
};

export default function BillingTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b px-6 py-4">
        <h3 className="text-sm font-semibold tracking-wide text-slate-700">
          RECENT TRANSACTIONS
        </h3>
      </div>

      <table className="w-full">
        <thead className="bg-slate-50">
          <tr className="text-left text-xs uppercase text-slate-500">
            <th className="px-6 py-3">Invoice ID</th>
            <th className="px-6 py-3">Patient Name</th>
            <th className="px-6 py-3">Amount</th>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id} className="border-t">
              <td className="px-6 py-4 font-medium text-blue-600">
                {invoice.id}
              </td>

              <td className="px-6 py-4">{invoice.patient}</td>

              <td className="px-6 py-4 font-semibold">
                {invoice.amount}
              </td>

              <td className="px-6 py-4">{invoice.date}</td>

              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[invoice.status]
                  }`}
                >
                  {invoice.status}
                </span>
              </td>

              <td className="px-6 py-4 text-right">
                <button className="text-sm text-blue-600 hover:underline">
                  View Invoice
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between border-t px-6 py-4 text-sm">
        <span>Showing 1 to 5 of 240 entries</span>

        <div className="flex gap-2">
          <button className="rounded border px-3 py-1">1</button>
          <button className="rounded border px-3 py-1">2</button>
          <button className="rounded border px-3 py-1">3</button>
        </div>
      </div>
    </div>
  );
}