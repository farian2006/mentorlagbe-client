"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { toast } from "@/components/ui/toast"
import { submitApplication } from "@/lib/actions/tutions"

type HiddenData = {
  tutionId: string
  teacherId: string
  tutionTitle: string
  subject: string
  monthlyFee: string
  tutorEmail: string
  status: "pending"
}

const fieldClass =
  "rounded-lg border border-white/5 bg-[#1a1a1d] text-gray-200 placeholder:text-gray-500 focus-visible:border-white/20 focus-visible:ring-0"

const Field = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-medium tracking-wider text-gray-400 uppercase">
      {label}
    </label>
    {children}
  </div>
)

export function ApplyForm({
  defaultName,
  defaultEmail,
  hidden,
}: {
  defaultName: string
  defaultEmail: string
  hidden: HiddenData
}) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const form = new FormData(e.currentTarget)
      const result = await submitApplication({
        ...hidden,
        studentName: String(form.get("studentName")),
        studentEmail: String(form.get("studentEmail")),
        preferredSchedule: String(form.get("preferredSchedule")),
        studentPhone: String(form.get("studentPhone")),
        studentNote: String(form.get("studentNote")),
      })

      console.log(result);

      setIsSubmitting(false)

      if (!result.ok) {
        toast.add({
          title: "Something Went Wrong",
          description: result.message || "",
        })
        return
      }

      toast.add({
        title: "Application Submitted Successfully",
        description: "",
      })
      router.push("/browse-tutions")
    } catch {
      setIsSubmitting(false)
      toast.add({
        title: "Something Went Wrong",
        description: "",
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-5 rounded-xl border border-white/5 bg-[#111] p-4 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Student name">
          <Input
            name="studentName"
            defaultValue={defaultName}
            required
            className={`h-11 ${fieldClass}`}
          />
        </Field>
        <Field label="Student email">
          <Input
            name="studentEmail"
            type="email"
            defaultValue={defaultEmail}
            required
            className={`h-11 ${fieldClass}`}
          />
        </Field>
        <Field label="Student phone">
          <Input
            name="studentPhone"
            type="tel"
            placeholder="01XXXXXXXXX"
            required
            className={`h-11 ${fieldClass}`}
          />
        </Field>
        <Field label="Preferred schedule">
          <Input
            name="preferredSchedule"
            placeholder="e.g. Sat, Mon, Wed · 5-6 PM"
            required
            className={`h-11 ${fieldClass}`}
          />
        </Field>
      </div>

      <Field label="Student note">
        <Textarea
          name="studentNote"
          rows={5}
          placeholder="Tell the tutor about the student's goals, weak areas, etc."
          className={fieldClass}
        />
      </Field>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full rounded-lg bg-white font-medium text-black hover:bg-gray-200 sm:w-auto sm:px-8"
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  )
}
