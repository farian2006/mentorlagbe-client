"use client"

import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { getSession } from "@/lib/core/server"
import { toast } from "./ui/toast"

export function ApplyButton({ tutionId }: { tutionId: string }) {
  const router = useRouter()
  const applyPath = `/browse-tutions/${tutionId}/apply`

  const handleApply = async () => {
    const session = await getSession()

    
    if (!session) {
      router.push(`/auth/sign-in`)
      return
    }
    if (session.user.role !== "student") {
      toast.add({
        title: "Only Students Can Apply",
        description: "",
      })
      return
    }
    router.push(applyPath)
  }

  return (
    <Button
      type="button"
      onClick={handleApply}
      className="h-11 w-full rounded-lg bg-white px-6 font-medium text-black hover:bg-gray-200 md:w-auto md:shrink-0"
    >
      Apply Now
    </Button>
  )
}