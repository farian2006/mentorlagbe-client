"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FEATURES_STARTER = [
  "Up to 2 tuition posts (Tutor)",
  "Up to 5 tuition bookmarks (Student)",
  "Direct tuition applications",
  "Basic profile & search filters",
] as const;

const FEATURES_PRO = [
  "Unlimited tuition posts & bookmarks",
  "Golden PRO verification badge",
  "Priority listing in search & category filters",
  "Priority applicant notifications & reviews",
] as const;

function PlanCard({
  title,
  badge,
  price,
  priceSuffix,
  features,
  cta,
  variant = "default",
}: {
  title: string;
  badge?: string;
  price: string;
  priceSuffix?: string;
  features: readonly string[];
  cta: React.ReactNode;
  variant?: "default" | "recommended";
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm",
        variant === "recommended"
          ? "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
          : "hover:border-white/20 transition-border",
      )}
    >
      {badge && (
        <span
          className={cn(
            "absolute top-0 right-0 mt-4 mr-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-gray-300",
            variant === "recommended"
              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
              : "",
          )}
        >
          {variant === "recommended" ? (
            <>
              <svg
                className="w-3 h-3 text-cyan-400"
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
        {priceSuffix && <span className="text-sm font-medium text-gray-400">{priceSuffix}</span>}
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <svg
              className="w-5 h-5 shrink-0 text-cyan-400"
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
            <span className="text-sm text-gray-300 leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        className={cn(
          "w-full",
          variant === "recommended"
            ? "bg-gradient-to-r from-cyan-500 via-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all"
            : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all",
        )}
      >
        {cta}
      </Button>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="relative w-full py-20 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-semibold text-cyan-400">
            PRICING
          </span>
          <h2 className="mt-6 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Simple, transparent plans designed for committed students and
            ambitious academic tutors.
          </p>
        </div>

        <div className="grid w-full gap-8 lg:grid-cols-2 lg:max-w-5xl lg:mx-auto items-center">
          <PlanCard
            title="Starter Plan"
            badge="Free Forever"
            price="$0"
            priceSuffix="/ month"
            features={FEATURES_STARTER}
            cta="Get Started Free"
            variant="default"
          />
          <PlanCard
            title="MentorLagbe PRO"
            badge="Recommended"
            price="$15"
            priceSuffix="/ mo for Tutors   •   $10 / mo for Students"
            features={FEATURES_PRO}
            cta="Upgrade to Pro →"
            variant="recommended"
          />
        </div>
      </div>
    </section>
  );
}
