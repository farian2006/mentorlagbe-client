import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getTutionById } from "@/lib/actions/tutions"
import Image from "next/image"
import {
  MapPin,
  CalendarDays,
  Wifi,
  Building2,
  Briefcase,
  GraduationCap,
  Star,
  ShieldCheck,
} from "lucide-react"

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

const DetailRow = ({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon?: React.ElementType
}) => {
  const Icon = icon
  return (
    <div className="flex items-start gap-3 text-sm">
      {Icon && <Icon className="mt-0.5 size-4 shrink-0 text-gray-500" />}
      <div>
        <span className="block text-xs font-medium tracking-wider text-gray-400 uppercase">
          {label}
        </span>
        <span className="text-white">{value}</span>
      </div>
    </div>
  )
}

const SkillTag = ({ label }: { label: string }) => {
  return (
    <span className="inline-flex items-center rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-gray-400">
      {label}
    </span>
  )
}

const BenefitItem = ({
  icon: Icon,
  label,
}: {
  icon: React.ElementType
  label: string
}) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/5 text-gray-400">
        <Icon className="size-3.5" />
      </div>
      <span className="text-sm text-gray-300">{label}</span>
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
  const skills = [
    tution.subject,
    tution.classLevel,
    tution.mode === "online" ? "Online Teaching" : "Offline Teaching",
  ]

  return (
    <div className="min-h-screen bg-[#050a14]">
      {/* Banner */}
      <div className="relative h-64 w-full overflow-hidden bg-[#111] md:h-80">
        <Image
          src={tution.banner ?? "/placeholder-banner.png"}
          alt={tution.title}
          fill
          sizes="(max-width: 768px) 100vw, 100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-transparent to-transparent" />
        <div className="absolute right-0 bottom-0 left-0 p-6 md:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-1 flex items-center gap-2 text-xs font-medium tracking-wider text-gray-400 uppercase">
                  <span className="flex size-1.5 rounded-full bg-white" />
                  <span>Tuition Post</span>
                </div>
                <h1 className="text-2xl leading-tight font-bold text-white md:text-3xl">
                  {tution.title}
                </h1>
                <p className="mt-1 text-sm text-gray-400">
                  {tution.tutorName} · {tution.subject}
                </p>
              </div>
              <Link
                href={`/browse-tutions/${tution._id ?? tution.postId}/apply`}
              >
                <Button variant="default" className="w-full px-6 md:w-auto">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Info Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <InfoStat
            label="Monthly Fee"
            value={tution.monthlyFee}
            icon={Briefcase}
          />
          <InfoStat label="Location" value={tution.location} icon={MapPin} />
          <InfoStat
            label="Job Type"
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
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-2">
            <InfoSection title="Job Description">
              <p className="leading-relaxed text-gray-400">
                {tution.description || "No description available."}
              </p>
            </InfoSection>

            <InfoSection title="Responsibilities">
              <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed text-gray-400">
                <li>
                  Teach {tution.subject} to {tution.classLevel} students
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

            <InfoSection title="Requirements">
              <div className="mb-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <SkillTag key={skill} label={skill} />
                ))}
              </div>
              <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed text-gray-400">
                <li>
                  Strong knowledge of {tution.subject} at {tution.classLevel}
                  level.
                </li>
                <li>
                  Experience teaching {tution.classLevel} students{" "}
                  {isOnline ? "online" : "offline"}.
                </li>
                <li>Good communication and classroom management skills.</li>
              </ul>
            </InfoSection>

            <InfoSection title="Benefits">
              <div className="grid grid-cols-2 gap-4">
                <BenefitItem icon={ShieldCheck} label="Full Health & Dental" />
                <BenefitItem icon={Star} label="Competitive 401k" />
                <BenefitItem
                  icon={GraduationCap}
                  label="Latest Hardware Stipend"
                />
                <BenefitItem icon={Briefcase} label="Unlimited PTO" />
              </div>
            </InfoSection>
          </div>

          {/* Right Column - Company Overview */}
          <div className="space-y-6 lg:col-span-1">
            <Card className="border border-white/5 bg-[#111]">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-white">
                  Company Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#1a1a1d]">
                  <Image
                    src={tution.banner ?? "/placeholder-banner.png"}
                    alt="Company"
                    fill
                    className="object-cover"
                  />
                </div>
                <DetailRow label="Size" value="250 - 500 Employees" />
                <DetailRow
                  label="Industry"
                  value="SaaS / Artificial Intelligence"
                />
                <Button
                  variant="outline"
                  className="w-full border-white/10 text-sm text-gray-400 hover:border-white/30 hover:text-white"
                >
                  Visit Website
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutionDetailsPage
