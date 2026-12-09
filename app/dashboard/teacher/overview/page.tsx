import Link from "next/link"
import { redirect } from "next/navigation"
import {
  ArrowRight,
  BookOpen,
  Crown,
  Plus,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react"
import { getSession } from "@/lib/core/server"
import { getTeacherStats } from "@/lib/actions/tutions"

type Plan = "free" | "pro"

const FREE_LIMIT = 2

const controls: {
  href: string
  label: string
  desc: string
  icon: LucideIcon
  tone: string
}[] = [
  {
    href: "/dashboard/teacher/tutions/new",
    label: "Post New Tuition",
    desc: "Create a new course offering",
    icon: Plus,
    tone: "bg-teal-500/10 text-teal-400",
  },
  {
    href: "/dashboard/teacher/tutions",
    label: "My Tutions",
    desc: "Edit, activate, or delete posts",
    icon: BookOpen,
    tone: "bg-blue-500/10 text-blue-400",
  },
  {
    href: "/dashboard/teacher/applications",
    label: "Manage Applicants",
    desc: "Accept or reject students",
    icon: Users,
    tone: "bg-purple-500/10 text-purple-400",
  },
]

const StatCard = ({
  label,
  icon: Icon,
  children,
}: {
  label: string
  icon: LucideIcon
  children: React.ReactNode
  hint: string
}) => (
  <div className="rounded-2xl border bg-card p-6">
    <div className="flex items-start justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <span className="flex size-10 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
        <Icon className="size-5" />
      </span>
    </div>
    <div className="mt-4 flex items-end justify-between">{children}</div>
  </div>
)

const TeacherOverviewPage = async () => {
  const session = await getSession()
  if (!session?.user?.id) redirect("/sign-in")

  let stats = { totalTutions: 0, totalApplicants: 0 }
  let loadError: string | null = null
  try {
    stats = await getTeacherStats(session.user.id)
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Failed to load stats."
  }

  const plan: Plan = session.user.plan === "pro" ? "pro" : "free"
  const isFree = plan === "free"

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Tutor Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back, {session.user.name}! Track your tuition listings and
            incoming student applicants.
          </p>
        </div>
      </div>

      {loadError && <p className="text-sm text-red-500">{loadError}</p>}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Total Tuitions" icon={BookOpen} hint="">
          <span className="text-4xl font-bold">{stats.totalTutions}</span>
        </StatCard>

        <StatCard
          label="Total Applicants"
          icon={Users}
          hint="Interested students applied across all posts"
        >
          <span className="text-4xl font-bold">{stats.totalApplicants}</span>
        </StatCard>

        <StatCard
          label="Current Plan"
          icon={Crown}
          hint={isFree ? "Upgrade to Pro for unlimited posts" : "You're on Pro"}
        >
          <span className="text-4xl font-bold uppercase">{plan}</span>
        </StatCard>
      </div>

      <div className="rounded-2xl border bg-card p-6">
        <h2 className="border-b pb-4 text-lg font-semibold">Tutor Controls</h2>
        <div className="mt-4 space-y-3">
          {controls.map(({ href, label, desc, icon: Icon, tone }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-4 rounded-xl border p-3 transition-colors hover:bg-muted/50"
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}
              >
                <Icon className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-medium">{label}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>

      {isFree && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
          <h3 className="flex items-center gap-2 font-semibold text-amber-400">
            <Sparkles className="size-4" /> Upgrade to Pro Plan
          </h3>
          <p className="mt-2 text-sm">
            Free tutors are restricted to {FREE_LIMIT} tuition posts. Go Pro for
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

export default TeacherOverviewPage
