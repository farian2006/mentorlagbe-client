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
  const res = await fetch(`${BASE_URL}/tutions`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch tution posts")
  }

  return res.json()
}

export const updateTutionStatus = async (
  id: string,
  approvalStatus: TutionStatus
) => {
  const res = await fetch(`${BASE_URL}/tutions/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ approvalStatus }),
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || "Failed to update tution status")
  }

  return data
}
