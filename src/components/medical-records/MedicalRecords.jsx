import SearchSection from "./SearchSection";
import RecordsTable from "./RecordsTable";
import SummaryCards from "./SummaryCards";

export default function MedicalRecords() {
  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Medical Records</h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          + New Entry
        </button>
      </div>

      <SearchSection />

      <div className="mt-6">
        <RecordsTable />
      </div>

      <div className="mt-6">
        <SummaryCards />
      </div>
    </div>
  );
}