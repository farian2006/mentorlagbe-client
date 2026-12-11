"use client"

import { useSession } from "@/lib/auth-client"
import { Loader2 } from "lucide-react"
import ProfileForm from "../dashboard/teacher/components/ProfileForm"

export default function ProfilePage() {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-7 animate-spin" />
      </div>
    )
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p>Please sign in to view your profile.</p>
      </div>
    )
  }

  const user = session.user as typeof session.user & {
    phone?: string
  }

  return <ProfileForm key={user.id} user={user} />
}
