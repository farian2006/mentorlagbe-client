import { MyApplication } from "../tuition"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getApplication = async (teacherId?: string) => {
  const res = await fetch(`${BASE_URL}/applications?teacherId=${teacherId}`)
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
  const res = await fetch(`${BASE_URL}/applications/${id}`, {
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
  const res = await fetch(`${BASE_URL}/students/${userId}/applications`, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Could not load your applications (HTTP ${res.status})`)
  }
  return res.json()
}

export const deleteApplication = async (id: string, userId: string) => {
  const res = await fetch(`${BASE_URL}/applications/${id}?userId=${userId}`, {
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
