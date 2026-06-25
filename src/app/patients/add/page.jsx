
export default function AddPatientPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">New Patient Registration</h1>
        <p className="mt-2 text-slate-500">
          Register a new patient into the hospital system.
        </p>

        <div className="mt-8 rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Patient Information
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              placeholder="Full Name"
              className="rounded-lg border p-3"
            />

            <input
              placeholder="Patient ID"
              className="rounded-lg border p-3"
            />

            <input
              type="date"
              className="rounded-lg border p-3"
            />

            <select className="rounded-lg border p-3">
              <option>Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>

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
              Add Patient
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}