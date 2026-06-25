import { Shield, RefreshCw, Database } from "lucide-react";

export default function SummaryCards() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="bg-white border rounded-xl p-5">
        <RefreshCw className="text-blue-600 mb-3" />
        <h3 className="font-semibold">Today</h3>
        <p className="text-sm text-gray-500 mt-2">
          12 new records updated in the last 24 hours.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-5">
        <Shield className="text-green-600 mb-3" />
        <h3 className="font-semibold">Security</h3>
        <p className="text-sm text-gray-500 mt-2">
          3 active locks for confidential records.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-5">
        <Database className="text-purple-600 mb-3" />
        <h3 className="font-semibold">System</h3>
        <p className="text-sm text-gray-500 mt-2">
          Database synced successfully.
        </p>
      </div>
    </div>
  );
}