"use server"
import { authFetch } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export async function uploadProfileImage(file: File): Promise<string> {
  const formData = new FormData()
  formData.append("image", file)

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
    {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(30000),
    }
  )

  if (!res.ok) {
    throw new Error(`ImgBB upload failed (HTTP ${res.status})`)
  }

  const data = await res.json()

  if (!data.success || !data.data?.url) {
    throw new Error("ImgBB did not return an image URL")
  }

  return data.data.url
}

export async function updateProfileData(
  userId: string,
  profileData: {
    name: string
    phone: string
    image?: string
  }
) {
  const api = `${BASE_URL}/users/${userId}/profile`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
    signal: AbortSignal.timeout(15000),
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || "Failed to update profile")
  }

  return data
}
