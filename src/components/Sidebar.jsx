"use client";

import {
  LayoutDashboard,
  Users,
  Stethoscope,
  UserCog,
  Building2,
  CalendarDays,
  FileText,

  Pill,
  Receipt,
 
  Settings,
  ShieldPlus,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";import Link from "next/link";
import { usePathname } from "next/navigation";


const mainNavItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Patients", icon: Users, href: "/patients" },
  { label: "Doctors", icon: Stethoscope, href: "/doctors" },
  { label: "Staff", icon: UserCog, href: "/staff" },
  { label: "Departments", icon: Building2, href: "/departments" },
  { label: "Appointments", icon: CalendarDays, href: "/appointments" },
  { label: "Medical Records", icon: FileText, href: "/medical-records" },
];
const operationsNavItems = [
  { label: "Medicines", icon: Pill, href: "/medicines" },
  { label: "Billing", icon: Receipt, href: "/billing" },
];

function NavLink({ item, collapsed }) {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
        collapsed && "justify-center px-2",
        isActive
          ? "bg-blue-600 text-white shadow-sm"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <item.icon size={18} className="shrink-0" />
      {!collapsed && item.label}
    </Link>
  );
}

export default function Sidebar({ activeItem = "Dashboard", collapsed = false }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-200",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-2 px-6 py-5",
          collapsed && "justify-center px-0"
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
          <ShieldPlus size={20} />
        </div>
        {!collapsed && (
          <span className="text-lg font-semibold text-slate-800">
            MedCore
          </span>
        )}
      </div>

      {/* Profile */}
      <div
        className={cn(
          "mx-4 mb-4 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3",
          collapsed && "mx-2 justify-center px-2"
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          MA
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-800">
              MedCore Admin
            </p>
            <p className="truncate text-xs text-slate-500">
              Medical Director
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {mainNavItems.map((item) => (
          <NavLink
            key={item.label}
            item={item}
            isActive={item.label === activeItem}
            collapsed={collapsed}
          />
        ))}

        {!collapsed && (
          <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Operations
          </p>
        )}
        {collapsed && <div className="my-3 border-t border-slate-100" />}

        {operationsNavItems.map((item) => (
          <NavLink
            key={item.label}
            item={item}
            isActive={item.label === activeItem}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* Settings + Logout pinned to bottom */}
      <div className="px-3 pb-5 space-y-1">
        <NavLink
          item={{ label: "Settings", icon: Settings, href: "/settings" }}
          isActive={activeItem === "Settings"}
          collapsed={collapsed}
        />
        <button
          onClick={handleLogout}
          title={collapsed ? "Sign Out" : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-slate-600 hover:bg-red-50 hover:text-red-600",
            collapsed && "justify-center px-2"
          )}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && "Sign Out"}
        </button>
      </div>
    </aside>
  );
}
