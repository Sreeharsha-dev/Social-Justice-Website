import { Skeleton } from "@/components/ui/skeleton"

export default function CareersLoading() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <div className="py-14 md:py-20 bg-surface-subtle border-b border-border">
        <div className="container mx-auto space-y-4">
          <p className="type-hand text-cta-text text-lg">Gathering open roles...</p>
          <Skeleton className="h-11 w-80 max-w-full rounded-organic-sm" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-organic-sm" />
        </div>
      </div>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
            <Skeleton className="h-11 w-full md:w-72 rounded-organic-sm" />
            <Skeleton className="h-11 w-full md:w-72 rounded-organic-sm" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {[1, 2].map((item) => (
              <div key={item} className="craft-card p-6 sm:p-8 space-y-4">
                <Skeleton className="h-3.5 w-44" />
                <Skeleton className="h-7 w-2/3" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-16 w-full" />
                <div className="space-y-2 pt-2">
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
                <Skeleton className="h-11 w-full mt-4 rounded-organic-sm" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
