"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Building2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline } from "@/components/handmade-marks"

const sponsorsData = [
  { id: 1, name: "Acme Corporation", sector: "Corporate Partner (Sample)" },
  { id: 2, name: "Global Tech", sector: "Technology Partner (Sample)" },
  { id: 3, name: "Eco Solutions", sector: "Sustainability Partner (Sample)" },
  { id: 4, name: "Bright Future Foundation", sector: "Education Grant Partner (Sample)" },
  { id: 5, name: "Innovate Inc", sector: "Civic Innovation (Sample)" },
  { id: 6, name: "Community Bank", sector: "Financial Literacy (Sample)" },
  { id: 7, name: "United Healthcare", sector: "Public Health Partner (Sample)" },
  { id: 8, name: "Green Energy Co", sector: "Rural Outreach Partner (Sample)" },
]

export default function Sponsors() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return
    const scrollAmount = 280
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <section aria-labelledby="sponsors-heading" className="py-16 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={410} className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="type-overline text-cta-text mb-3">
              Institutional Support
            </p>
            <h2 id="sponsors-heading" className="type-h2 text-foreground mb-4">
              Our{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span>Partners</span>
                <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
              </span>{" "}
              &amp; Sponsors
            </h2>
            <p className="type-lead text-muted-foreground prose-measure">
              We are grateful to the organizations and civic sponsors who support our mission and help expand legal aid
              across communities.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll sponsors left"
              className="min-h-[44px] min-w-[44px] craft-button-outline bg-card"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll sponsors right"
              className="min-h-[44px] min-w-[44px] craft-button-outline bg-card"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="mb-8 craft-note inline-flex items-start gap-2.5 px-4 py-3 text-xs max-w-2xl">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Placeholder notice:</strong> These partner names are sample entries from the existing template.
            Replace with verified partner logos and written permissions before launch.
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {sponsorsData.map((sponsor) => (
            <div
              key={sponsor.id}
              className="flex-shrink-0 w-60 snap-start craft-card p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <Building2 className="h-5 w-5 text-secondary-brand" aria-hidden="true" />
                <span className="type-hand text-muted-foreground text-sm">Partner</span>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-card-foreground">{sponsor.name}</p>
                <p className="type-caption text-muted-foreground mt-0.5">{sponsor.sector}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
