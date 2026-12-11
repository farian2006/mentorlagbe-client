"use client"

import {
  Calculator,
  Atom,
  Code2,
  Languages,
  FlaskConical,
  DollarSign,
} from "lucide-react"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  {
    name: "Mathematics",
    count: "120+ Tuitions",
    icon: Calculator,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    name: "Physics",
    count: "85+ Tuitions",
    icon: Atom,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    name: "Programming",
    count: "95+ Tuitions",
    icon: Code2,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    name: "IELTS",
    count: "60+ Tuitions",
    icon: Languages,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    name: "Chemistry",
    count: "70+ Tuitions",
    icon: FlaskConical,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
  {
    name: "Accounting",
    count: "45+ Tuitions",
    icon: DollarSign,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
] as const

export default function Features() {
  return (
    <section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span
              className={cn(
                "inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-medium tracking-wider text-cyan-400 uppercase"
              )}
            >
              Top Categories
            </span>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Popular Subjects
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-8">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <div
                  key={category.name}
                  className={cn(
                    "flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-6 text-center transition-all hover:border-cyan-500/50 hover:bg-white/10",
                    category.border
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-lg",
                      category.bg,
                      category.color
                    )}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="text-sm font-medium text-white">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500">{category.count}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </section>
  )
}
