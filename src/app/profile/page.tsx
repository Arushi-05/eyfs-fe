"use client"
import { useQuery } from "@tanstack/react-query"
import { fetchProfile } from "../../api/profileView"
import ProfileCard from "../../components/ProfileCard"

const ProfilePage = () => {
  const {
    data: user,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile
  })
  console.log(isLoading, isError, user, error)
  if (isLoading) {
    return <div className="p-6">Loading profile...</div>
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        {(error as Error).message}
      </div>
    )
  }

  if (!user) return null
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <ProfileCard
       user={user}
      />
    </div>
  )
}

export default ProfilePage