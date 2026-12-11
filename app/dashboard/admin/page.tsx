import Link from "next/link"
import { getAdminOverview } from "@/lib/api/admin"

export default async function AdminOverviewPage() {
  const overview = await getAdminOverview()

  const statistics = [
    {
      title: "Total Users",
      value: overview.totalUsers.toLocaleString("en-US"),
      icon: "♙",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      title: "Total Tutors",
      value: overview.totalTutors.toLocaleString("en-US"),
      icon: "♟",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      title: "Total Students",
      value: overview.totalStudents.toLocaleString("en-US"),
      icon: "♧",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      title: "Approved Posts",
      value: overview.totalApprovedPosts.toLocaleString("en-US"),
      icon: "✓",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "Pending Posts",
      value: overview.totalPendingPosts.toLocaleString("en-US"),
      icon: "◷",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      title: "Stripe Revenue",
      value: `$${(overview.totalStripeRevenue / 100).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: "$",
      color: "text-teal-400",
      bg: "bg-teal-400/10",
    },
  ]

  const managementLinks = [
    {
      title: "User Management",
      description: "View users and manage their roles",
      href: "/dashboard/admin/users",
      icon: "♙",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      title: "Tuition Post Management",
      description: "Review, approve, or reject tuition posts",
      href: "/dashboard/admin/tutions",
      icon: "▣",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      title: "Transaction Management",
      description: "Monitor payments and Stripe transactions",
      href: "/dashboard/admin/transactions",
      icon: "$",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
  ]

  return (
    <div className="min-h-full space-y-8 text-white">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-slate-400">
          Welcome to MentorLagbe Admin Panel. Monitor your platform activities
          and manage everything from one place.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statistics.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-white/10 bg-[#171717] p-6 transition-colors hover:border-white/20"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-400">{stat.title}</p>

              <div
                className={`flex size-12 items-center justify-center rounded-xl text-2xl font-semibold ${stat.bg} ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight">
              {stat.value}
            </h2>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#171717] p-6 sm:p-8">
        <div className="border-b border-white/10 pb-5">
          <h2 className="text-xl font-bold">Admin Controls</h2>
          <p className="mt-1 text-sm text-slate-400">
            Manage users, tuition posts, and platform transactions.
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {managementLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition-all hover:border-teal-400/30 hover:bg-white/[0.03] sm:p-5"
            >
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-xl font-semibold ${link.bg} ${link.color}`}
              >
                {link.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-white transition-colors group-hover:text-teal-400">
                  {link.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {link.description}
                </p>
              </div>

              <span className="text-xl text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-teal-400">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
