import axios from "axios";
const axiosInstance = axios.create({
  baseURL: "http://84.247.166.251:3000/api",
});
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export default axiosInstance;
