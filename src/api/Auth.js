import axios from "axios";

const Auth = axios.create({
  baseURL: "https://surendrans.pythonanywhere.com/",
});

Auth.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default Auth;