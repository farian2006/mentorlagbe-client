// app/dashboard/student/page.tsx
import Link from "next/link"
import { redirect } from "next/navigation"
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { getSession } from "@/lib/core/server"

import { MyApplication } from "@/lib/tuition"
import { getStudentApplications } from "@/lib/actions/applications"

type Plan = "free" | "pro"

const StatItem = ({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  tone: string
}) => (
  <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
    <div className="min-w-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 truncate text-3xl font-bold uppercase">{value}</p>
    </div>
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}
    >
      <Icon className="size-5" />
    </span>
  </div>
)

const StudentOverviewPage = async () => {
  const session = await getSession()
  if (!session?.user?.id) redirect("/auth/sign-in")

  let apps: MyApplication[] = []
  let loadError: string | null = null

  try {
    apps = await getStudentApplications(session.user.id)
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Failed to load overview."
  }

  const total = apps.length
  const accepted = apps.filter((a) => a.status === "approved").length
  const pending = apps.filter(
    (a) => (a.status ?? "pending") === "pending"
  ).length
  const plan: Plan = session.user.plan === "pro" ? "pro" : "free"
  const isFree = plan === "free"

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Student Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, {session.user.name}! Here is a summary of your tuition
          applications.
        </p>
      </div>

      {loadError && <p className="text-sm text-red-500">{loadError}</p>}

      <div className="grid grid-cols-1 divide-y rounded-2xl border bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <StatItem
          label="Total Applied"
          value={total}
          icon={Send}
          tone="bg-blue-500/10 text-blue-400"
        />
        <StatItem
          label="Accepted"
          value={accepted}
          icon={CheckCircle2}
          tone="bg-green-500/10 text-green-500"
        />
        <StatItem
          label="Pending"
          value={pending}
          icon={Clock}
          tone="bg-orange-500/10 text-orange-500"
        />
        <StatItem
          label="Current Plan"
          value={plan}
          icon={Crown}
          tone="bg-amber-500/10 text-amber-400"
        />
      </div>

      <div className="rounded-2xl border bg-card p-6">
        <h2 className="border-b pb-4 text-lg font-semibold">Quick Access</h2>
        <Link
          href="/dashboard/student/applications"
          className="group mt-4 flex items-center gap-4 rounded-xl border p-3 transition-colors hover:bg-muted/50"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
            <FileText className="size-5" />
          </span>
          <div className="flex-1">
            <p className="font-medium">My Applications</p>
            <p className="text-sm text-muted-foreground">
              View, track, or delete your submitted applications
            </p>
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
         {isFree && (
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
                <h3 className="flex items-center gap-2 font-semibold text-amber-400">
                  <Sparkles className="size-4" /> Upgrade to Pro Plan
                </h3>
                <p className="mt-2 text-sm">
                  Free Students are restricted to 5 tution Applications. Go Pro for
                  unlimited listings, featured badge, and top search ranking.
                </p>
                <Link
                  href="/pricing"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-amber-400"
                >
                  <Crown className="size-4" /> View Pro Pricing
                </Link>
              </div>
            )}
    </div>
  )
}

export default StudentOverviewPage
