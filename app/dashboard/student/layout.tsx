import { requireRole } from "@/lib/core/server"

const StudentDashBoardLayout = async ({
  children,
}: {
  children: React.ReactNode
}) => {
  await requireRole("Student")
  return children
}

export default StudentDashBoardLayout
