import api from "@/lib/api";

export const getDashboardStats = async () => {
  const response = await api.get("/dashboard/stats");
  return response.data;
};

export const getRecentPatients = async () => {
  const response = await api.get("/patients/recent");
  return response.data;
};

export const getRecentAppointments = async () => {
  const response = await api.get("/appointments/recent");
  return response.data;
};