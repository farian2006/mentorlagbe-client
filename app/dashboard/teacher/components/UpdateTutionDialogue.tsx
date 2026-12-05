"use client"

import { useCallback, useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"
import { updateTution } from "@/lib/actions/tutions"
import type { TutionRow } from "./manage-tutions"

interface UpdateTutionDialogueProps {
  tution: TutionRow
  open: boolean
  onOpenChange: (open: boolean) => void
}

const toNumeric = (value: string | number | null | undefined) =>
  String(value ?? "").replace(/[^\d.]/g, "")

const buildForm = (t: TutionRow) => ({
  title: t.title ?? "",
  subject: t.subject ?? "",
  mode: t.mode ?? "",
  fee: toNumeric(t.fee),
  level: t.level ?? "",
  location: t.location ?? "",
  daysPerWeek: t.daysPerWeek ?? "",
})

export default function UpdateTutionDialogue({
  tution,
  open,
  onOpenChange,
}: UpdateTutionDialogueProps) {
  const router = useRouter()
  const [form, setForm] = useState(() => buildForm(tution))
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (open) setForm(buildForm(tution))
  }, [open, tution])

  const setField =
    (field: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault()
      setIsSubmitting(true)
      try {
        const res: any = await updateTution(tution.id, { ...form })

        if (res && res.success === false) {
          throw new Error(res.error ?? "Update failed")
        }

        toast.add({
          title: "Tution Updated",
          description: "Your tution details have been updated successfully.",
        })
        onOpenChange(false)
        router.refresh()
      } catch (err) {
        console.error("Update error:", err)
        toast.add({
          title: "Error",
          description: "Failed to update tution details.",
        })
      } finally {
        setIsSubmitting(false)
      }
    },
    [tution.id, form, onOpenChange, router]
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange} key={tution.id}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Update Tution</DialogTitle>
          <DialogDescription>Edit the tution details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="update-title">Title</Label>
            <Input
              id="update-title"
              value={form.title}
              onChange={setField("title")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-subject">Subject</Label>
            <Input
              id="update-subject"
              value={form.subject}
              onChange={setField("subject")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-mode">Mode</Label>
            <Input
              id="update-mode"
              value={form.mode}
              onChange={setField("mode")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-fee">Monthly Fee</Label>
            <Input
              id="update-fee"
              type="number"
              min="0"
              value={form.fee}
              onChange={setField("fee")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-level">Level</Label>
            <Input
              id="update-level"
              value={form.level}
              onChange={setField("level")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-location">Location</Label>
            <Input
              id="update-location"
              value={form.location}
              onChange={setField("location")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-days-per-week">Days Per Week</Label>
            <Input
              id="update-days-per-week"
              value={form.daysPerWeek}
              onChange={setField("daysPerWeek")}
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="w-auto">
              {isSubmitting ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
