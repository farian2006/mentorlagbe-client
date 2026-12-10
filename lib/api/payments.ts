const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export type Payment = {
  _id?: string
  userName?: string
  userEmail?: string
  role?: string
  planName?: string
  amount?: number
  transactionId?: string
  paymentDate?: string
}

export const getPayments = async (): Promise<Payment[]> => {
  const res = await fetch(`${BASE_URL}/payments`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch transactions")
  }

  return res.json()
}
