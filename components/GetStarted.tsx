"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function GetStarted() {
  return (
    <section className="relative w-full py-20 lg:py-32 overflow-hidden">
      <div
        className={cn(
          "relative mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-12 md:p-16 backdrop-blur-sm text-center",
          "shadow-[0_0_40px_rgba(6,182,212,0.10)]",
        )}
      >
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-[10px] font-semibold text-cyan-400"
        >
          GET STARTED TODAY
        </span>

        <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Ready to Start Your Learning Journey?
        </h2>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Join thousands of learners and educators across Bangladesh. Post
          tuitions, discover top academic mentors, and take the next step
          toward your goals.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/auth/sign-up"
            className="group relative"
          >
            <Button
              className={cn(
                "w-full sm:w-auto px-8",
                "bg-gradient-to-r from-cyan-500 via-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all",
              )}
            >
              Join as Student{" "}
              <svg
                className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>
          </Link>

          <Link href="/auth/sign-up" className="group relative">
            <Button
              variant="outline"
              className={cn(
                "w-full sm:w-auto px-8",
                "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all",
              )}
            >
              Join as Tutor
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
