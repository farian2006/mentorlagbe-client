"use client"
import Link from "next/link"
import { Home, SearchX } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080D19] px-5 py-12">
      <div className="w-full max-w-xl text-center">
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-3xl border border-blue-500/20 bg-blue-500/10">
          <SearchX size={52} className="text-blue-400" />
          <span className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 text-white">
            !
          </span>
        </div>

        <h1 className="text-8xl font-extrabold tracking-tight text-white sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
          Oops! Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          Looks like you've taken a wrong turn! The page you're looking for
          doesn't exist or may have been moved. Let's get you back on track.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>

        <div className="mt-14 border-t border-slate-800 pt-6">
          <p className="text-sm font-semibold tracking-wide text-slate-500">
            Mentor<span className="text-blue-400">Lagbe</span>
          </p>
          <p className="mt-2 text-xs text-slate-600">
            Connecting Students with the Right Mentors.
          </p>
        </div>
      </div>
    </div>
  )
}
