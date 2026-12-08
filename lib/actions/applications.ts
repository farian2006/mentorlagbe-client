const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getApplication = async (teacherId?: string) => {
  const url = teacherId
    ? `${BASE_URL}/applications?teacherId=${teacherId}`
    : `${BASE_URL}/applications`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Could not load applications")
  }

  return res.json()
}

export const updateApplicationStatus = async (id:string, status:string, userId:string) => {
  const res = await fetch(`${BASE_URL}/applications/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, userId }),
  })

  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.message || "Update failed")
  return body
}
