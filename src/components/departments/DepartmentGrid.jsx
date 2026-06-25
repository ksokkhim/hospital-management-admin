export default function DepartmentGrid({ onCreateNew }) {
  const departments = [
    "Cardiology",
    "Pediatrics",
    "Emergency",
    "Oncology",
    "Neurology",
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {departments.map((dept) => (
        <div
          key={dept}
          className="rounded-xl border bg-white p-6"
        >
          <h3 className="text-xl font-bold">
            {dept}
          </h3>
        </div>
      ))}

      <div
        onClick={onCreateNew}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-10"
      >
        <span className="text-5xl">+</span>

        <h3 className="mt-3 text-xl font-semibold">
          Create New
        </h3>

        <p className="text-slate-500">
          Add a new medical department
        </p>
      </div>
    </div>
  );
}