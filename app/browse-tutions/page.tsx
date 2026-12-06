"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, Option } from "@/components/ui/select"
import { Search } from "lucide-react"
import { getTutions } from "@/lib/actions/tutions"
import { TuitionPost, CLASS_LEVELS, MODES } from "@/lib/tuition"
import Image from "next/image"
import {
  MapPin,
  Notebook,
  CalendarDays,
  User,
  Wifi,
  Building2,
} from "lucide-react"
import { useRouter } from "next/navigation"

const FilterLabel = ({ label }: { label: string }) => (
  <label className="mb-1 block text-xs font-medium tracking-wider text-gray-400 uppercase">
    {label}
  </label>
)

const TutionFilterSelect = ({
  label,
  value,
  options,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  options: Array<{ value: string; label: string }>
  onChange: (value: string) => void
  placeholder: string
}) => (
  <div className="flex w-full flex-col">
    <FilterLabel label={label} />
    <Select
      id={`filter-${label.toLowerCase().replace(" ", "-")}`}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <Option value="" disabled>
        {placeholder}
      </Option>
      {options.map((opt) => (
        <Option key={opt.value} value={opt.value}>
          {opt.label}
        </Option>
      ))}
    </Select>
  </div>
)

const TutionCard = ({ tution }: { tution: TuitionPost }) => {
  const router = useRouter()

  const handleViewTutionDetails = (tutionId: string) => {
    router.push(`/browse-tutions/${tutionId}`)
  }
  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-xl border border-white/5 bg-[#111] p-0 transition hover:border-white/15 hover:shadow-lg hover:shadow-black/40">
      <div className="relative aspect-video w-full overflow-hidden bg-[#1a1a1d]">
        <Image
          src={tution.banner ?? "/placeholder-banner.png"}
          alt={tution.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          {tution.mode === "online" ? (
            <Wifi className="size-3" />
          ) : (
            <Building2 className="size-3" />
          )}
          {tution.mode === "online" ? "Online" : "Offline"}
        </span>
      </div>

      <CardHeader className="space-y-1 px-4 pt-4 pb-2 sm:px-5">
        <CardTitle className="line-clamp-2 text-base font-semibold text-white sm:text-lg">
          {tution.title}
        </CardTitle>
        <CardDescription className="line-clamp-1 text-sm text-gray-400">
          {tution.subject}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-2 px-4 pb-4 sm:px-5">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Notebook className="size-4 shrink-0 text-gray-500" />
          <span className="truncate">{tution.classLevel}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <MapPin className="size-4 shrink-0 text-gray-500" />
          <span className="truncate">{tution.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <CalendarDays className="size-4 shrink-0 text-gray-500" />
          <span>{tution.daysPerWeek} days/week</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <User className="size-4 shrink-0 text-gray-500" />
          <span className="truncate">{tution.tutorName}</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-3 border-t border-white/5 px-4 py-3 sm:px-5">
        <div className="leading-tight">
          <span className="text-lg font-semibold text-white">
            {tution.monthlyFee}
          </span>
          <span className="text-xs text-gray-500"> / month</span>
        </div>
        <Button
          type="button"
          onClick={() => handleViewTutionDetails(tution._id ?? tution.postId)}
          size="sm"
          className="rounded-lg bg-white px-4 font-medium text-black hover:bg-gray-200"
        >
          Details
        </Button>
      </CardFooter>
    </Card>
  )
}

const BrowseTutionsPage = () => {
  const [tutions, setTutions] = useState<TuitionPost[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedClassLevel, setSelectedClassLevel] = useState("")
  const [selectedMode, setSelectedMode] = useState("")

  useEffect(() => {
    let mounted = true

    const fetchTutions = async () => {
      try {
        const allTutions = await getTutions()
        const approvedActive = allTutions.filter(
          (t) => t.isActive === true && String(t.approvalStatus) === "approved"
        )
        if (mounted) {
          setTutions(approvedActive)
          setLoadError(null)
        }
      } catch (error) {
        if (mounted) {
          setLoadError(
            error instanceof Error ? error.message : "Failed to load tutions."
          )
        }
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    fetchTutions()
    return () => {
      mounted = false
    }
  }, [])

  const filteredTutions = useMemo(() => {
    return tutions.filter((t) => {
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        q === "" ||
        t.title.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q)
      const matchesClassLevel =
        selectedClassLevel === "" || t.classLevel === selectedClassLevel
      const matchesMode = selectedMode === "" || t.mode === selectedMode
      return matchesSearch && matchesClassLevel && matchesMode
    })
  }, [tutions, searchQuery, selectedClassLevel, selectedMode])

  const handleReset = () => {
    setSearchQuery("")
    setSelectedClassLevel("")
    setSelectedMode("")
  }

  return (
    <div className="space-y-6">
      <div className="mt-5 w-full px-6">
        <div className="flex w-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111] p-3 sm:flex-row sm:items-start sm:gap-6">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gray-500"
              aria-hidden
            />
            <Input
              placeholder="Search by title or subject..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-12 w-full rounded-lg border border-white/5 bg-[#1a1a1d] pr-4 pl-11 text-sm text-gray-200 placeholder:text-gray-500 focus-visible:border-white/20 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 w-full px-6">
        <div className="flex w-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111] p-3 sm:flex-row sm:items-center sm:justify-between">
          <TutionFilterSelect
            label="Class Level"
            value={selectedClassLevel}
            options={CLASS_LEVELS.map((level) => ({
              value: level,
              label: level,
            }))}
            onChange={setSelectedClassLevel}
            placeholder="All Class Levels"
          />
          <TutionFilterSelect
            label="Mode"
            value={selectedMode}
            options={MODES.map((mode) => ({
              value: mode.value,
              label: mode.label,
            }))}
            onChange={setSelectedMode}
            placeholder="All Modes"
          />
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Button
              onClick={handleReset}
              variant="default"
              className="h-12 rounded-lg bg-white px-6 text-sm font-medium text-black hover:bg-gray-200 sm:shrink-0"
            >
              Reset
            </Button>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          Loading tutions...
        </div>
      )}

      {!isLoading && loadError && (
        <div className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">
          {loadError}
        </div>
      )}

      {!isLoading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTutions.length === 0 ? (
            <div className="col-span-3 flex flex-col items-center justify-center py-12 text-muted-foreground">
              No tutions found.
            </div>
          ) : (
            filteredTutions.map((tution) => (
              <TutionCard key={tution._id ?? tution.postId} tution={tution} />
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default BrowseTutionsPage
