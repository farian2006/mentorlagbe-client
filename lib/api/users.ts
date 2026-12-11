const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`)
  return res.json()
}

export const updateUserRole = async (
  userId: string,
  role: "Student" | "Teacher" | "Admin"
) => {
  const res = await fetch(`${BASE_URL}/users/${userId}/role`, {
    method: "PATCH",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({ role }),
  })
  return res.json()
}


