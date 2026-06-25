export default function BillingHeader() {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-slate-800">
        Billing & Invoices
      </h1>

      <input
        type="text"
        placeholder="Search invoices..."
        className="w-72 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}