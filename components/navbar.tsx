"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { authClient, useSession } from "@/lib/auth-client"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Tutions", href: "/browse-tutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "How It Works", href: "/how-it-works" },
] as const

const DASHBOARD_BY_ROLE: Record<string, string> = {
  student: "/dashboard/student",
  teacher: "/dashboard/teacher",
  admin: "/dashboard/admin",
}

const badgeBase =
  "whitespace-nowrap rounded-full border border-cyan-500/30 bg-cyan-500/10 font-medium capitalize text-cyan-400"

const goldenBadgeBase =
  "whitespace-nowrap rounded-full border border-amber-500/30 bg-amber-500/10 font-medium capitalize text-amber-400"

function UserBadges({
  role,
  plan,
  className,
}: {
  role?: string
  plan?: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <span className={cn(badgeBase, "px-2.5 py-0.5 text-xs")}>
        {role || "User"}
      </span>
      {plan && (
        <span
          className={cn(
            plan === "pro" ? goldenBadgeBase : badgeBase,
            "px-2.5 py-0.5 text-xs"
          )}
        >
          {plan}
        </span>
      )}
    </div>
  )
}

export default function NavBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

  const role = (user as { role?: string } | undefined)?.role
  const plan = (user as { plan?: string } | undefined)?.plan

  const isFreePlan = (plan || "").toLowerCase() === "free"

  const dashboardHref =
    DASHBOARD_BY_ROLE[(role || "student").toLowerCase()] || "/dashboard"

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setOpen(false)
          router.push("/")
        },
      },
    })
  }

  const isLoggedIn = !!user

  return (
    <nav className="relative z-20 w-full">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "relative flex h-16 items-center justify-between gap-2 rounded-2xl",
            "border border-white/10 bg-[#0a0a0a]/60 px-3 py-2 backdrop-blur-md sm:px-6"
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/assests/mentorLagbe.png"
              alt="MentorLagbe logo"
              width={160}
              height={140}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <div className="hidden items-center gap-4 md:flex lg:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "text-blue-400"
                      : "text-gray-300 hover:text-white"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-2.5 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-blue-400" />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            <div className="hidden md:block">
              <div className="h-5 w-px bg-white/20" />
            </div>

            {isLoggedIn ? (
              <Popover>
                <PopoverTrigger className="flex shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-sm transition-colors hover:bg-white/10 lg:gap-3 lg:px-3">
                  <Avatar className="size-8">
                    {user?.image ? (
                      <AvatarImage src={user.image} alt="User avatar" />
                    ) : (
                      <AvatarFallback>
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    )}
                  </Avatar>

                  <div className="hidden min-w-0 flex-col items-start gap-1 text-left leading-none lg:flex">
                    <span className="max-w-[140px] truncate text-sm font-medium text-white">
                      {user?.name || "User"}
                    </span>
                    <div className="flex items-center gap-1">
                      <span
                        className={cn(badgeBase, "px-2 py-0.5 text-[10px]")}
                      >
                        {role || "User"}
                      </span>
                      {plan && (
                        <span
                          className={cn(
                            plan === "pro" ? goldenBadgeBase : badgeBase,
                            "px-2 py-0.5 text-[10px]"
                          )}
                        >
                          {plan}
                        </span>
                      )}
                    </div>
                  </div>

                  <ChevronDown className="size-4 shrink-0 text-gray-400" />
                </PopoverTrigger>

                <PopoverContent
                  align="end"
                  className="w-60 max-w-[calc(100vw-2rem)]"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-2 border-b border-white/10 px-3 pb-3 lg:hidden">
                      <span className="truncate text-sm font-medium text-white">
                        {user?.name || "User"}
                      </span>
                      <UserBadges role={role} plan={plan} />

                      <span></span>
                    </div>
                    {isFreePlan && (
                      <Link
                        href="/pricing"
                        className="mx-1 flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/40"
                      >
                        Upgrade to Pro
                      </Link>
                    )}

                    <Link
                      href="/profile"
                      className="rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      Profile
                    </Link>
                    <Link
                      href={dashboardHref}
                      className="rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm text-destructive transition-colors hover:bg-destructive/10"
                    >
                      Sign Out
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <>
                <Link
                  href="/auth/sign-in"
                  className="hidden cursor-pointer text-sm font-medium text-blue-400 transition-colors hover:text-blue-300 sm:block"
                >
                  Sign In
                </Link>
                <Link href="/auth/sign-up">
                  <Button className="hidden cursor-pointer bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-blue-500/50 sm:inline-flex">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            className={cn(
              "absolute top-full right-4 left-4 mt-2 rounded-2xl sm:right-6 sm:left-6 md:hidden",
              "border border-white/10 bg-[#0a0a0a]/90 p-4 backdrop-blur-md"
            )}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/5 text-blue-400"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </div>

            {!isLoggedIn && (
              <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4 sm:hidden">
                <Link
                  href="/auth/sign-in"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg border border-white/10 py-2 text-center text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/sign-up"
                  onClick={() => setOpen(false)}
                  className="flex-1"
                >
                  <Button className="w-full bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white shadow-lg shadow-blue-500/30">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
