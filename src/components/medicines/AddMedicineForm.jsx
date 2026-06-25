"use client";

import { useState } from "react";

export default function AddMedicineForm({ onCancel }) {
  const [medicine, setMedicine] = useState({
    name: "",
    type: "",
    price: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Medicine Saved:", medicine);

    alert("Medicine Added Successfully!");

    setMedicine({
      name: "",
      type: "",
      price: "",
    });

    onCancel();
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold">
        Add New Medicine
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Medicine Name
            </label>

            <input
              type="text"
              value={medicine.name}
              onChange={(e) =>
                setMedicine({
                  ...medicine,
                  name: e.target.value,
                })
              }
              className="w-full rounded-lg border p-3"
              placeholder="Paracetamol"
              required
            />
          </div>

          {/* Type */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Medicine Type
            </label>

            <select
              value={medicine.type}
              onChange={(e) =>
                setMedicine({
                  ...medicine,
                  type: e.target.value,
                })
              }
              className="w-full rounded-lg border p-3"
              required
            >
              <option value="">Select Type</option>
              <option>Tablet</option>
              <option>Capsule</option>
              <option>Syrup</option>
              <option>Injection</option>
              <option>Cream</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Price ($)
            </label>

            <input
              type="number"
              step="0.01"
              value={medicine.price}
              onChange={(e) =>
                setMedicine({
                  ...medicine,
                  price: e.target.value,
                })
              }
              className="w-full rounded-lg border p-3"
              placeholder="10.00"
              required
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Save Medicine
          </button>
        </div>
      </form>
    </div>
  );
}