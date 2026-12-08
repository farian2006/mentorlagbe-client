"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import {
  getApplication,
  updateApplicationStatus,
} from "@/lib/actions/applications"
import { toast } from "@/components/ui/toast"

type Status = "pending" | "approved" | "rejected"

type Application = {
  _id: string
  userId: string
  tutionId: string
  tutionTitle: string
  studentName: string
  studentEmail: string
  studentPhone: string
  preferredSchedule: string
  studentNote?: string
  status?: Status
}

const headers = [
  "Tuition Title",
  "Student Name",
  "Email",
  "Phone",
  "Preferred Schedule",
  "Note",
  "Status",
  "Action",
]

const statusStyles: Record<Status, string> = {
  pending: "border-orange-500/30 bg-orange-500/10 text-orange-500",
  approved: "border-green-500/30 bg-green-500/10 text-green-500",
  rejected: "border-red-500/30 bg-red-500/10 text-red-500",
}

export default function ManageApplicationsPage() {
  const { data: session } = authClient.useSession()
  const [apps, setApps] = useState<Application[]>([])
  const [loading, setLoading] = useState(!session?.user?.id)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    if (!session?.user?.id) return

    getApplication(session.user.id)
      .then((data: Application[]) => setApps(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [session?.user?.id])

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    if (!session) {
      toast.add({ title: "Please Sign In First" })
      router.push("/auth/sign-in")
      return
    }

    try {
      await updateApplicationStatus(id, status, session.user.id)

      setApps((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)))

      toast.add({
        title:
          status === "approved"
            ? "Application Approved"
            : "Application Rejected",
        description: `You ${status} this application`,
      })
    } catch (err) {
      toast.add({
        title: "Update Failed",
        description: err instanceof Error ? err.message : "Please try again",
      })
    }
  }

  if (loading) return <p className="p-6">Loading...</p>
  if (error) return <p className="p-6 text-red-600">{error}</p>

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Manage Applications</h1>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b">
            <tr>
              {headers.map((h) => (
                <th key={h} className="p-3 text-slate-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {apps.length === 0 && (
              <tr>
                <td colSpan={headers.length} className="p-6 text-center">
                  No applications yet
                </td>
              </tr>
            )}

            {apps.map((a) => (
              <tr key={a._id} className="border-b">
                <td className="p-3">{a.tutionTitle}</td>
                <td className="p-3">{a.studentName}</td>
                <td className="p-3">{a.studentEmail}</td>
                <td className="p-3">{a.studentPhone}</td>
                <td className="p-3">{a.preferredSchedule}</td>
                <td className="p-3">{a.studentNote || "-"}</td>
                <td className="p-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-sm font-semibold capitalize ${
                      statusStyles[a.status || "pending"]
                    }`}
                  >
                    {a.status || "pending"}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(a._id, "approved")}
                      disabled={a.status === "approved"}
                      className="cursor-pointer rounded bg-green-600 px-3 py-1 text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateStatus(a._id, "rejected")}
                      disabled={a.status === "rejected"}
                      className="cursor-pointer rounded bg-red-600 px-3 py-1 text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
