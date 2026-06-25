"use client";

import { UserPlus, FilePlus2, CalendarPlus } from "lucide-react";
import { cn } from "@/lib/utils";

const actions = [
  { label: "Add Patient", icon: UserPlus, variant: "solid" },
  { label: "Add Doctor", icon: FilePlus2, variant: "outline" },
  { label: "Add Staff", icon: FilePlus2, variant: "outline"},
  { label: "Create Appointment", icon: CalendarPlus, variant: "outline" },
];

export default function ActionButtons({ onAction }) {

   const handleClick = (label) => {
    switch (label) {
      case "Add Patient":
        router.push("/patients/add");
        break;

      case "Add Doctor":
        router.push("/doctors/add");
        break;

      case "Add Staff":
        router.push("/staff/add");
        break;

      case "Create Appointment":
        router.push("/appointments/add");
        break;
    }
  };
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={() => onAction?.(action.label)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
            action.variant === "solid"
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "border border-blue-100 bg-blue-50 text-blue-700 hover:bg-blue-100"
          )}
        >
          <action.icon size={16} />
          {action.label}
        </button>
      ))}
    </div>
  );
}
