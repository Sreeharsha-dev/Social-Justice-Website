import { Skeleton } from "@/components/ui/skeleton"

export default function EventsLoading() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <div className="py-14 md:py-20 bg-surface-subtle border-b border-border">
        <div className="container mx-auto space-y-4">
          <p className="type-hand text-cta-text text-lg">Gathering upcoming schedule...</p>
          <Skeleton className="h-11 w-64 max-w-full rounded-organic-sm" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-organic-sm" />
        </div>
      </div>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <Skeleton className="h-11 flex-1 rounded-organic-sm" />
            <Skeleton className="h-11 w-full md:w-64 rounded-organic-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden craft-card"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-3.5 w-32" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-11 w-full mt-2 rounded-organic-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
