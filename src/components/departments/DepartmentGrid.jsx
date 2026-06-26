import { useState } from "react";

const initialDepartments = [
  { id: "DEPT-001", name: "Cardiology", description: "Diagnosis and treatment of heart and cardiovascular conditions" },
  { id: "DEPT-002", name: "Pediatrics", description: "Medical care for infants, children, and adolescents" },
  { id: "DEPT-003", name: "Emergency", description: "Immediate care for acute illnesses and urgent medical situations" },
  { id: "DEPT-004", name: "Oncology", description: "Prevention, diagnosis, and treatment of cancer" },
  { id: "DEPT-005", name: "Neurology", description: "Disorders of the nervous system, brain, and spinal cord" },
];

export default function DepartmentGrid() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  const handleAdd = () => {
    if (!form.name.trim()) return;
    const nextId = `DEPT-${String(departments.length + 1).padStart(3, "0")}`;
    setDepartments([...departments, { id: nextId, name: form.name, description: form.description }]);
    setForm({ name: "", description: "" });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide w-40">
                Department ID
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide w-52">
                Department name
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                <td className="px-5 py-3">
                  <span className="font-mono text-xs border border-gray-200 rounded-md px-2.5 py-1 text-slate-500 bg-gray-50">
                    {dept.id}
                  </span>
                </td>
                <td className="px-5 py-3 font-medium text-gray-900">{dept.name}</td>
                <td className="px-5 py-3 text-blue-500 text-[13px]">{dept.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-3 text-gray-400 hover:bg-gray-50 cursor-pointer border-t border-gray-100 text-sm"
        >
          + Add new department
        </div>
      </div>
    </div>
  );
}