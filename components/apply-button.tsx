"use client"

import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { getSession } from "@/lib/core/server"
import { toast } from "./ui/toast"
import { getApplicationCount } from "@/lib/actions/tutions"

export function ApplyButton({ tutionId }: { tutionId: string }) {
  const router = useRouter()
  const applyPath = `/browse-tutions/${tutionId}/apply`

  const handleApply = async () => {
    const session = await getSession()

    if (!session) {
      router.push(`/auth/sign-in`)
      return
    }
    if (session.user.role !== "Student") {
      toast.add({
        title: "Only Students Can Apply",
        description: "",
      })
      return
    }

    if (session.user.plan !== "pro") {
      const { count } = await getApplicationCount(
        `applicantId=${encodeURIComponent(session.user.id)}`
      )
      if (count >= 5) {
        toast.add({
          title: "Maximum Free Applied Limit Reached",
          description: "Buy MentorLagbe Pro For Unlimited Apply",
        })
        router.push("/pricing")
        return
      }
    }
    router.push(applyPath)
  }

  return (
    <Button
      type="button"
      onClick={handleApply}
      className="h-11 w-full cursor-pointer rounded-lg bg-white px-6 font-medium text-black hover:bg-gray-200 md:w-auto md:shrink-0"
    >
      Apply Now
    </Button>
  )
}
