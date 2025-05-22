// helpers/serverApi.js
import axios from "axios";
import { cookies } from "next/headers";
import url from "../api/api";

const serverApi = axios.create({
  baseURL: url,
});

serverApi.interceptors.request.use(
  (config) => {
    const cookieStore = cookies(); // Next.js function
    const token = cookieStore.get("token")?.value;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default serverApi;
