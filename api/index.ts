import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:8080", // Replace with your API base URL
  timeout: 10000, // Request timeout
});

export default api;
