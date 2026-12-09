"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Trash2 } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { deleteApplication } from "@/lib/actions/applications"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export function DeleteApplicationButton({
  id,
  userId,
}: {
  id: string
  userId: string
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const result = await deleteApplication(id, userId)

      if (!result.ok) {
        toast.add({
          title: "Delete Failed",
          description: result.message || "",
        })
        setOpen(false)
        return
      }

      toast.add({ title: "Application Deleted", description: "" })
      setOpen(false)
      router.refresh()
    } catch {
      toast.add({ title: "Something Went Wrong", description: "" })
      setOpen(false)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Delete application"
        title="Delete application"
        className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-red-500/20 text-red-500 transition-colors hover:bg-red-500/10"
      >
        <Trash2 className="size-4" />
      </button>

      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          if (!isDeleting) setOpen(next) // block closing mid-delete
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this application?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove your application. This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" /> Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
