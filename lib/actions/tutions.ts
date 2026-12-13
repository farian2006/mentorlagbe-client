"use server"
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

import { TuitionPost } from "@/lib/tuition"
import { authFetch, getSession } from "../core/server"

type Input = {
  tutionId: string
  studentName: string
  studentEmail: string
  preferredSchedule: string
  studentPhone: string
  studentNote: string
}

export async function createTution(post: TuitionPost) {
  const api = `${BASE_URL}/tutions`
  const res = await authFetch(api, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(post),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) {
    throw new Error(`Failed to create job (HTTP ${res.status})`)
  }
  return res.json()
}

export const getBrowseTutions = async () => {
  const api = `${BASE_URL}/tutions/browse`

  const res = await fetch(api, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch browse tutions")
  }

  return res.json()
}

export const getTutions = async (query = ""): Promise<TuitionPost[]> => {
  const api = `${BASE_URL}/tutions/teacher?${query}`
  const res = await authFetch(api, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Failed to load Tutions (HTTP ${res.status})`)
  }
  return res.json()
}

export const deleteTution = async (postId: string) => {
  const api = `${BASE_URL}/tutions/${postId}`
  const res = await authFetch(api, {
    method: "DELETE",
  })
  return res.json()
}

export async function toggleTutionStatus(id: string, isActive: boolean) {
  const api = `${BASE_URL}/tutions/${id}/status/teacher`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ isActive }),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) {
    throw new Error(`Failed to toggle tution status (HTTP ${res.status})`)
  }
  return res.json()
}

export async function updateTution(
  id: string,
  data: Partial<{
    title: string
    subject: string
    mode: string
    fee: string
    level: string
    location: string
    daysPerWeek: string
  }>
) {
  const api = `${BASE_URL}/tutions/${id}`
  const res = await authFetch(api, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) {
    throw new Error(`Failed to update tution (HTTP ${res.status})`)
  }
  return res.json()
}

export async function uploadBanner(file: File): Promise<string> {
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
    throw new Error(`Imgbb upload failed (HTTP ${res.status})`)
  }

  const data = await res.json()
  if (!data.success || !data.data?.url) {
    throw new Error("Imgbb upload returned no image URL")
  }

  return data.data.url
}

export const getTutionById = async (tutionId: string) => {
  const api = `${BASE_URL}/tutions/${tutionId}`
  const res = await fetch(api)

  if (res.status === 404) return null

  if (!res.ok) {
    throw new Error(`${res.status}`)
  }

  const text = await res.text()
  if (!text) return null
  return JSON.parse(text)
}

export const getTutionByPostId = async (postId: string) => {
  const api = `${BASE_URL}/tutions/by-post-id/${postId}`
  const res = await authFetch(api)
  if (res.status === 404) {
    return null
  }
  if (!res.ok) {
    throw new Error(`${res.status}`)
  }

  const text = await res.text()
  if (!text) return null
  return JSON.parse(text)
}

export async function submitApplication(input: Input) {
  const session = await getSession()
  let tution
  try {
    tution = await getTutionByPostId(input.tutionId)
  } catch {
    return { ok: false, message: "Could not verify tuition. Please try again." }
  }

  if (!tution) {
    return { ok: false, message: "Tution Not Found." }
  }

  const api = `${BASE_URL}/applications`
  const res = await authFetch(api, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify({
      studentName: input.studentName,
      studentEmail: input.studentEmail,
      studentPhone: input.studentPhone,
      preferredSchedule: input.preferredSchedule,
      studentNote: input.studentNote,
      tutionId: input.tutionId,
      tutionTitle: tution.title,
      subject: tution.subject,
      monthlyFee: tution.monthlyFee,
      tutorEmail: tution.tutorEmail,
      userId: session?.user.id,
      status: "pending",
    }),
  })
  if (res.status === 409) {
    return { ok: false, message: "You already applied to this tuition." }
  }
  if (!res.ok) {
    return { ok: false, message: "Could not submit. Please try again." }
  }

  return { ok: true }
}

export const getApplicationCount = async (
  query = ""
): Promise<{ count: number }> => {
  const api = `${BASE_URL}/applications/count?${query}`
  const res = await authFetch(api)
  return res.json()
}

export const getFeaturedTutions = async () => {
  try {
    const res = await fetch(`${BASE_URL}/featured-tutions`, {
      next: { revalidate: 60 },
    })

    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error(error)
    return []
  }
}

export const getTeacherStats = async (teacherId: string) => {
  const api = `${BASE_URL}/teachers/${teacherId}/stats`
  const res = await authFetch(api, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Failed to load stats (HTTP ${res.status})`)
  }

  return (await res.json()) as { totalTutions: number; totalApplicants: number }
}
