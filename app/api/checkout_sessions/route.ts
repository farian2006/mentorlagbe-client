import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { stripe } from "@/lib/stripe"
import { getSession } from "@/lib/core/server"

export async function POST() {
  const useSession = await getSession()
  try {
    const headersList = await headers()
    const origin = headersList.get("origin")

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: "price_1Uk22uBJeqIhQnSlHvDKYVgW",
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: useSession?.user.email,
      metadata: {
        userId: useSession?.user.id ?? "",
        userName: useSession?.user.name ?? "",
        userEmail: useSession?.user.email ?? "",
        userRole: useSession?.user.role ?? "",
        planName: "MentorLagbe Pro",
      },
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      integration_identifier: "mentorLagbe-pro-plan",
    })
    return NextResponse.redirect(session.url as string, 303)
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err))
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
