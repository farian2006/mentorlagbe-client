"use client"
import { Trash2Icon } from "lucide-react"
import { toast } from "@/components/ui/toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { deleteTution } from "@/lib/actions/tutions"
import { TutionRow } from "./manage-tutions"

export function DeleteTutionDialogue({
  tution,
  open: openProp,
  onOpenChange,
}: {
  tution: TutionRow
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const router = useRouter()
  const [internalOpen, setInternalOpen] = useState(false)
  const open = openProp ?? internalOpen
  const setOpen = (next: boolean) => {
    if (onOpenChange) {
      onOpenChange(next)
    } else {
      setInternalOpen(next)
    }
  }
  const handleDelete = async () => {
    try {
      console.log("Deleting tution with id:", tution.id)
      const res = await deleteTution(tution.id)
      console.log("Delete response:", res)
      const deleted = res?.deletedCount || res?.success
      if (deleted) {
        setOpen(false)
        toast.add({
          title: "Tution Deleted",
          description: "This Tution Has Been Permanently Deleted",
        })
        router.refresh()
      } else {
        toast.add({
          title: "Delete Failed",
          description: "Could not delete this tution. Please try again.",
        })
      }
    } catch (err) {
      console.error("Delete error:", err)
      toast.add({
        title: "Delete Failed",
        description: "Could not delete this tution. Please try again.",
      })
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete Tution?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-extrabold text-red-600">
              Remember this will permanently delete this Tution from the portal !
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} variant="destructive">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}