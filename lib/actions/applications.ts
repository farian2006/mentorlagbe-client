"use server"
import { authFetch } from "../core/server"
import { MyApplication } from "../tuition"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getApplication = async (teacherId?: string) => {
  const api = `${BASE_URL}/applications?teacherId=${teacherId}`
  const res = await authFetch(api)
  if (!res.ok) {
    throw new Error("Could not load applications")
  }

  return res.json()
}

export const updateApplicationStatus = async (
  id: string,
  status: string,
  userId: string
) => {
  const api = `${BASE_URL}/applications/${id}`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, userId }),
  })

  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.message || "Update failed")
  return body
}

export const getStudentApplications = async (
  userId: string
): Promise<MyApplication[]> => {
  const api = `${BASE_URL}/students/${userId}/applications`
  const res = await authFetch(api, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Could not load your applications (HTTP ${res.status})`)
  }
  return res.json()
}

export const deleteApplication = async (id: string, userId: string) => {
  const api = `${BASE_URL}/applications/${id}?userId=${userId}`
  const res = await authFetch(api, {
    method: "DELETE",
  })
  if (res.status === 404) {
    return { ok: false, message: "This application can no longer be deleted." }
  }
  if (!res.ok) {
    return { ok: false, message: "Could not delete. Please try again." }
  }
  return { ok: true }
}
