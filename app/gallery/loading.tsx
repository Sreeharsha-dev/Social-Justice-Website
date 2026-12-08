import { Skeleton } from "@/components/ui/skeleton"

export default function GalleryLoading() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <div className="py-14 md:py-20 bg-surface-subtle border-b border-border">
        <div className="container mx-auto space-y-4">
          <p className="type-hand text-cta-text text-lg">Opening field archive...</p>
          <Skeleton className="h-11 w-48 rounded-organic-sm" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-organic-sm" />
        </div>
      </div>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
            <Skeleton className="h-11 w-full max-w-md rounded-organic-sm" />
            <div className="flex gap-2">
              <Skeleton className="h-11 w-28 rounded-organic-sm" />
              <Skeleton className="h-11 w-24 rounded-organic-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden craft-card p-2.5 pb-0"
              >
                <Skeleton className="aspect-[4/3] w-full rounded-organic-sm" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-3.5 w-2/3" />
                  <Skeleton className="h-8 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
