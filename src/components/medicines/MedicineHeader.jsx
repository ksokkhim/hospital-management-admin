import { Bell, Search, Menu } from "lucide-react";

export default function MedicineHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Menu size={20} />
        <h1 className="text-3xl font-bold text-blue-700">
          Medicine Management
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search medicines, batches..."
            className="w-72 rounded-full border bg-white py-2 pl-10 pr-4 text-sm"
          />
        </div>

        <Bell size={18} />
      </div>
    </div>
  );
}