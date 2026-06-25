"use client";

import DepartmentGrid from "../../components/departments/DepartmentGrid";
import DepartmentHeader from "../../components/departments/DepartmentHeader";
import DepartmentModal from "../../components/departments/DepartmentModal";
// import Sidebar from "@/src/app/components/Sidebar";
import { useState } from "react";
import Sidebar from "../../components/SidebarToggle";

export default function DepartmentsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
     <div className="flex min-h-screen bg-slate-100">
    <Sidebar activeItem="Departments" />

    <main className="flex-1 p-6">
      {/* Header */}
      <DepartmentHeader
        onAdd={() => setShowModal(true)}
      />

    

      {/* Department Cards */}
      <DepartmentGrid
        onCreateNew={() => setShowModal(true)}
      />
    </main>

    {/* Popup sits on top of page */}
    {showModal && (
      <DepartmentModal
        onClose={() => setShowModal(false)}
      />
    )}
  </div>
  );
}