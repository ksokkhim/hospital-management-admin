"use client";

import DoctorCard from "./DoctorCard";

const doctors = [
  {
    id: 1,
    initials: "SJ",
    name: "Dr. Sarah Jenkins",
    specialty: "Senior Cardiologist",
    department: "Cardiology Dept.",
    doctorId: "MED-4029",
    status: "Available",
    accentColor: "bg-blue-600",
  },
  {
    id: 2,
    initials: "MT",
    name: "Dr. Marcus Thorne",
    specialty: "Pediatric Specialist",
    department: "Pediatrics Dept.",
    doctorId: "MED-3821",
    status: "Available",
    accentColor: "bg-blue-600",
  },
  {
    id: 3,
    initials: "ER",
    name: "Dr. Elena Rodriguez",
    specialty: "Neurology Lead",
    department: "Neurology Dept.",
    doctorId: "MED-9102",
    status: "On-Leave",
    accentColor: "bg-slate-400",
  },
  {
    id: 4,
    initials: "JW",
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    department: "Surgery Dept.",
    doctorId: "MED-1154",
    status: "Available",
    accentColor: "bg-blue-600",
  },
  {
    id: 5,
    initials: "LC",
    name: "Dr. Linda Chen",
    specialty: "Dermatology Dept.",
    department: "Dermatology Dept.",
    doctorId: "MED-5509",
    status: "Available",
    accentColor: "bg-blue-600",
  },
  {
    id: 6,
    initials: "RV",
    name: "Dr. Robert Vance",
    specialty: "Radiology Specialist",
    department: "Radiology Dept.",
    doctorId: "MED-2291",
    status: "On-Leave",
    accentColor: "bg-slate-400",
  },
  {
    id: 7,
    initials: "SM",
    name: "Dr. Sophie Miller",
    specialty: "Geriatric Care",
    department: "General Medicine",
    doctorId: "MED-7742",
    status: "Available",
    accentColor: "bg-blue-600",
  },
  {
    id: 8,
    initials: "KZ",
    name: "Dr. Kevin Zhang",
    specialty: "Orthopedics",
    department: "Orthopedic Dept.",
    doctorId: "MED-3301",
    status: "Available",
    accentColor: "bg-blue-600",
  },
];

export default function DoctorsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          onAssign={(d) => console.log("Assign", d.name)}
          onSchedule={(d) => console.log("Schedule", d.name)}
        />
      ))}
    </div>
  );
}
