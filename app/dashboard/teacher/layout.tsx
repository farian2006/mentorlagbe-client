import { requireRole } from "@/lib/core/server"
import React from "react"

const TeacherDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode
}) => {
  await requireRole("Teacher")
  return children
}

export default TeacherDashboardLayout
