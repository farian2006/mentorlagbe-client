"use client"

import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"

export default function ViewTuitionDetailsButton({ id }: { id: string }) {
  const handleViewTutionDetails = (tuitionId: string) => {
   redirect(`/browse-tutions/${tuitionId}`)
  }

  return (
    <Button
      type="button"
      className="w-full"
      onClick={() => handleViewTutionDetails(id)}
    >
      View Details
    </Button>
  )
}