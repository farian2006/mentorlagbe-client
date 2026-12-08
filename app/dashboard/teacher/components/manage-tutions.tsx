"use client"
import { startTransition, useCallback, useOptimistic, useState } from "react"
import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { DeleteTutionDialogue } from "./DeleteTutionDialogue"
import UpdateTutionDialogue from "./UpdateTutionDialogue"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ellipsis } from "lucide-react"
import { toggleTutionStatus } from "@/lib/actions/tutions"
import Link from "next/link"
import { useRouter } from "next/navigation"

type TutionStatus = "Approved" | "Pending"

export interface TutionRow {
  id: string
  title: string
  subject: string
  mode: string
  fee: string
  level: string
  location: string
  daysPerWeek: string
  status: TutionStatus
  isActive: boolean
  postId: string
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

const toggleBadgeClasses = (isActive: boolean) =>
  cn(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
    isActive
      ? "border-green-500/20 bg-green-500/10 text-green-600"
      : "border-amber-500/20 bg-amber-500/10 text-amber-600"
  )

const headClasses =
  "pb-3 pr-4 text-xs uppercase tracking-wider font-semibold text-muted-foreground whitespace-nowrap"

function RowActions({ tution }: { tution: TutionRow }) {
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [updateOpen, setUpdateOpen] = useState(false)

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="default"
        size="sm"
        className="h-8 px-3"
        onClick={() => setUpdateOpen(true)}
      >
        Update
      </Button>
      <Button
        variant="destructive"
        size="sm"
        onClick={() => setDeleteOpen(true)}
      >
        Delete
      </Button>
      <UpdateTutionDialogue
        tution={tution}
        open={updateOpen}
        onOpenChange={setUpdateOpen}
      />
      <DeleteTutionDialogue
        tution={tution}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
    </div>
  )
}

export function ManageTutions({ tutions, loadError }: ManageTutionTableProps) {
  const router = useRouter()
  const [tutionList, setOptimisticActive] = useOptimistic(
    tutions,
    (state, update: { id: string; isActive: boolean }) =>
      state.map((t) =>
        t.id === update.id ? { ...t, isActive: update.isActive } : t
      )
  )

  const handleToggle = useCallback(
    (tution: TutionRow) => {
      const nextIsActive = !tution.isActive
      startTransition(async () => {
        setOptimisticActive({ id: tution.id, isActive: nextIsActive })
        try {
          const res: any = await toggleTutionStatus(tution.id, nextIsActive)
          if (res && res.success === false) throw new Error(res.error)
          toast.add({
            title: "Status Updated",
            description: `Tution is now ${nextIsActive ? "Active" : "Closed"}`,
          })
        } catch (err) {
          console.error("Toggle error:", err)
          toast.add({
            title: "Error",
            description: "Failed to update tution status.",
          })
        }
      })
    },
    [setOptimisticActive]
  )

  const handleViewTutionDetails = (tutionId: string) => {
    router.push(`/browse-tutions/${tutionId}`)
  }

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
          {tutionList.map((tution, index) => (
            <li
              key={`${tution.id}-${index}`}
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
                <div className="col-span-2">
                  <dt className="text-xs tracking-wider text-muted-foreground uppercase">
                    Status
                  </dt>
                  <dd>
                    <span className={toggleBadgeClasses(tution.isActive)}>
                      {tution.isActive ? "Active" : "Closed"}
                    </span>
                  </dd>
                </div>
              </dl>
            </li>
          ))}
          {tutionList.length === 0 && (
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
                <th className={headClasses}>Post Status</th>
                <th className={headClasses}>Tution Status</th>
                <th className={cn(headClasses, "pr-0 text-right")}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutionList.map((tution, index) => (
                <tr
                  key={`${tution.id}-${index}`}
                  className="group border-b last:border-0"
                >
                  <td className="py-4 pr-4 font-medium">{tution.title}</td>
                  <td className="py-4 pr-4">{tution.subject}</td>
                  <td className="py-4 pr-4">{tution.mode}</td>
                  <td className="py-4 pr-4 whitespace-nowrap">{tution.fee}</td>
                  <td className="py-4 pr-4">
                    <span className={statusBadgeClasses(tution.status)}>
                      {tution.status}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-center">
                    <Button
                      variant={tution.isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleToggle(tution)}
                      className={cn(
                        "h-7 px-3 text-xs transition-colors",
                        tution.isActive
                          ? "border-green-500 bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white"
                          : "border-amber-500 bg-amber-500/10 text-amber-600 hover:bg-amber-500 hover:text-white"
                      )}
                    >
                      {tution.isActive ? "Active" : "Closed"}
                    </Button>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <RowActions tution={tution} />
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`More actions for ${tution.title}`}
                              className="text-muted-foreground"
                            >
                              <Ellipsis className="size-4" />
                            </Button>
                          }
                        />
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>
                              Tution Actions
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <Link href="/dashboard/teacher/applications">
                              <DropdownMenuItem>
                                View Applications
                              </DropdownMenuItem>
                            </Link>
                            <DropdownMenuItem
                              className="cursor-pointer"
                              onClick={() =>
                                handleViewTutionDetails(
                                  tution.id ?? tution.postId
                                )
                              }
                            >
                              View Details
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
              {tutionList.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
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
