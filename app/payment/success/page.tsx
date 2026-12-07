import { checkoutVerify } from "@/lib/actions/payments"
import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"
import Link from "next/link"
import { FaCheck } from "react-icons/fa"
import { FaCrown } from "react-icons/fa6"

export default async function CheckOutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  if (!session_id) {
   return redirect("/payment/failure?error=Missing%20session%20ID")
  }

  let session
  try {
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items", "payment_intent"],
    })
  } catch {
    return redirect(
      "/payment/failure?error=Unable%20to%20verify%20payment%20session"
    )
  }

  if (session.status === "open") {
    return redirect("/")
  }

  if (session.status === "complete" && session.payment_status === "paid") {
    let result
    try {
      result = await checkoutVerify(session_id)
    } catch {
      return redirect(
        "/payment/failure?error=Payment%20verification%20failed"
      )
    }

    if (!result?.success) {
      const message = result?.message || "Payment verification failed"
      return redirect(
        `/payment/failure?error=${encodeURIComponent(message)}`
      )
    }

    const { customer_email, metadata, payment_intent, payment_status } = session

    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080D19] px-4 py-16">
        <div className="w-full max-w-lg">
          <div className="rounded-3xl border border-white/10 bg-[#101827] p-6 shadow-2xl shadow-blue-950/20 sm:p-10">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-7">
                <div className="absolute inset-0 rounded-full bg-green-400/20 blur-2xl" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-green-400/30 bg-green-400/10">
                  <FaCheck className="text-4xl text-green-400" />
                </div>
              </div>

              <span className="mb-3 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-green-400 uppercase">
                Payment Successful
              </span>

              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                You&apos;re Now Pro!
              </h1>

              <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
                Thank you for choosing MentorLagbe. Your payment has been
                received successfully, and you&apos;re ready to enjoy your Pro
                membership.
              </p>

              <div className="mt-8 w-full rounded-2xl border border-blue-400/20 bg-blue-400/5 p-5 text-left">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15">
                    <FaCrown className="text-xl text-blue-400" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-white">
                      {metadata?.planName || "MentorLagbe Pro"}
                    </h2>
                    <p className="text-xs text-gray-400">Premium Membership</p>
                  </div>
                  <span className="ml-auto rounded-full bg-green-400/10 px-3 py-1 text-xs font-medium text-green-400">
                    Active
                  </span>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-400">Account Email</span>
                    <span className="text-right break-all text-white">
                      {customer_email}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-400">Payment Status</span>
                    <span className="font-medium text-green-400 capitalize">
                      {payment_status}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-400">Transaction ID</span>
                    <span className="max-w-[190px] truncate text-right text-white">
                      {typeof payment_intent === "string"
                        ? payment_intent
                        : payment_intent?.id || "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="flex flex-1 items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  Go to Homepage
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            Thank you for being part of MentorLagbe!
          </p>
        </div>
      </main>
    )
  }

  return redirect("/")
}
