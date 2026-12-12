"use server"
import { authFetch } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export type TutionStatus = "pending" | "approved" | "rejected"

export type Tution = {
  _id: string
  tutorName: string
  tutorEmail: string
  title: string
  subject: string
  classLevel: string
  mode: string
  monthlyFee: number
  approvalStatus: TutionStatus
}

export const getTutions = async (): Promise<Tution[]> => {
  const api = `${BASE_URL}/tutions`
  const res = await authFetch(api);

  if (!res.ok) {
    throw new Error("Failed to fetch tution posts")
  }

  return res.json()
}

export const updateTutionStatus = async (
  id: string,
  approvalStatus: TutionStatus
) => {
  const api = `${BASE_URL}/tutions/${id}/status/admin`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ approvalStatus }),
  })

  if (!res.ok) {
    const contentType = res.headers.get("content-type") || ""
    if (contentType.includes("application/json")) {
      const data = await res.json()
      throw new Error(
        data.error || data.message || `Failed to update (${res.status})`
      )
    }
    const text = await res.text()
    throw new Error(text || `Failed to update (${res.status})`)
  }

  return res.json()
}
