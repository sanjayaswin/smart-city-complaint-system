import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api"
});

export const attachToken = (token) => {
  api.defaults.headers.common.Authorization = token ? `Bearer ${token}` : "";
};

export default api;

