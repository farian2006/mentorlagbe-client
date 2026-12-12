import { requireRole } from "@/lib/core/server"

const AdminDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode
}) => {
  await requireRole("Admin")
  return children
}

export default AdminDashboardLayout
