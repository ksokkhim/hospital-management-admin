

export default function AddDoctorPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">New Doctor Registration</h1>

        <p className="mt-2 text-slate-500">
          Register a new doctor into the hospital directory.
        </p>

        <div className="mt-8 rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Doctor Information
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              placeholder="Doctor Name"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Doctor ID"
              className="rounded-lg border p-3"
            />

            <select className="rounded-lg border p-3">
              <option>Select Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
            </select>

            <input
              placeholder="Specialization"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Phone Number"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Email Address"
              className="rounded-lg border p-3"
            />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button className="rounded-lg border px-4 py-2">
              Cancel
            </button>

            <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Add Doctor
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}