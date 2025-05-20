// helpers/apiClient.js
import axios from "axios";
import { cookies } from "next/headers"; // For server-side
import Cookies from "js-cookie"; // For client-side
import url from "../api/api"; // Your base API URL

const apiClient = axios.create({
  baseURL: url,
});

// Add a request interceptor to inject token automatically
apiClient.interceptors.request.use(
  (config) => {
    let token;

    if (typeof window === "undefined") {
      // Server side: use Next.js cookies() API
      token = cookies().get("token")?.value;
    } else {
      // Client side: use js-cookie
      token = Cookies.get("token");
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request error here if needed
    return Promise.reject(error);
  }
);

export default apiClient;
