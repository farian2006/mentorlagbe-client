import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getTutionById } from "@/lib/actions/tutions"
import Image from "next/image"
import { MapPin, CalendarDays, Wifi, Building2, Briefcase } from "lucide-react"
import { ApplyButton } from "@/components/apply-button"

type TutionDetailsPageProps = {
  params: Promise<{ id: string }>
}

const InfoStat = ({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: React.ElementType
}) => {
  const Icon = icon
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Icon className="size-4 text-gray-400" />
        <span className="text-xs font-medium tracking-wider text-gray-400 uppercase">
          {label}
        </span>
      </div>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  )
}

const InfoSection = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

const TutionDetailsPage = async ({ params }: TutionDetailsPageProps) => {
  const { id } = await params
  const tution = await getTutionById(id)

  if (!tution) {
    notFound()
  }

  const isOnline = tution.mode === "online"

  return (
    <div className="min-h-screen bg-[#050a14] pb-12">
      <div className="relative mt-10 h-64 w-full overflow-hidden bg-[#111] sm:h-72 md:h-80 lg:h-96">
        <Image
          src={tution.banner ?? "/placeholder-banner.png"}
          alt={tution.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="inset-x-0 bottom-0 px-4 pb-5 sm:px-6 md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wider text-gray-400 uppercase">
              <span className="size-1.5 rounded-full bg-white" />
              <span>Tuition Post</span>
            </div>
            <h1 className="line-clamp-2 text-xl leading-tight font-bold text-white sm:text-2xl md:text-3xl">
              {tution.title}
            </h1>
            <p className="mt-1 truncate text-sm text-gray-400">
              {tution.tutorName} · {tution.subject}
            </p>
            <p className="mt-1 truncate text-sm text-gray-400">
              {tution.tutorEmail}
            </p>
          </div>

          <ApplyButton tutionId={tution._id ?? tution.postId} />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-8 grid grid-cols-2 gap-4 rounded-xl border border-white/5 bg-[#111] p-4 sm:p-5 md:grid-cols-4">
          <InfoStat
            label="Monthly Fee"
            value={tution.monthlyFee}
            icon={Briefcase}
          />
          <InfoStat label="Location" value={tution.location} icon={MapPin} />
          <InfoStat
            label="Mode"
            value={isOnline ? "Online" : "Offline"}
            icon={isOnline ? Wifi : Building2}
          />
          <InfoStat
            label="Days / Week"
            value={tution.daysPerWeek}
            icon={CalendarDays}
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <InfoSection title="Description">
              <p className="leading-relaxed text-gray-400">
                {tution.description || "No description available."}
              </p>
            </InfoSection>

            <InfoSection title="Responsibilities">
              <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed text-gray-400">
                <li>
                  Teach {tution.subject} to {tution.classLevel} students{" "}
                  {isOnline ? "online" : "offline"}.
                </li>
                <li>
                  Conduct classes {tution.daysPerWeek} days per week in{" "}
                  {tution.location}.
                </li>
                <li>
                  Prepare lesson plans and track student progress regularly.
                </li>
                <li>
                  Communicate with students and parents about learning goals.
                </li>
              </ul>
            </InfoSection>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutionDetailsPage
