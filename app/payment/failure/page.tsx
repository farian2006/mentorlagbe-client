import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function PaymentFailurePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  const message =
    error || "Payment could not be completed. Please try again."

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080D19] px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="rounded-3xl border border-white/10 bg-[#101827] p-6 shadow-2xl shadow-blue-950/20 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-7">
              <div className="absolute inset-0 rounded-full bg-red-500/20 blur-2xl" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
                <svg
                  className="text-4xl text-red-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            <span className="mb-3 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-red-400 uppercase">
              Payment Failed
            </span>

            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              We couldn&apos;t process your payment
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              {message}
            </p>

            <div className="mt-8 w-full rounded-2xl border border-red-500/20 bg-red-500/5 p-5 text-left">
              <p className="text-sm text-gray-300">
                No charges were made to your account. You can try again or
                contact support if the issue persists.
              </p>
            </div>

            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
              <Button
             
                className="flex-1 items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-semibold text-white hover:shadow-cyan-500/30"
              >
                <Link href="/pricing">Try Again</Link>
              </Button>
              <Link
                href="/"
                className="flex-1 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-gray-300 transition hover:bg-white/10"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          © 2026 MentorLagbe. All rights reserved.
        </p>
      </div>
    </main>
  )
}
