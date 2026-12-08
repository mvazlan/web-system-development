import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

function authConfig() {
  const token = window.localStorage.getItem("wsd_final_token");
  return { headers: { Authorization: `Bearer ${token}` } };
}

export const authService = {
  signup: async (data) => (await api.post("/signup", data)).data,
  login: async (data) => (await api.post("/login", data)).data,
  profile: async () => (await api.get("/profile", authConfig())).data,
};

export const taskService = {
  getAll: async () => (await api.get("/tasks", authConfig())).data,
  create: async (data) => (await api.post("/tasks", data, authConfig())).data,
  update: async (id, data) =>
    (await api.put(`/tasks/${id}`, data, authConfig())).data,
  remove: async (id) => api.delete(`/tasks/${id}`, authConfig()),
};

export function errorMessage(error) {
  return (
    error.response?.data?.error || "No se ha podido conectar con el servidor"
  );
}
