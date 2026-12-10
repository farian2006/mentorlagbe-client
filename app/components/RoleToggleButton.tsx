"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { updateUserRole } from "@/lib/api/users"
import { Select, Option } from "@/components/ui/select"
import { toast } from "@/components/ui/toast"

type Role = "Student" | "Teacher" | "Admin"

type RoleToggleButtonProps = {
  userId: string | number
  currentRole: string
}

const ROLES: Role[] = ["Student", "Teacher", "Admin"]

function normalizeRole(role: string): Role {
  const r = (role || "").trim()
  if (ROLES.includes(r as Role)) return r as Role
  return "Student"
}

export default function RoleToggleButton({
  userId,
  currentRole,
}: RoleToggleButtonProps) {
  const router = useRouter()

  const [selectedRole, setSelectedRole] = React.useState<Role>(
    normalizeRole(currentRole)
  )
  const [isUpdating, setIsUpdating] = React.useState(false)

  const handleRoleChange = async (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const nextRole = event.target.value as Role

    if (nextRole === selectedRole) return

    const previousRole = selectedRole

    setSelectedRole(nextRole)
    setIsUpdating(true)

    try {
      await updateUserRole(String(userId), nextRole)

      toast.add({
        title: "Role Updated",
        description: `User role changed to ${nextRole} successfully.`,
        type: "success",
      })

      router.refresh()
    } catch (err) {
      setSelectedRole(previousRole)

      toast.add({
        title: "Update Failed",
        description: "Failed to update user role. Please try again.",
        type: "error",
      })

      console.error("Failed to update user role:", err)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Select
      value={selectedRole}
      onChange={handleRoleChange}
      disabled={isUpdating}
      className="w-auto min-w-[120px] rounded-lg border border-input bg-input/50 px-2 py-1 text-xs font-medium text-foreground transition-colors focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring dark:bg-input/30"
    >
      {ROLES.map((role) => (
        <Option key={role} value={role}>
          {role}
        </Option>
      ))}
    </Select>
  )
}
