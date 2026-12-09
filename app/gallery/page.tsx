"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { MapPin, Search, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AccessibleLightbox } from "@/components/accessible-lightbox"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"
import { useSiteData } from "@/lib/use-site-data"

export default function GalleryPage() {
  const { galleryItems } = useSiteData()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")

  const locations = useMemo(() => {
    const unique = new Set<string>()
    galleryItems.forEach((item) => unique.add(item.location))
    return Array.from(unique)
  }, [galleryItems])

  const filteredGallery = galleryItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.date.toLowerCase().includes(query)

    const matchesLocation = selectedLocation === "all" || item.location === selectedLocation
    return matchesSearch && matchesLocation
  })

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedLocation !== "all"

  const resetFilters = () => {
    setSearchQuery("")
    setSelectedLocation("all")
    setActiveIndex(null)
  }

  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Visual Archive
              </p>
              <CraftStamp className="text-base">Field Prints</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block">
                <span>Gallery</span>
                <HandUnderline immediate durationMs={820} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Explore photographs from our past events, student academic kit distributions, and community welfare
              programs. Select any photograph to view full event context and browse with arrow keys.
            </p>
          </div>
        </div>
      </header>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Search gallery"
                placeholder="Search by title, description, or location..."
                className="min-h-[44px] pl-10 bg-card border-border-strong rounded-organic-sm"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setActiveIndex(null)
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery by location">
              <button
                type="button"
                onClick={() => {
                  setSelectedLocation("all")
                  setActiveIndex(null)
                }}
                aria-pressed={selectedLocation === "all"}
                className={`min-h-[44px] px-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                  selectedLocation === "all"
                    ? "craft-button bg-primary text-primary-foreground"
                    : "craft-button-outline bg-card text-foreground hover:bg-secondary"
                }`}
              >
                All Locations
              </button>
              {locations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setSelectedLocation(loc)
                    setActiveIndex(null)
                  }}
                  aria-pressed={selectedLocation === loc}
                  className={`min-h-[44px] px-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                    selectedLocation === loc
                      ? "craft-button bg-primary text-primary-foreground"
                      : "craft-button-outline bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between type-caption text-muted-foreground mb-8 pb-4 border-b border-dashed border-border-strong/70">
            <p className="tabular-figures">
              Showing {filteredGallery.length} of {galleryItems.length} items
            </p>
            {hasActiveFilters && (
              <Button type="button" variant="ghost" size="sm" onClick={resetFilters} className="min-h-[44px] text-xs">
                <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Reset filters
              </Button>
            )}
          </div>

          {filteredGallery.length === 0 ? (
            <div className="craft-note p-8 sm:p-10 text-center max-w-lg mx-auto my-6">
              <p className="type-hand text-xl mb-1">Archive Drawer Empty</p>
              <h2 className="type-h3 mb-2">
                No gallery items found
              </h2>
              <p className="type-caption opacity-90 mb-6">
                Try adjusting your search query or selecting a different location.
              </p>
              <Button type="button" variant="outline" onClick={resetFilters} className="min-h-[44px] craft-button-outline bg-card text-foreground">
                Clear Search &amp; Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 pt-2">
              {filteredGallery.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delayMs={(idx % 4) * 65}
                  durationMs={405 + (idx % 2) * 35}
                >
                  <div
                    className={`relative transition-transform duration-base ease-standard ${
                      idx % 2 === 0 ? "craft-tilt-left" : "craft-tilt-right"
                    }`}
                  >
                    <CraftTape position="top-center" />
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open photograph: ${item.title}, ${item.location}, ${item.date}`}
                      className="group w-full text-left craft-card p-2.5 pb-0 overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-organic-sm bg-surface-placeholder photo-veil">
                        <Image
                          src={item.image}
                          alt={`${item.title} in ${item.location} on ${item.date}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-top photo-grade group-hover:scale-[1.04]"
                        />
                        <div
                          className="absolute inset-0 hero-scrim pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-3.5 text-hero-foreground">
                          <p className="text-xs text-hero-foreground/85 tabular-figures">{item.date}</p>
                          <h2 className="font-serif text-base font-semibold leading-snug line-clamp-1 mt-0.5">
                            {item.title}
                          </h2>
                        </div>
                      </div>
                      <div className="px-2 py-3 space-y-1.5 flex-1">
                        <p className="flex items-center gap-1.5 type-caption text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.location}</span>
                        </p>
                        <p className="type-caption text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <AccessibleLightbox
        items={filteredGallery}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </main>
  )
}
