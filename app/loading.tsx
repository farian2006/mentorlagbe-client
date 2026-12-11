function Bone({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none dark:bg-gray-700 ${className}`}
    />
  )
}

function MentorCardSkeleton() {
  return (
    <div className="flex gap-4 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
      <Bone className="h-14 w-14 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Bone className="h-4 w-1/2" />
        <Bone className="h-3 w-4/5" />
        <div className="flex gap-2 pt-1">
          <Bone className="h-5 w-16 rounded-full" />
          <Bone className="h-5 w-20 rounded-full" />
        </div>
      </div>
      <Bone className="h-8 w-20 self-center rounded-lg" />
    </div>
  )
}

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto max-w-5xl space-y-6 px-4 py-8"
    >
      <span className="sr-only">Loading mentors…</span>

      <Bone className="h-11 w-full rounded-lg" />

      <div className="flex gap-2">
        <Bone className="h-8 w-20 rounded-full" />
        <Bone className="h-8 w-24 rounded-full" />
        <Bone className="h-8 w-16 rounded-full" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <MentorCardSkeleton key={i} />
        ))}
      </div>
    </main>
  )
}
