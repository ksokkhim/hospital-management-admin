"use client";

import { Sidebar } from "lucide-react";
import RecentActivityTable from "../../components/RecentActivityTable";




export default function StaffPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeItem="Staff" />

      <main className="flex-1 p-6">

  <div className="flex justify-between items-center mb-6">
    <h1 className="text-2xl font-bold">
      Staff Management
    </h1>

    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
      + Add Staff
    </button>
  </div>

  {/* Staff Directory */}
  <div className="bg-white rounded-xl shadow p-5 mb-6">
    <h2 className="text-lg font-semibold mb-4">
      Staff Directory
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* {staffs.map((staff) => (
        <StaffCard
          key={staff.id}
          staff={staff}
        />
      ))} */}
    </div>
  </div>

  <RecentActivityTable/>

</main>
    </div>
  );
}