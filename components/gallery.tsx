"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin } from "lucide-react"
import { Reveal } from "@/components/motion-reveal"
import { AccessibleLightbox } from "@/components/accessible-lightbox"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"
import { useSiteData } from "@/lib/use-site-data"

export default function Gallery() {
  const { galleryItems } = useSiteData()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section id="gallery" aria-labelledby="gallery-section-heading" className="py-16 md:py-24 bg-background border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={410} className="max-w-3xl mb-12">
          <p className="type-overline text-cta-text mb-3">
            Visual Archive
          </p>
          <h2 id="gallery-section-heading" className="type-h2 text-foreground mb-4">
            <span className="relative inline-block">
              <span>Gallery</span>
              <HandUnderline durationMs={590} className="absolute -bottom-1.5 left-0 w-full" />
            </span>
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            Take a look at our past events and activities through our gallery. Select any photograph to view full
            program context and browse with arrow keys.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 pt-2">
          {galleryItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={(idx % 4) * 68}
              durationMs={405 + (idx % 3) * 25}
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
                      <p className="text-xs text-hero-foreground/85 tabular-figures">{item.date}</p>
                      <h3 className="font-serif text-base font-semibold leading-snug line-clamp-1 mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-2 py-3 flex items-center gap-1.5 type-caption text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <AccessibleLightbox
          items={galleryItems}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={(next) => setActiveIndex(next)}
        />
      </div>
    </section>
  )
}
