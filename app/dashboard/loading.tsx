export default function DashboardLoading() {
  return (
    <div className="min-h-screen animate-pulse space-y-8 p-4 md:p-8">
      <div className="space-y-3">
        <div className="h-8 w-64 rounded-lg bg-slate-700" />
        <div className="h-4 w-80 max-w-full rounded-md bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-slate-700" />
              <div className="h-10 w-10 rounded-xl bg-slate-800" />
            </div>
            <div className="h-9 w-24 rounded-lg bg-slate-700" />
            <div className="h-3 w-36 rounded bg-slate-800" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
          <div className="h-6 w-40 rounded bg-slate-700" />
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-4">
                <div className="h-11 w-11 shrink-0 rounded-full bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 rounded bg-slate-700" />
                  <div className="h-3 w-2/3 rounded bg-slate-800" />
                </div>
                <div className="h-7 w-20 rounded-full bg-slate-800" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="h-6 w-36 rounded bg-slate-700" />
          <div className="h-40 rounded-xl bg-slate-800" />
          <div className="h-4 w-full rounded bg-slate-800" />
          <div className="h-4 w-3/4 rounded bg-slate-800" />
          <div className="h-10 w-full rounded-lg bg-slate-700" />
        </div>
      </div>
    </div>
  )
}
