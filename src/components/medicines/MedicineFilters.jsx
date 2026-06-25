export default function MedicineFilters({ onAdd }) {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-semibold">
        Medicine Inventory
      </h2>

      <button
        onClick={onAdd}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add Medicine
      </button>
    </div>
  );
}