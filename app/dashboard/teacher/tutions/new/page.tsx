"use client"

import { useCallback, useId, useState } from "react"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, Option } from "@/components/ui/select"
import { RadioGroup } from "@base-ui/react/radio-group"
import { Radio } from "@base-ui/react/radio"
import {
  CLASS_LEVELS,
  MODES,
  TuitionFormData,
  TuitionPost,
  ClassLevel,
  TuitionMode,
  initialTuitionFormData,
} from "@/lib/tuition"
import { cn } from "cn"
import { Mail, MapPin, Upload } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { createTution, uploadBanner } from "@/lib/actions/tutions"
import { useRouter } from "next/navigation"
import Image from "next/image"

type FormField = {
  name: keyof Omit<TuitionFormData, "banner" | "mode" | "classLevel">
  label: string
  type: "text" | "email" | "number"
  required?: boolean
  icon?: React.ElementType
}

const BASIC_INFO_FIELDS: FormField[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "subject", label: "Subject", type: "text", required: true },
]

const TUTOR_PRICING_FIELDS: FormField[] = [
  { name: "tutorName", label: "Tutor Name", type: "text", required: true },
  {
    name: "tutorEmail",
    label: "Tutor Email",
    type: "email",
    required: true,
    icon: Mail,
  },
  {
    name: "location",
    label: "Location",
    type: "text",
    required: true,
    icon: MapPin,
  },
  { name: "monthlyFee", label: "Monthly Fee", type: "number", required: true },
  { name: "daysPerWeek", label: "Days / Week", type: "number", required: true },
]

export type RawFormData = Omit<TuitionFormData, "mode" | "classLevel"> & {
  mode: string
  classLevel: string
}

const NewTutionPage = () => {
  const { data: session } = useSession()
  const teacherId = session?.user?.id ?? ""
  const classLevelId = useId()
  const descriptionId = useId()
  const bannerId = useId()
  const router = useRouter()

  const [form, setForm] = useState<RawFormData>({
    ...initialTuitionFormData,
    mode: initialTuitionFormData.mode,
    classLevel: initialTuitionFormData.classLevel,
  })

  const [bannerFile, setBannerFile] = useState<File | null>(null)
  const [bannerPreview, setBannerPreview] = useState<string | null>(null)
  const [isUploadingBanner, setIsUploadingBanner] = useState(false)

  const setField = useCallback(
    <K extends keyof RawFormData>(name: K, value: RawFormData[K]) => {
      setForm((prev) => ({ ...prev, [name]: value }))
    },
    []
  )

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault()

      const post: TuitionPost = {
        title: form.title,
        subject: form.subject,
        classLevel: form.classLevel as ClassLevel,
        mode: form.mode as TuitionMode,
        location: form.location,
        monthlyFee: form.monthlyFee,
        daysPerWeek: form.daysPerWeek,
        tutorName: form.tutorName,
        tutorEmail: form.tutorEmail,
        description: form.description,
        approvalStatus: "pending",
        postId: teacherId,
        isActive: false,
      }

      if (!teacherId) {
        toast.add({
          title: "Sign In To Post Tution",
          description:
            "You need to be signed in to post a tution. Please sign in and try again.",
        })
        return
      }

      try {
        setIsUploadingBanner(true)
        let bannerUrl: string | undefined
        console.log(bannerFile);
        if (bannerFile) {
          bannerUrl = await uploadBanner(bannerFile)
        }

        const postWithBanner: TuitionPost = {
          ...post,
          banner: bannerUrl,
        }
        await createTution(postWithBanner)
        toast.add({
          title: "Tution Posted Successfully",
          description: "Your tution has been posted successfully.",
        })
        router.push("/dashboard/teacher/tutions")
        router.refresh()
      } catch (err) {
        console.error("Failed to post tution:", err)
        toast.add({
          title: "Error Posting Tution",
          description:
            "There was an error posting your tution. Please try again.",
        })
      } finally {
        setIsUploadingBanner(false)
      }
    },
    [form, teacherId,bannerFile]
  )

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#1a2f4d_0%,#0f1d33_45%,#050a14_100%)] px-4">
      <div className="w-full max-w-4xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 py-6 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Post a New Tution
              </h1>
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                Fill in the tution specifications to attract qualified students
                across our platform.
              </p>
            </div>
            <Button
              form="tution-form"
              type="submit"
              size="lg"
              className="hidden shrink-0 sm:inline-flex"
            >
              Publish Tution
            </Button>
          </div>

          <form
            id="tution-form"
            onSubmit={handleSubmit}
            className="space-y-5 sm:space-y-6"
          >
            <section className="rounded-xl border p-4 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  1
                </span>
                <div>
                  <h2 className="text-base leading-none font-semibold">
                    Basic Information
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    The essentials students look at first.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {BASIC_INFO_FIELDS.map((field) => (
                  <FormField
                    key={field.name}
                    label={field.label}
                    required={field.required}
                    id={field.name}
                  >
                    <Input
                      id={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={(event) =>
                        setField(
                          field.name,
                          event.target.value as RawFormData[typeof field.name]
                        )
                      }
                      required={field.required}
                      className="h-10 w-full"
                    />
                  </FormField>
                ))}

                <FormField label="Class Level" required id={classLevelId}>
                  <Select
                    id={classLevelId}
                    value={form.classLevel}
                    onChange={(event) =>
                      setField("classLevel", event.target.value)
                    }
                    required
                  >
                    <Option value="" disabled>
                      Select class level
                    </Option>
                    {CLASS_LEVELS.map((level) => (
                      <Option key={level} value={level}>
                        {level}
                      </Option>
                    ))}
                  </Select>
                </FormField>

                <div className="sm:col-span-2 lg:col-span-3">
                  <FormField label="Mode" required id="mode-field">
                    <RadioGroup
                      value={form.mode}
                      onValueChange={(value) => setField("mode", value)}
                      required
                    >
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {MODES.map((mode) => (
                          <Radio.Root
                            key={mode.value}
                            value={mode.value}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                              form.mode === mode.value
                                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                                : "border-input bg-background text-muted-foreground hover:border-primary/40 hover:bg-muted"
                            )}
                          >
                            <Radio.Indicator className="size-4 shrink-0" />
                            <span className="capitalize">{mode.label}</span>
                          </Radio.Root>
                        ))}
                      </div>
                    </RadioGroup>
                  </FormField>
                </div>
              </div>
            </section>

            <section className="rounded-xl border p-4 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  2
                </span>
                <div>
                  <h2 className="text-base leading-none font-semibold">
                    Tutor &amp; Pricing
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Who is teaching and what it costs.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {TUTOR_PRICING_FIELDS.map((field) => (
                  <FormField
                    key={field.name}
                    label={field.label}
                    required={field.required}
                    id={field.name}
                  >
                    <div className="relative">
                      {field.icon && (
                        <field.icon
                          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                      <Input
                        id={field.name}
                        type={field.type}
                        placeholder={field.label}
                        value={form[field.name]}
                        onChange={(event) =>
                          setField(
                            field.name,
                            event.target.value as RawFormData[typeof field.name]
                          )
                        }
                        required={field.required}
                        className={cn("h-10 w-full", field.icon && "pl-9")}
                      />
                    </div>
                  </FormField>
                ))}
              </div>
            </section>

            <section className="rounded-xl border p-4 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  3
                </span>
                <div>
                  <h2 className="text-base leading-none font-semibold">
                    Details
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Describe the tution and add a banner.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
                <FormField label="Description" required id="description-field">
                  <textarea
                    id={descriptionId}
                    value={form.description}
                    onChange={(event) =>
                      setField("description", event.target.value)
                    }
                    required
                    className="min-h-[160px] w-full resize-y rounded-lg border border-input bg-transparent px-3 py-2.5 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80"
                    rows={4}
                  />
                </FormField>

                <FormField label="Banner" id={bannerId}>
                  {bannerPreview ? (
                    <div
                      className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground transition-colors"
                    >
                      <Image
                        src={bannerPreview}
                        alt="Banner preview"
                        width={100}
                        height={100}
                        className="max-w-full max-h-[160px] object-contain rounded-lg"
                      />
                      <p className="font-medium text-foreground">
                        Banner selected
                      </p>
                      {isUploadingBanner && (
                        <p className="text-xs text-primary animate-pulse">
                          Uploading...
                        </p>
                      )}
                    </div>
                  ) : (
                    <label
                      htmlFor={`${bannerId}-input`}
                      className="flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 hover:border-primary/50 hover:bg-muted/60 disabled:cursor-not-allowed"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full bg-background shadow-sm ring-1 ring-border">
                        <Upload className="size-5" aria-hidden="true" />
                      </span>
                      <p className="font-medium text-foreground">
                        Upload a banner image
                      </p>
                      <p className="text-xs">
                        Click to browse · PNG, JPG or WebP
                      </p>
                      <input
                        id={`${bannerId}-input`}
                        type="file"
                        accept="image/*"
                        onChange={(event) => {
                          const file = event.target.files?.[0] ?? null
                          setBannerFile(file)
                          if (file) {
                            setBannerPreview(URL.createObjectURL(file))
                          }
                        }}
                        className="sr-only"
                        disabled={isUploadingBanner}
                      />
                    </label>
                  )}
                </FormField>
              </div>
            </section>
          </form>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 p-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:hidden">
          <Button form="tution-form" type="submit" size="lg" className="w-full">
            Publish Tution
          </Button>
        </div>
      </div>
    </div>
  )
}

function FormField({
  label,
  required,
  id,
  children,
}: {
  label: string
  required?: boolean
  id: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
    </div>
  )
}

export default NewTutionPage
