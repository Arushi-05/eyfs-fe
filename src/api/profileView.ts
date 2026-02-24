import { api } from "@/src/lib/axios";
import { UserProfile } from "../types/profile"
export const fetchProfile = async (): Promise<UserProfile> => {
    const response = await api.get("/profile", {
      headers: {
        "Content-Type": "application/json"
      }
    })
    if (!response) {
      throw new Error("Failed to fetch profile")
    }
    return response.data
  }