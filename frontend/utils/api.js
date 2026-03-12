import axios from "axios";

// backend URL
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://smart-city-complaint-system.onrender.com/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// attach token automatically
export const attachToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export default api;