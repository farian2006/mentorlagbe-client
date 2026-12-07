import { redirect } from "next/navigation"

import { Button } from "@/components/ui/button"
import { getSession } from "@/lib/core/server"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ArrowLeft,
  Check,
  CreditCard,
  Link,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { toast } from "@/components/ui/toast"

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string; currency?: string }>
}) {
  const session = await getSession()

  if (session?.user?.plan === "pro") {
    redirect("/pricing")
    toast.add({
      title: "Already a Pro Member",
      description: "You already have an active Pro subscription.",
    })
  }

  const { canceled } = await searchParams

  if (canceled) {
    console.log(
      "Order canceled -- continue to shop around and check out when you're ready."
    )
  }

  // const handlePay = () => {
  //   // TODO: Replace with Stripe Checkout redirect once Stripe is integrated
  //   redirect("/payment/stripe-checkout")
  // }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080D18] px-4 py-12 text-white">
      <div className="pointer-events-none absolute top-10 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <header className="mb-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>

            <span className="text-xl font-bold tracking-tight">
              Mentor<span className="text-cyan-400">Lagbe</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs font-medium text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Secure Checkout
          </div>
        </header>

        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 text-xs font-semibold text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            UPGRADE YOUR EXPERIENCE
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Get More With{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              MentorLagbe PRO
            </span>
          </h1>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-5">
          <Card className="overflow-hidden border-white/10 bg-[#111A2B]/90 text-white shadow-2xl shadow-black/30 md:col-span-3">
            <CardHeader className="border-b border-white/5 p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                  Your Subscription
                </span>

                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-bold tracking-wide text-cyan-400">
                  PRO PLAN
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 ring-1 ring-cyan-400/20">
                  <Sparkles className="h-7 w-7 text-cyan-400" />
                </div>

                <div>
                  <CardTitle className="text-2xl font-bold">
                    MentorLagbe PRO
                  </CardTitle>
                  <CardDescription className="mt-1 text-gray-400">
                    Everything you need to grow faster.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-6 sm:p-8">
              <div>
                <h3 className="mb-4 text-sm font-semibold text-white">
                  What's included
                </h3>

                <div className="space-y-4">
                  {["Unlimited tuition posts & apply"].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/10">
                        <Check className="h-3 w-3 text-cyan-400" />
                      </div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-cyan-500/10 bg-cyan-500/5 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Secure and reliable
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400">
                      Your payment is processed securely. Your subscription
                      details remain accessible through your account.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="h-fit overflow-hidden border-cyan-500/20 bg-[#111A2B]/90 text-white shadow-2xl shadow-cyan-950/20 md:col-span-2">
            <CardHeader className="p-6 sm:p-7">
              <CardTitle className="text-lg font-bold">Order Summary</CardTitle>
              <CardDescription className="text-gray-400">
                Review your subscription before proceeding.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 px-6 sm:px-7">
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <p className="text-sm font-medium text-gray-300">
                  MentorLagbe PRO
                </p>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">
                    $15
                  </span>
                  <span className="text-sm text-gray-400">USD</span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Plan</span>
                  <span className="text-white">PRO</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Billing cycle</span>
                  <span className="text-white">LifeTime</span>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">
                      Total amount
                    </span>
                    <span className="text-xl font-bold text-cyan-400">
                      $15.00
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4 px-6 pb-6 sm:px-7 sm:pb-7">
              <form action="/api/checkout_sessions" method="POST">
                <section>
                  <Button
                    type="submit"
                    className="h-12 w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] hover:shadow-cyan-500/30"
                  >
                    <CreditCard className="mr-2 h-4 w-4" />
                    Proceed to Payment
                  </Button>
                </section>
              </form>

              <p className="flex items-center gap-2 text-cyan-300">
                <LockKeyhole className="h-3.5 w-3.5" />
                Powered By Stripe
              </p>

              <Link
                href="/pricing"
                className="flex items-center gap-2 text-xs text-gray-400 transition-colors hover:text-cyan-400"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to pricing
              </Link>
            </CardFooter>
          </Card>
        </div>

        <footer className="mt-10 text-center text-xs text-gray-600">
          © 2026 MentorLagbe. All rights reserved.
        </footer>
      </div>
    </main>
  )
}
