"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { AccessibleLightbox } from "@/components/accessible-lightbox"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"
import { useSiteData } from "@/lib/use-site-data"

const organicStaggers = [0, 65, 145, 210]

export default function HomeGallery() {
  const { galleryItems } = useSiteData()
  const displayedGalleryItems = galleryItems.slice(0, 4)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section aria-labelledby="home-gallery-heading" className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={420} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="type-overline text-cta-text mb-3">
              Field Archive
            </p>
            <h2 id="home-gallery-heading" className="type-h2 text-foreground mb-4">
              Community{" "}
              <span className="relative inline-block">
                <span>Gallery</span>
                <HandUnderline durationMs={590} className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </h2>
            <p className="type-lead text-muted-foreground prose-measure">
              Highlights from our student support drives, book distributions, and legal awareness campaigns across
              Andhra Pradesh.
            </p>
          </div>
          <Button
            variant="outline"
            className="min-h-[44px] self-start md:self-auto craft-button-outline bg-card px-5"
            asChild
          >
            <Link href="/gallery" className="inline-flex items-center gap-2">
              View All Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>

        {displayedGalleryItems.length === 0 ? (
          <div className="craft-note p-8 text-center max-w-lg mx-auto">
            <p className="type-hand text-xl mb-1">Gallery Awaiting Photographs</p>
            <p className="type-caption opacity-90">
              Field photographs added by the team will appear here.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 pt-2">
          {displayedGalleryItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={organicStaggers[idx % organicStaggers.length]}
              durationMs={410 + (idx % 2) * 35}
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
                  className="group w-full text-left craft-card p-2.5 pb-0 overflow-hidden"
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
                      <p className="text-xs text-hero-foreground/85 truncate tabular-figures">{item.date}</p>
                      <h3 className="font-serif text-base font-semibold leading-snug line-clamp-1 mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-2 py-3 flex items-center gap-1.5 type-caption text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        )}

        <AccessibleLightbox
          items={displayedGalleryItems}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={(next) => setActiveIndex(next)}
        />
      </div>
    </section>
  )
}
