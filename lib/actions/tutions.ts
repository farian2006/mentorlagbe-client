const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000"

import { TutionRow } from "@/app/dashboard/teacher/components/manage-tutions"
import { TuitionPost } from "@/lib/tuition"

export async function createTution(post: TuitionPost) {
  const res = await fetch(`${BASE_URL}/tutions`, {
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

export const getTutions = async (query = ""): Promise<TuitionPost[]> => {
  const res = await fetch(`${BASE_URL}/tutions?${query}`, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Failed to load Tutions (HTTP ${res.status})`)
  }
  return res.json()
}

export const deleteTution = async (postId: string) => {
  const res = await fetch(`${BASE_URL}/tutions/${postId}`, {
    method: "DELETE",
  })
  return res.json()
}

export async function toggleTutionStatus(id: string, isActive: boolean) {
  const res = await fetch(`${BASE_URL}/tutions/${id}/status`, {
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
  const res = await fetch(`${BASE_URL}/tutions/${id}`, {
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
  const res = await fetch(`${BASE_URL}/tutions/${tutionId}`)

  if (res.status === 404) return null

  if (!res.ok) {
    throw new Error(`${res.status}`)
  }

  return res.json()
}
