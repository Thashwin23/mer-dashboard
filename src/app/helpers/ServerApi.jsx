// helpers/serverApi.js
import axios from "axios";
import { cookies } from "next/headers";
import url from "../api/api";

// ✅ serverApi is now a function, not a singleton
export function serverApi() {
  const cookieStore = cookies(); // ✅ valid here
  const token = cookieStore.get("token")?.value;

  return axios.create({
    baseURL: url,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}
