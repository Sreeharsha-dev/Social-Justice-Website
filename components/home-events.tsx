"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"
import { useSiteData } from "@/lib/use-site-data"
import type { SiteEvent } from "@/lib/site-types"

const organicStaggers = [0, 75, 160, 230]
const organicDurations = [405, 445, 415, 460]

function resolveEventImage(src?: string) {
  if (!src || src.startsWith("/placeholder")) {
    return "/images/gallery-1.jpg"
  }
  return src
}

export default function HomeEvents() {
  const { events } = useSiteData()
  const displayedEvents = events.slice(0, 4)
  const [selectedEvent, setSelectedEvent] = useState<SiteEvent | null>(null)

  return (
    <section aria-labelledby="upcoming-events-heading" className="py-16 md:py-24 bg-background border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={415} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="type-overline text-cta-text mb-3">
              Public Programs
            </p>
            <h2 id="upcoming-events-heading" className="type-h2 text-foreground mb-4">
              Upcoming{" "}
              <span className="relative inline-block">
                <span>Events</span>
                <HandUnderline durationMs={600} className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </h2>
            <p className="type-lead text-muted-foreground prose-measure">
              Join our workshops, legal clinics, and community dialogues to learn about your rights and participate in
              our initiatives.
            </p>
          </div>
          <Button
            variant="outline"
            className="min-h-[44px] self-start md:self-auto craft-button-outline bg-card px-5"
            asChild
          >
            <Link href="/events" className="inline-flex items-center gap-2">
              View All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>

        {displayedEvents.length === 0 ? (
          <div className="craft-note p-8 text-center max-w-lg mx-auto">
            <p className="type-hand text-xl mb-1">No Events Scheduled</p>
            <p className="type-caption opacity-90">
              New workshops and legal aid clinics will be posted here soon.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayedEvents.map((event, idx) => (
            <Reveal
              key={event.id}
              as="article"
              delayMs={organicStaggers[idx % organicStaggers.length]}
              durationMs={organicDurations[idx % organicDurations.length]}
              className="group relative flex flex-col craft-card pt-0"
            >
              <CraftTape position={idx % 2 === 0 ? "top-left" : "top-right"} />

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[12px] bg-surface-placeholder photo-veil border-b border-border">
                <Image
                  src={resolveEventImage(event.image)}
                  alt={`${event.title} community event in ${event.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover photo-grade group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 type-caption text-muted-foreground mb-3 tabular-figures">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-secondary-brand" aria-hidden="true" />
                    {event.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-secondary-brand" aria-hidden="true" />
                    {event.time}
                  </span>
                </div>

                <h3 className="type-h4 text-card-foreground mb-2">
                  {event.title}
                </h3>

                <p className="flex items-start gap-1.5 type-caption text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{event.location}</span>
                </p>

                <p className="type-caption text-muted-foreground line-clamp-3 mb-6 flex-1">
                  {event.description}
                </p>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full min-h-[44px] craft-button-outline bg-background hover:bg-secondary"
                  onClick={() => setSelectedEvent(event)}
                >
                  View Details
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
        )}

        {/* Event Details Dialog */}
        <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
          {selectedEvent && (
            <DialogContent className="sm:max-w-[640px] max-h-[90vh] overflow-y-auto bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
              <DialogHeader>
                <DialogTitle className="type-h3 text-card-foreground">
                  {selectedEvent.title}
                </DialogTitle>
                <DialogDescription asChild>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 type-caption text-muted-foreground tabular-figures">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
                      {selectedEvent.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
                      {selectedEvent.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
                      {selectedEvent.location}
                    </span>
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="relative aspect-[16/9] w-full overflow-hidden photo-frame photo-veil border border-border-strong my-4">
                <Image
                  src={resolveEventImage(selectedEvent.image)}
                  alt={`${selectedEvent.title} in ${selectedEvent.location}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="object-cover photo-grade"
                />
              </div>

              <div className="space-y-4 type-body text-muted-foreground prose-measure">
                <p>{selectedEvent.description}</p>
                <div className="pt-4 border-t border-dashed border-border-strong/70">
                  <h4 className="type-h4 text-card-foreground mb-1.5">
                    Event Details
                  </h4>
                  <p>{selectedEvent.details}</p>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-[44px] craft-button-outline bg-background"
                  onClick={() => setSelectedEvent(null)}
                >
                  Close
                </Button>
                <Button
                  className="min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
                  asChild
                >
                  <Link href={`/contact?subject=${encodeURIComponent(`Event Registration: ${selectedEvent.title}`)}`}>
                    Register Now
                  </Link>
                </Button>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  )
}
