import TutionStatusSelect from "@/app/components/TutionStatusChange"
import { getTutions } from "@/lib/api/tutions"

export default async function TutionManagementPage() {
  const tutions = await getTutions()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Tution Post Management
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and review all tuition posts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total Posts</p>
          <h2 className="mt-2 text-2xl font-bold">{tutions.length}</h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Pending</p>
          <h2 className="mt-2 text-2xl font-bold text-amber-500">
            {
              tutions.filter((tution) => tution.approvalStatus === "pending")
                .length
            }
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Approved</p>
          <h2 className="mt-2 text-2xl font-bold text-emerald-500">
            {
              tutions.filter((tution) => tution.approvalStatus === "approved")
                .length
            }
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-5 py-4">Tutor Name</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Title</th>
                <th className="px-5 py-4">Subject</th>
                <th className="px-5 py-4">Class Level</th>
                <th className="px-5 py-4">Mode</th>
                <th className="px-5 py-4">Monthly Fee</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {tutions.length > 0 ? (
                tutions.map((tution) => (
                  <tr
                    key={tution._id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-5 py-4 font-medium">
                      {tution.tutorName || "-"}
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {tution.tutorEmail || "-"}
                    </td>

                    <td className="max-w-[200px] truncate px-5 py-4">
                      {tution.title || "-"}
                    </td>

                    <td className="px-5 py-4">{tution.subject || "-"}</td>

                    <td className="px-5 py-4">{tution.classLevel || "-"}</td>

                    <td className="px-5 py-4 capitalize">
                      {tution.mode || "-"}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {tution.monthlyFee != null
                        ? `৳${tution.monthlyFee.toLocaleString("en-BD")}`
                        : "-"}
                    </td>

                    <td className="px-5 py-4">
                      <TutionStatusSelect
                        _id={tution._id}
                        currentStatus={tution.approvalStatus || "pending"}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    No tution posts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
