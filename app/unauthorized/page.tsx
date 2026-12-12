import Link from "next/link"
import { ShieldAlert, ArrowLeft, Home, LockKeyhole } from "lucide-react"

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080D18] px-4 py-12">
      <div className="w-full max-w-lg text-center">
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10">
          <div className="absolute inset-2 rounded-full border border-blue-400/10" />
          <ShieldAlert className="h-14 w-14 text-blue-400" />
          <div className="absolute -top-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#080D18] bg-red-500">
            <LockKeyhole className="h-4 w-4 text-white" />
          </div>
        </div>

        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-blue-400 uppercase">
          Access Denied
        </p>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          403
          <span className="text-blue-500"> Forbidden</span>
        </h1>

        <h2 className="mb-3 text-xl font-semibold text-gray-200">
          You Are Not Authorized!
        </h2>

        <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
          Sorry, you don't have permission to access this page. This area is
          restricted to authorized users only. Please contact the administrator
          if you believe this is a mistake.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Home className="h-4 w-4" />
            Back To Home
          </Link>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6">
          <p className="text-xs text-gray-500">
            © 2026 MentorLagbe. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  )
}
