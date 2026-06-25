import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function StaffCard({ staff }) {
  return (
    <div className="border rounded-xl p-4">

      <div className="flex justify-center mb-3">
        <img
          src={staff.image}
          alt=""
          className="w-16 h-16 rounded-full"
        />
      </div>

      <div className="text-center">
        <h3 className="font-semibold">
          {staff.name}
        </h3>

        <p className="text-sm text-gray-500">
          {staff.position}
        </p>

        <span className="inline-block mt-2 bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
          {staff.department}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <p className="flex items-center gap-2">
          <FaEnvelope />
          {staff.email}
        </p>

        <p className="flex items-center gap-2">
          <FaPhone />
          {staff.phone}
        </p>
      </div>

      <button className="w-full mt-4 border rounded-lg py-2 hover:bg-slate-100">
        View Profile
      </button>

    </div>
  );
}