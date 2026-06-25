import BillingHeader from "@/components/billing/BillingHeader";
import BillingStats from "@/components/billing/BillingStats";
import BillingTable from "@/components/billing/BillingTable";
import BillingActions from "@/components/billing/llingActions";
import Sidebar from "@/components/Sidebar";


export default function BillingPage() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      

      <main className="flex-1 p-6">
        <BillingHeader />

        <div className="mt-6">
          <BillingStats />
        </div>

        <div className="mt-4">
          <BillingActions />
        </div>

        <div className="mt-4">
          <BillingTable />
        </div>
      </main>
    </div>
  );
}