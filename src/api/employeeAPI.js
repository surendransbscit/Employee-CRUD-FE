import axios from "axios";

const API = axios.create({
  baseURL: "https://surendrans.pythonanywhere.com/",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default API;
