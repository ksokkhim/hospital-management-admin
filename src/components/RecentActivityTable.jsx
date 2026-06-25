export default function RecentActivityTable() {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="font-semibold text-lg mb-4">
        Recent Staff Activity
      </h2>

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="text-left py-3">
              Name
            </th>

            <th className="text-left">
              Status
            </th>

            <th className="text-left">
              Check-in
            </th>

            <th className="text-left">
              Department
            </th>

            <th className="text-left">
              Performance
            </th>
          </tr>
        </thead>

        <tbody>

          <tr className="border-b">
            <td className="py-4">
              Maria Blackwell
            </td>

            <td>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                On Shift
              </span>
            </td>

            <td>08:02 AM</td>

            <td>HR & Admin</td>

            <td>
              <div className="w-24 bg-gray-200 h-2 rounded">
                <div className="bg-green-500 h-2 rounded w-4/5"></div>
              </div>
            </td>
          </tr>

          <tr>
            <td className="py-4">
              Thomas Reed
            </td>

            <td>
              <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                Break
              </span>
            </td>

            <td>07:45 AM</td>

            <td>Logistics</td>

            <td>
              <div className="w-24 bg-gray-200 h-2 rounded">
                <div className="bg-blue-500 h-2 rounded w-3/4"></div>
              </div>
            </td>
          </tr>

        </tbody>
      </table>

    </div>
  );
}