import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ManageTutions, TutionRow } from "../components/manage-tutions"
import { getSession } from "@/lib/core/server"
import { redirect } from "next/navigation"
import { TuitionPost } from "@/lib/tuition"
import { getTutions } from "@/lib/actions/tutions"

const MyTutionsPage = async () => {
  const session = await getSession()

  if (!session?.user) {
    redirect("/sign-in")
  }

  let tutions: TutionRow[] = []
  let loadError: string | null = null

  try {
    const teacherId = session?.user?.id
    if (!teacherId) {
      redirect("/sign-in")
    }

   
    const posts: TuitionPost[] = await getTutions(`teacherId=${teacherId}`)

    tutions = posts.map((post) => ({
      id: post._id ?? post.postId,
      postId: post.postId,
      title: post.title,
      subject: post.subject,
      mode: post.mode,
      fee: post.monthlyFee,
      level: post.classLevel,
      location: post.location,
      daysPerWeek: post.daysPerWeek,
      isActive: post.isActive,
      status:
        String(post.approvalStatus) === "approved"
          ? "Approved"
          : ("Pending" as TutionRow["status"]),
    }))
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Failed to load Tution posts."
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">My Tutions</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage your posted tutions across the platform.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/teacher/tutions/new">
            <Button variant="default">
              <Plus className="mr-2 size-4" /> New Tuition
            </Button>
          </Link>
        </div>
      </div>
      <ManageTutions tutions={tutions} loadError={loadError} />
    </div>
  )
}

export default MyTutionsPage
