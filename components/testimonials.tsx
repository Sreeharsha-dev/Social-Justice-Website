"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Info, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, HandDivider } from "@/components/handmade-marks"

const testimonialsData = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Community Member (Sample Entry)",
    initials: "SJ",
    quote:
      "The Social Justice Forum has made a tremendous impact in our community. Their legal aid program helped my family navigate a difficult housing situation when we had nowhere else to turn.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Volunteer Advocate (Sample Entry)",
    initials: "MC",
    quote:
      "Volunteering with the Social Justice Forum has been one of the most rewarding experiences of my life. The organization truly lives its values and makes a real difference in people's lives.",
  },
  {
    id: 3,
    name: "Dr. Amara Patel",
    role: "Partner Organization (Sample Entry)",
    initials: "AP",
    quote:
      "As a healthcare provider serving vulnerable populations, our partnership with the Social Justice Forum has been invaluable. Together, we have addressed both medical and legal needs of our patients.",
  },
  {
    id: 4,
    name: "Robert Williams",
    role: "Former Client (Sample Entry)",
    initials: "RW",
    quote:
      "When I lost my job and was facing eviction, the Social Justice Forum stepped in and provided the legal support I needed. They empowered me to understand and stand up for my rights.",
  },
  {
    id: 5,
    name: "Elena Rodriguez",
    role: "Community Organizer (Sample Entry)",
    initials: "ER",
    quote:
      "The educational workshops provided by the Social Justice Forum have been transformative for our community. People now have the knowledge and confidence to advocate for themselves.",
  },
]

export default function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return
    const scrollAmount = 360
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <section aria-labelledby="testimonials-heading" className="py-16 md:py-24 bg-background border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={415} className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="type-overline text-cta-text mb-3">
              Community Voices
            </p>
            <h2 id="testimonials-heading" className="type-h2 text-foreground mb-4">
              <span className="relative inline-block">
                <span>Testimonials</span>
                <HandUnderline durationMs={610} className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </h2>
            <p className="type-lead text-muted-foreground prose-measure">
              Hear from the community members, volunteers, and partners whose work and lives have intersected with our
              programs.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll testimonials left"
              className="min-h-[44px] min-w-[44px] craft-button-outline bg-card"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll testimonials right"
              className="min-h-[44px] min-w-[44px] craft-button-outline bg-card"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="mb-9 craft-note inline-flex items-start gap-2.5 px-4 py-3 text-xs max-w-2xl">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Placeholder notice:</strong> The stories below are sample entries retained from the original site
            template. Replace with consented testimonials from Tirupati community members before final publication.
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {testimonialsData.map((testimonial, idx) => (
            <article
              key={testimonial.id}
              className={`flex-shrink-0 w-[min(86vw,380px)] snap-start craft-card p-7 flex flex-col justify-between ${
                idx % 2 === 0 ? "craft-tilt-left" : "craft-tilt-right"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-6 w-6 text-cta-text" aria-hidden="true" />
                  <span className="type-hand text-muted-foreground text-base">
                    Voice 0{testimonial.id}
                  </span>
                </div>
                <blockquote className="type-quote text-card-foreground mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>
              <div>
                <HandDivider className="w-32 mb-4" />
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-organic-sm bg-highlight font-serif text-sm font-semibold text-highlight-foreground border border-dashed border-highlight-stroke/60"
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans text-sm font-semibold text-card-foreground truncate">
                      {testimonial.name}
                    </h3>
                    <p className="type-caption text-muted-foreground truncate">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
