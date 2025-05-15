import axios from "axios";
import Cookies from "js-cookie";
import { getCookie } from "cookies-next";
import url from "../api/api";

const apiClient = axios.create({
  baseURL: url,
});

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      // Client-side: Use js-cookie to get the token
      const token = Cookies.get("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } else {
      // Server-side: Use cookies-next to get the token from the request and response
      const token = getCookie("token", {
        req: config.headers["req"],
        res: config.headers["res"],
      });
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
