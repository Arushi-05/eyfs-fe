import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:4000", // your Express backend
  withCredentials: true,            // IMPORTANT for cookies/JWT
});
