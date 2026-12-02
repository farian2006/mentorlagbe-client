"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STATS = [
  {
    icon: (
      <svg
        className="w-6 h-6 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    value: "1,200+",
    label: "Expert Mentors",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    value: "50K+",
    label: "Mentorship Sessions",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    value: "200+",
    label: "Skills & Topics",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    value: "99%",
    label: "Success Rate",
  },
] as const;

const TRENDING_FIELDS = [
  "Software Engineering",
  "UI/UX Design",
  "Product Management",
  "Data Science",
  "Entrepreneurship",
] as const;

function StatCard({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur-sm sm:px-6",
        "hover:border-cyan-500/50 transition-colors"
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
        {icon}
      </div>
      <div className="text-xl font-bold text-cyan-400 sm:text-2xl">{value}</div>
      <span className="text-xs text-gray-400 sm:text-sm">{label}</span>
    </div>
  );
}

export default function Banner() {
  return (
    <section
      className="relative flex min-h-[600px] w-full flex-col overflow-hidden bg-cover bg-center bg-no-repeat lg:min-h-[700px]"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top badge */}
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-[10px] font-medium text-cyan-400 sm:mb-8 sm:px-4 sm:text-xs">
          <span
            className="flex h-2 w-2 rounded-full bg-yellow-400 animate-pulse"
            aria-hidden="true"
          />
          CONNECTING EXPERTS & SEEKERS
        </div>

        {/* Heading */}
        <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:mb-6 sm:text-5xl lg:text-6xl">
          Find Your Perfect <span className="text-cyan-400">Mentor</span> Today
        </h1>

        {/* Subheading */}
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-gray-300 sm:mb-10 sm:text-lg lg:text-xl">
          MentorLagbe connects you with industry experts and experienced mentors.
          Gain the guidance, skills, and insights you need to accelerate your
          career&mdash;faster.
        </p>

        {/* Trending fields pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="w-full text-xs font-semibold uppercase tracking-wider text-gray-500 sm:w-auto">
            Trending Fields
          </span>
          {TRENDING_FIELDS.map((field) => (
            <span
              key={field}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400 sm:px-4"
            >
              {field}
            </span>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-2 gap-3 px-4 pb-8 pt-4 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}