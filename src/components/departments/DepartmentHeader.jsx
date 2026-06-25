export default function DepartmentHeader({ onAdd }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-3xl font-bold">
        Department Management
      </h1>

      <button
        onClick={onAdd}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        + Add Department
      </button>
    </div>
  );
}