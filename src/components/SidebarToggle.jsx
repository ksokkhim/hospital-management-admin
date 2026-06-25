"use client";

import { Menu } from "lucide-react";

export default function SidebarToggle({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Toggle sidebar"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
    >
      <Menu size={20} />
    </button>
  );
}
