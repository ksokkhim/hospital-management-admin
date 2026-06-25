"use client";

import { useState } from "react";

import MedicineHeader from "@/components/medicines/MedicineHeader";
import MedicineFilters from "@/components/medicines/MedicineFilters";
import AddMedicineForm from "@/components/medicines/AddMedicineForm";
import MedicineTable from "@/components/medicines/MedicineTable";

export default function MedicinesPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100">

      <main className="flex-1 p-6">
        <MedicineHeader />

        <div className="mt-6">
          <MedicineFilters onAdd={() => setShowForm(true)} />
        </div>

        <div className="mt-6">
          {showForm ? (
            <AddMedicineForm
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <MedicineTable />
          )}
        </div>
      </main>
    </div>
  );
}