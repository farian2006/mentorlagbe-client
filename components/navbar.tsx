"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Browse Tuitions", href: "/browse-tuitions" },
  { name: "Pricing", href: "/pricing" },
  { name: "How It Works", href: "/how-it-works" },
] as const

export default function NavBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="relative z-20 w-full">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "relative flex h-16 items-center justify-between rounded-2xl",
            "border border-white/10 bg-[#0a0a0a]/60 px-4 py-2 backdrop-blur-md sm:px-6"
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/assests/mentorLagbe.png"
              alt="MentorLagbe logo"
              width={160}
              height={140}
              priority
            />
          </Link>

          <div className="hidden items-center gap-4 md:flex lg:gap-8">
            {NAV_LINKS.map((link) => {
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

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden md:block">
              <div className="h-5 w-px bg-white/20" />
            </div>
            <Link
              href="/auth/sign-in"
              className="hidden cursor-pointer text-sm font-medium text-blue-400 transition-colors hover:text-blue-300 sm:block"
            >
              Sign In
            </Link>
            <Link
            href="/auth/sign-up"
            >
            <Button className="hidden cursor-pointer bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-blue-500/50 sm:inline-flex">
              Sign Up
            </Button>
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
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
              {NAV_LINKS.map((link) => {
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

            <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4 sm:hidden">
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-white/10 py-2 text-center text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Sign In
              </Link>
              <Button className="flex-1 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white shadow-lg shadow-blue-500/30">
                Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
