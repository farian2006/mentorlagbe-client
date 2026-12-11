const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export type AdminOverview = {
  success: boolean
  totalUsers: number
  totalTutors: number
  totalStudents: number
  totalApprovedPosts: number
  totalPendingPosts: number
  totalStripeRevenue: number
}

export const getAdminOverview = async (): Promise<AdminOverview> => {
  const res = await fetch(`${BASE_URL}/admin/overview`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch admin overview")
  }

  return res.json()
}
