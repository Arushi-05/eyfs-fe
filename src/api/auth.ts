import { api } from "@/src/lib/axios";

export async function loginUser(email: string, password: string) {
  const res = await api.post(
    "/login",
    { email, password },
    { withCredentials: true } // 🔥 REQUIRED
  );
  console.log(res.data)
  return res.data;
}

export async function logoutUser() {
  const res = await api.post("/logout", {}, {
    withCredentials: true,
  });
  return res.data;
}
