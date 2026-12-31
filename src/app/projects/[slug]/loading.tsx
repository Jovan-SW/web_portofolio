export default function ProjectLoading() {
  return (
    <div className="min-h-screen bg-[#081426] text-[#f1f5fa] flex flex-col relative overflow-hidden animate-pulse">
      {/* Top Bar Skeleton */}
      <div className="h-16 w-full border-b border-[#93c5fd]/14 bg-[#081426]/90">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="h-8 w-36 rounded-full bg-[#0f203a]" />
          <div className="flex items-center gap-3">
            <div className="h-8 w-20 rounded-full bg-[#0f203a]" />
            <div className="hidden sm:block h-9 w-28 rounded-full bg-[#13294b]" />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-20 space-y-12">
        {/* Hero Header + Actions Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="h-4 w-48 rounded bg-[#0f203a]" />
            <div className="h-12 w-3/4 rounded-xl bg-[#0f203a]" />
            <div className="h-6 w-full max-w-xl rounded-lg bg-[#0d1d35]" />
          </div>
          <div className="lg:col-span-4 flex gap-3 lg:justify-end">
            <div className="h-12 w-40 rounded-full bg-[#13294b]" />
            <div className="h-12 w-36 rounded-full bg-[#0d1d35]" />
          </div>
        </div>

        {/* Artifact-First Gallery Skeleton */}
        <div className="space-y-4">
          <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#0d1d35] border border-[#93c5fd]/14" />
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            <div className="aspect-[16/10] rounded-xl bg-[#0d1d35]" />
            <div className="aspect-[16/10] rounded-xl bg-[#0d1d35]" />
            <div className="aspect-[16/10] rounded-xl bg-[#0d1d35]" />
            <div className="hidden sm:block aspect-[16/10] rounded-xl bg-[#0d1d35]" />
          </div>
        </div>

        {/* Spec Ledger Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-[#93c5fd]/14">
          <div className="h-12 rounded-lg bg-[#0d1d35]" />
          <div className="h-12 rounded-lg bg-[#0d1d35]" />
          <div className="h-12 rounded-lg bg-[#0d1d35]" />
          <div className="h-12 rounded-lg bg-[#0d1d35]" />
        </div>
      </main>
    </div>
  );
}
