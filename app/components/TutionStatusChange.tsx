"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { TutionStatus, updateTutionStatus } from "@/lib/api/tutions"
import { toast } from "@/components/ui/toast"

type Props = {
  _id: string
  currentStatus: TutionStatus
}

const statuses: TutionStatus[] = ["pending", "approved", "rejected"]

export default function TutionStatusSelect({ _id, currentStatus }: Props) {
  const router = useRouter()
  const [selectedStatus, setSelectedStatus] =
    React.useState<TutionStatus>(currentStatus)
  const [isUpdating, setIsUpdating] = React.useState(false)

  const handleStatusChange = async (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newStatus = event.target.value as TutionStatus

    if (newStatus === selectedStatus) return

    const previousStatus = selectedStatus

    setSelectedStatus(newStatus)
    setIsUpdating(true)

    try {
      await updateTutionStatus(_id, newStatus)

      toast.add({
        title: "Status Updated",
        description: `Tution post status changed to ${newStatus}.`,
        type: "success",
      })

      router.refresh()
    } catch (error) {
      setSelectedStatus(previousStatus)

      toast.add({
        title: "Update Failed",
        description: "Could not update the tution post status.",
        type: "error",
      })

      console.error("Failed to update tution status:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <select
      value={selectedStatus}
      onChange={handleStatusChange}
      disabled={isUpdating}
      className="rounded-lg border border-input bg-input/50 px-3 py-2 text-xs font-medium text-foreground capitalize transition-colors outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  )
}
