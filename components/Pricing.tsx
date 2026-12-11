"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { toast } from "@/components/ui/toast"
import { useSession } from "@/lib/auth-client"

const FEATURES_STARTER = [
  "Up to 2 tuition posts (Tutor)",
  "Up to 5 tuition bookmarks (Student)",
  "Direct tuition applications",
  "Basic profile & search filters",
] as const

const FEATURES_PRO = [
  "Unlimited tuition posts & bookmarks",
  "Golden PRO verification badge",
  "Priority listing in search & category filters",
  "Priority applicant notifications & reviews",
] as const

function PlanCard({
  title,
  badge,
  price,
  priceSuffix,
  features,
  cta,
  href,
  variant = "default",
  onClick,
}: {
  title: string
  badge?: string
  price: string
  priceSuffix?: string
  features: readonly string[]
  cta: React.ReactNode
  href: string
  onClick?: (e: React.MouseEvent) => void
  variant?: "default" | "recommended"
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm",
        variant === "recommended"
          ? "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
          : "transition-border hover:border-white/20"
      )}
    >
      {badge && (
        <span
          className={cn(
            "absolute top-0 right-0 mt-4 mr-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-gray-300",
            variant === "recommended"
              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
              : ""
          )}
        >
          {variant === "recommended" ? (
            <>
              <svg
                className="h-3 w-3 text-cyan-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              RECOMMENDED
            </>
          ) : (
            badge
          )}
        </span>
      )}

      <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>

      <p className="mb-8 text-sm text-gray-400">
        {title === "Starter Plan"
          ? "Perfect for students and tutors looking to test the platform."
          : "Unlimited reach, verified credential badges, and priority matching."}
      </p>

      <div className="mb-8 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-white">{price}</span>
        {priceSuffix && (
          <span className="text-sm font-medium text-gray-400">
            {priceSuffix}
          </span>
        )}
      </div>

      <ul className="mb-8 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <svg
              className="h-5 w-5 shrink-0 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>

            <span className="text-sm leading-relaxed text-gray-300">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link href={href} onClick={onClick} className="mt-auto w-full">
        <Button
          className={cn(
            "w-full",
            variant === "recommended"
              ? "bg-gradient-to-r from-cyan-500 via-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 transition-all hover:shadow-cyan-500/50"
              : "border border-white/10 bg-white/5 text-gray-300 transition-all hover:bg-white/10 hover:text-white"
          )}
        >
          {cta}
        </Button>
      </Link>
    </div>
  )
}

export default function Pricing() {
  const { data: session } = useSession()

  const handleUpgrade = (e: React.MouseEvent) => {
    if (session?.user?.plan === "pro") {
      e.preventDefault()
      toast.add({
        title: "Already a Pro Member",
        description: "You already have an active Pro subscription.",
      })
      return
    }
  }
  return (
    <section>
    <section className="relative w-full overflow-hidden py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-semibold text-cyan-400">
            PRICING
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Choose Your Plan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-400">
            Simple, transparent plans designed for committed students and
            ambitious academic tutors.
          </p>
        </div>

        <div className="grid w-full items-center gap-8 lg:mx-auto lg:max-w-5xl lg:grid-cols-2">
          <PlanCard
            title="Starter Plan"
            badge="Free Forever"
            price="$0"
            priceSuffix="/ month"
            features={FEATURES_STARTER}
            cta="Get Started Free"
            variant="default"
            href="/auth/sign-up"
          />

          <PlanCard
            title="MentorLagbe PRO"
            badge="Recommended"
            price="$15"
            priceSuffix="/ mo for Tutors   •   $10 / mo for Students"
            features={FEATURES_PRO}
            cta="Upgrade to Pro →"
            variant="recommended"
            href="/payment"
            onClick={handleUpgrade}
          />
        </div>
      </div>
    </section>
    </section>
  )
}
