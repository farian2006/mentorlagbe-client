"use server"
import { authFetch } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getUsers = async () => {
  const api = `${BASE_URL}/users`
  const res = await authFetch(api, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`)
  return res.json()
}

export const updateUserRole = async (
  userId: string,
  role: "Student" | "Teacher" | "Admin"
) => {
  const api = `${BASE_URL}/users/${userId}/role`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({ role }),
  })
  return res.json()
}
export async function uploadImageToImgbb(file: File): Promise<string> {
  const body = new FormData()
  body.append("image", file)

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
    { method: "POST", body }
  )
  if (!res.ok) throw new Error("Image upload failed")

  const json = await res.json()
  return json.data.url
}
