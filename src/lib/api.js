// ─── API Configuration ────────────────────────────────────────────────────────
// NEXT_PUBLIC_API_URL already ends with /api  e.g. "http://localhost:5000/api"
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ─── Token helpers (browser only) ─────────────────────────────────────────────
export function getToken() {
  if (typeof window === "undefined") return null;
  // Prefer cookie over localStorage so it stays in sync with server auth
  const match = document.cookie.match(/(?:^|;\s*)medcore_token=([^;]+)/);
  return match ? match[1] : localStorage.getItem("medcore_token");
}

export function setToken(token) {
  localStorage.setItem("medcore_token", token);
}

export function removeToken() {
  localStorage.removeItem("medcore_token");
  document.cookie = "medcore_token=; path=/; max-age=0";
}

// ─── Core fetch wrapper ────────────────────────────────────────────────────────
// `path` should be like "/users", "/appointments/1" — no leading /api
async function request(path, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    removeToken();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
    throw new Error("Unauthorized");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed: ${res.status}`);
  }

  return data;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const auth = {
  login: async (username, password) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
  },

  getProfile: () => request("/auth/profile"),

  changePassword: (current_password, new_password) =>
    request("/auth/change-password", {
      method: "PUT",
      body: JSON.stringify({ current_password, new_password }),
    }),

  register: (data) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// ─── Departments ──────────────────────────────────────────────────────────────
export const departments = {
  getAll: () => request("/departments"),

  create: (data) =>
    request("/departments", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/departments/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    request(`/departments/${id}`, { method: "DELETE" }),
};

// ─── Medicines ────────────────────────────────────────────────────────────────
export const medicines = {
  getAll: () => request("/medicines"),

  getById: (id) => request(`/medicines/${id}`),

  create: (data) =>
    request("/medicines", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/medicines/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    request(`/medicines/${id}`, { method: "DELETE" }),
};

// ─── Rooms ────────────────────────────────────────────────────────────────────
export const rooms = {
  getAll: () => request("/rooms"),

  create: (data) =>
    request("/rooms", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/rooms/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// ─── Users ────────────────────────────────────────────────────────────────────
export const users = {
  getAll: () => request("/users"),

  getById: (id) => request(`/users/${id}`),

  create: (data) =>
    request("/users", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id) =>
    request(`/users/${id}`, { method: "DELETE" }),
};

// ─── Appointments ─────────────────────────────────────────────────────────────
export const appointments = {
  getAll: () => request("/appointments"),

  getById: (id) => request(`/appointments/${id}`),

  create: (data) =>
    request("/appointments", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateStatus: (id, status) =>
    request(`/appointments/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  delete: (id) =>
    request(`/appointments/${id}`, { method: "DELETE" }),
};

// ─── Medical Records ──────────────────────────────────────────────────────────
export const medicalRecords = {
  getAll: () => request("/medical-records"),

  getById: (id) => request(`/medical-records/${id}`),

  create: (data) =>
    request("/medical-records", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/medical-records/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// ─── Prescriptions ────────────────────────────────────────────────────────────
export const prescriptions = {
  getAll: () => request("/prescriptions"),

  getById: (id) => request(`/prescriptions/${id}`),

  create: (data) =>
    request("/prescriptions", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// ─── Admissions ───────────────────────────────────────────────────────────────
export const admissions = {
  getAll: () => request("/admissions"),

  create: (data) =>
    request("/admissions", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // POST /api/admissions/:id/discharge
  discharge: (id) =>
    request(`/admissions/${id}/discharge`, { method: "POST" }),
};

// ─── Billings ─────────────────────────────────────────────────────────────────
export const billings = {
  getAll: () => request("/billings"),

  getById: (id) => request(`/billings/${id}`),

  create: (data) =>
    request("/billings", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  createPayment: (billingId, data) =>
    request(`/billings/${billingId}/payments`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
};