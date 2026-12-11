"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080D19] px-5">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
          <AlertTriangle size={40} className="text-red-400" />
        </div>

        <h1 className="text-3xl font-bold text-white">
          Something Went Wrong!
        </h1>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          We're sorry, but something unexpected happened.
          Please try again or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            <RefreshCw size={17} />
            Try Again
          </button>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
          >
            <Home size={17} />
            Back to Home
          </Link>
        </div>

        <p className="mt-12 text-sm font-semibold text-slate-500">
          Mentor<span className="text-blue-400">Lagbe</span>
        </p>
      </div>
    </div>
  )
}