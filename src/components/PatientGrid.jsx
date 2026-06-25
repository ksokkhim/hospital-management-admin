"use client";

import PatientCard from "./PatientCard";

const patients = [
  {
    id: 1,
    initials: "JW",
    name: "James Wilson",
    patientId: "#PT-88210",
    type: "In-Patient",
    age: 42,
    gender: "Male",
    status: "Admitted",
    lastVisit: "Oct 24, 2023",
    lastDepartment: "General Surgery",
  },
  {
    id: 2,
    initials: "SC",
    name: "Sarah Chen",
    patientId: "#PT-88342",
    type: "Out-Patient",
    age: 29,
    gender: "Female",
    status: "Discharged",
    lastVisit: "Oct 22, 2023",
    lastDepartment: "Dermatology",
  },
  {
    id: 3,
    initials: "RB",
    name: "Robert Brown",
    patientId: "#PT-88102",
    type: "In-Patient",
    age: 65,
    gender: "Male",
    status: "Admitted",
    lastVisit: "Oct 25, 2023",
    lastDepartment: "Cardiology",
  },
  {
    id: 4,
    initials: "EM",
    name: "Elena Martinez",
    patientId: "#PT-88401",
    type: "Out-Patient",
    age: 34,
    gender: "Female",
    status: "Discharged",
    lastVisit: null,
    lastDepartment: null,
    showMenu: false,
  },
  {
    id: 5,
    initials: "DK",
    name: "David Kim",
    patientId: "#PT-88512",
    type: "In-Patient",
    age: 51,
    gender: "Male",
    status: "Admitted",
    lastVisit: null,
    lastDepartment: null,
    showMenu: false,
  },
];

export default function PatientGrid({ filter = "All" }) {
  const filtered =
    filter === "All" ? patients : patients.filter((p) => p.type === filter);

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">
          No patients match this filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {filtered.map((patient) => (
        <PatientCard key={patient.id} patient={patient} />
      ))}
    </div>
  );
}
