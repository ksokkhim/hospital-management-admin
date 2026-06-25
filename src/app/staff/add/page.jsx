

export default function AddStaffPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">
          New Staff Registration
        </h1>

        <p className="mt-2 text-slate-500">
          Register a new staff member.
        </p>

        <div className="mt-8 rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Staff Information
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              placeholder="Staff Name"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Employee ID"
              className="rounded-lg border p-3"
            />

            <select className="rounded-lg border p-3">
              <option>Select Role</option>
              <option>Nurse</option>
              <option>Receptionist</option>
              <option>Lab Technician</option>
            </select>

            <select className="rounded-lg border p-3">
              <option>Select Department</option>
              <option>Cardiology</option>
              <option>Pediatrics</option>
              <option>Emergency</option>
            </select>

            <input
              type="date"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Phone Number"
              className="rounded-lg border p-3"
            />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button className="rounded-lg border px-4 py-2">
              Cancel
            </button>

            <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Add Staff
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}