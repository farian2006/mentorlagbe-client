// app/dashboard/student/applications/page.tsx
import Link from "next/link"
import { redirect } from "next/navigation"
import { CalendarClock, Mail, StickyNote, Wallet } from "lucide-react"
import { getSession } from "@/lib/core/server"

import { MyApplication } from "@/lib/tuition"
import { DeleteApplicationButton } from "@/app/components/delete-application-button"
import { getStudentApplications } from "@/lib/actions/applications"

type Status = "pending" | "approved" | "rejected"

const statusStyles: Record<Status, string> = {
  pending: "border-orange-500/30 bg-orange-500/10 text-orange-500",
  approved: "border-green-500/30 bg-green-500/10 text-green-500",
  rejected: "border-red-500/30 bg-red-500/10 text-red-500",
}

const statusBar: Record<Status, string> = {
  pending: "bg-orange-500",
  approved: "bg-green-500",
  rejected: "bg-red-500",
}

const MyApplicationsPage = async () => {
  const session = await getSession()
  if (!session?.user?.id) redirect("/sign-in")

  const userId = session.user.id

  let apps: MyApplication[] = []
  let loadError: string | null = null

  try {
    apps = await getStudentApplications(userId)
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Failed to load applications."
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          My Applications
        </h1>
        <p className="text-sm text-muted-foreground">
          Track the tuitions you have applied to and their status.
        </p>
      </div>

      {loadError && <p className="text-sm text-red-500">{loadError}</p>}

      {!loadError && apps.length === 0 && (
        <div className="rounded-2xl border bg-card p-8 text-center sm:p-12">
          <p className="font-medium">
            You haven&apos;t applied to any tuition yet
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse available tuitions and apply to get started.
          </p>
          <Link
            href="/browse-tutions"
            className="mt-5 inline-flex rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-teal-400"
          >
            Browse Tuitions
          </Link>
        </div>
      )}

      {apps.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((a) => {
            const status: Status = a.status ?? "pending"
            return (
              <div
                key={a._id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-white/20"
              >
                <div className={`h-1 w-full ${statusBar[status]}`} />

                <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="line-clamp-2 leading-snug font-semibold">
                        {a.tutionTitle}
                      </h2>
                      {a.subject && (
                        <p className="mt-0.5 truncate text-sm text-muted-foreground">
                          {a.subject}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusStyles[status]}`}
                      >
                        {status}
                      </span>
                      {status === "pending" && (
                        <DeleteApplicationButton id={a._id} userId={userId} />
                      )}
                    </div>
                  </div>

                  {a.monthlyFee !== undefined && (
                    <div className="flex items-center justify-between rounded-xl bg-teal-500/10 px-4 py-3">
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Wallet className="size-4 text-teal-400" />
                        Monthly fee
                      </span>
                      <span className="font-semibold text-teal-400">
                        {a.monthlyFee}
                      </span>
                    </div>
                  )}

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <CalendarClock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Preferred schedule
                        </p>
                        <p className="break-words">{a.preferredSchedule}</p>
                      </div>
                    </div>

                    {a.studentNote && (
                      <div className="flex items-start gap-3">
                        <StickyNote className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            Your note
                          </p>
                          <p className="line-clamp-3 break-words">
                            {a.studentNote}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {a.tutorEmail && (
                    <div className="mt-auto flex items-center gap-2 border-t pt-3 text-sm text-muted-foreground">
                      <Mail className="size-4 shrink-0" />
                      <span className="truncate">{a.tutorEmail}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MyApplicationsPage
