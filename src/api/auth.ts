import { api } from "@/src/lib/axios";

export async function checkAuth() {
  try {
    const res = await api.get("/me", {
      withCredentials: true,
    });
    return res.data.user;
  } catch {
    return null;
  }
}

export async function loginUser(email: string, password: string) {
  const res = await api.post(
    "/login",
    { email, password },
    { withCredentials: true }
  );
  return res.data; 
}

export async function logoutUser() {
  await api.post(
    "/logout",
    {},
    { withCredentials: true }
  );
}
