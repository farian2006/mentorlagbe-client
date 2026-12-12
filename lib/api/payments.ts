import { authFetch } from "../core/server"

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
  const api = `${BASE_URL}/payments`
  const res = await authFetch(api)

  if (!res.ok) {
    throw new Error("Failed to fetch transactions")
  }

  return res.json()
}
