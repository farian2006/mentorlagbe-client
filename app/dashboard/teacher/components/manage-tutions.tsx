"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DeleteTutionDialogue } from "./DeleteTutionDialogue"

type TutionStatus = "Approved" | "Pending"

export interface TutionRow {
  id: string
  title: string
  subject: string
  mode: string
  fee: string
  status: TutionStatus
}

type ManageTutionTableProps = {
  tutions: TutionRow[]
  loadError: string | null
}

const statusBadgeClasses = (status: TutionStatus) =>
  cn(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
    status === "Approved"
      ? "border-green-500/20 bg-green-500/10 text-green-600"
      : "border-amber-500/20 bg-amber-500/10 text-amber-600"
  )

const headClasses =
  "pb-3 pr-4 text-xs uppercase tracking-wider font-semibold text-muted-foreground whitespace-nowrap"

function RowActions({ tution }: { tution: TutionRow }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex items-center gap-2">
      <Button variant="default" size="sm" className="h-8 px-3">
        Update
      </Button>
      <Button variant="destructive" size="sm" onClick={() => setOpen(true)}>
        Delete
      </Button>
      <DeleteTutionDialogue
        tution={tution}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  )
}

export function ManageTutions({ tutions, loadError }: ManageTutionTableProps) {
  if (loadError) {
    return (
      <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
        <p className="text-sm text-destructive">{loadError}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
        <ul className="space-y-3 md:hidden">
          {tutions.map((tution) => (
            <li
              key={tution.id}
              className="space-y-3 rounded-lg border bg-background p-4"
            >
              <div className="item-start flex justify-between gap-3">
                <h3 className="leading-snug font-medium">{tution.title}</h3>
                <span className={statusBadgeClasses(tution.status)}>
                  {tution.status}
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div>
                  <dt className="text-xs tracking-wider text-muted-foreground uppercase">
                    Subject
                  </dt>
                  <dd>{tution.subject}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wider text-muted-foreground uppercase">
                    Mode
                  </dt>
                  <dd>{tution.mode}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs tracking-wider text-muted-foreground uppercase">
                    Fee
                  </dt>
                  <dd>{tution.fee}</dd>
                </div>
              </dl>
            </li>
          ))}
          {tutions.length === 0 && (
            <li className="space-y-3 rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">No tutions found.</p>
            </li>
          )}
        </ul>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className={headClasses}>Title</th>
                <th className={headClasses}>Subject</th>
                <th className={headClasses}>Mode</th>
                <th className={headClasses}>Fee</th>
                <th className={headClasses}>Status</th>
                <th className={cn(headClasses, "pr-0 text-right")}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutions.map((tution) => (
                <tr key={tution.id} className="group border-b last:border-0">
                  <td className="py-4 pr-4 font-medium">{tution.title}</td>
                  <td className="py-4 pr-4">{tution.subject}</td>
                  <td className="py-4 pr-4">{tution.mode}</td>
                  <td className="py-4 pr-4 whitespace-nowrap">{tution.fee}</td>
                  <td className="py-4 pr-4">
                    <span className={statusBadgeClasses(tution.status)}>
                      {tution.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end">
                      <RowActions tution={tution} />
                    </div>
                  </td>
                </tr>
              ))}
              {tutions.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-4 text-center text-muted-foreground"
                  >
                    No tutions found.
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
