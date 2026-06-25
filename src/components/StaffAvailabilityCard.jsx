"use client";

const onDutyStaff = [
  { id: 1, initials: "AK" },
  { id: 2, initials: "RM" },
  { id: 3, initials: "JL" },
];

export default function StaffAvailabilityCard({
  staff = onDutyStaff,
  extraCount = 3,
  description = "Current on-duty medical staff in Neurology & Cardiology",
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-teal-800 p-5 text-white">
      <h2 className="text-base font-semibold">Staff Availability</h2>
      <p className="mt-1 max-w-[75%] text-xs text-teal-100">{description}</p>

      <div className="mt-4 flex items-center">
        <div className="flex -space-x-2">
          {staff.map((person) => (
            <div
              key={person.id}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-teal-800 bg-teal-600 text-[11px] font-semibold"
            >
              {person.initials}
            </div>
          ))}
        </div>
        {extraCount > 0 && (
          <div className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-teal-800 bg-teal-900 text-[11px] font-semibold">
            +{extraCount}
          </div>
        )}
      </div>

      <button
        type="button"
        aria-label="Add staff"
        className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-700"
      >
        <span className="text-lg leading-none">+</span>
      </button>
    </div>
  );
}
