import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const unwrap = (response) => response.data?.data;

export const workoutApi = {
  list: async () => unwrap(await api.get("/workouts")),
  getById: async (id) => unwrap(await api.get(`/workouts/${id}`)),
  create: async (payload) => unwrap(await api.post("/workouts", payload)),
  update: async (id, payload) =>
    unwrap(await api.put(`/workouts/${id}`, payload)),
  remove: async (id) => {
    await api.delete(`/workouts/${id}`);
  },
};

export const exerciseApi = {
  list: async () => unwrap(await api.get("/exercises")),
  create: async (payload) => unwrap(await api.post("/exercises", payload)),
};

export default api;
