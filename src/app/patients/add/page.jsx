"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPatientPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: "",
    gender: "",
    phone: "",
    email: "",
    username: "",
    password: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async () => {
    if (!formData.full_name || !formData.gender || !formData.phone || !formData.username || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    const payload = { role_id: 4, ...formData };

    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // "Authorization": `Bearer ${token}`, // add if needed
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to register patient");
      }

      alert("Patient registered successfully!");
      router.push("/patients");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <main className="flex-1 p-8">
        <button
          onClick={() => router.push("/patients")}
          className="mb-6 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <h1 className="text-3xl font-bold">New Patient Registration</h1>
        <p className="mt-2 text-slate-500">Register a new patient into the hospital system.</p>

        <div className="mt-8 rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-semibold">Patient Information</h2>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}

          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Personal Details</p>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Full Name *" className="rounded-lg border p-3" />
            <select name="gender" value={formData.gender} onChange={handleChange} className="rounded-lg border p-3 text-slate-600">
              <option value="">Select Gender *</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" className="rounded-lg border p-3" />
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="rounded-lg border p-3" />
            <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" rows={3} className="col-span-2 rounded-lg border p-3" />
          </div>

          <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">Account Credentials</p>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="username" value={formData.username} onChange={handleChange} placeholder="Username *" autoComplete="off" className="rounded-lg border p-3" />
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password *" autoComplete="new-password" className="rounded-lg border p-3" />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => router.push("/patients")} className="rounded-lg border px-4 py-2 text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button onClick={handleSubmit} disabled={loading} className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
              {loading ? "Saving..." : "Add Patient"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}