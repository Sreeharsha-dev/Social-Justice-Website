import { Skeleton } from "@/components/ui/skeleton"

export default function ContactLoading() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <div className="py-14 md:py-20 bg-surface-subtle border-b border-border">
        <div className="container mx-auto space-y-4">
          <p className="type-hand text-cta-text text-lg">Preparing correspondence desk...</p>
          <Skeleton className="h-11 w-56 rounded-organic-sm" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-organic-sm" />
        </div>
      </div>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 craft-card p-6 sm:p-8 space-y-6">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
            <div className="lg:col-span-7 craft-card-featured p-6 sm:p-8 space-y-5">
              <Skeleton className="h-7 w-44" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Skeleton className="h-11 w-full rounded-organic-sm" />
                <Skeleton className="h-11 w-full rounded-organic-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Skeleton className="h-11 w-full rounded-organic-sm" />
                <Skeleton className="h-11 w-full rounded-organic-sm" />
              </div>
              <Skeleton className="h-36 w-full rounded-organic-sm" />
              <Skeleton className="h-12 w-full rounded-organic-sm" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
