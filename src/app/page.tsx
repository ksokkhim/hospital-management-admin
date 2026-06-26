import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardClient from "./dashboardClient/page";




const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Fetches from backend and always returns an array,
// regardless of whether the API returns [] or { data: [] } or { users: [] } etc.
async function serverFetch(path, token) {
  try {
    const res = await fetch(`${BACKEND_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json().catch(() => []);
    // If it's already an array, use it directly
    if (Array.isArray(json)) return json;
    // If it's wrapped, find the first array value in the object
    if (json && typeof json === "object") {
      const arrayValue = Object.values(json).find((v) => Array.isArray(v));
      if (arrayValue) return arrayValue;
    }
    return [];
  } catch {
    return [];
  }
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("medcore_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const [users, departments, appointments, rooms] = await Promise.all([
    serverFetch("/users", token),
    serverFetch("/departments", token),
    serverFetch("/appointments", token),
    serverFetch("/rooms", token),
  ]);

  const stats = {
    totalPatients: users.filter((u) => u.role_name === "Patient").length,
    totalDoctors: users.filter((u) => u.role_name === "Doctor").length,
    totalStaff: users.filter((u) => u.role_name === "Staff").length,
    todaysAppointments: appointments.filter(
      (a) => a.appointment_date === new Date().toISOString().slice(0, 10)
    ).length,
    totalDepartments: departments.length,
    availableBeds: rooms.filter((r) => r.status === "Available").length,
  };

  return (  <DashboardClient stats={stats} appointments = {appointments} />);
  
}