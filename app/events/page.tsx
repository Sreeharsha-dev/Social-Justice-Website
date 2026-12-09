"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, MapPin, Search, Filter, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"
import { useSiteData } from "@/lib/use-site-data"
import type { SiteEvent } from "@/lib/site-types"

type EventRecord = SiteEvent & { category?: string }

function inferEventCategory(event: EventRecord): string {
  if (event.category) return event.category
  const haystack = `${event.title} ${event.description}`.toLowerCase()
  if (haystack.includes("workshop")) return "workshop"
  if (haystack.includes("clinic")) return "clinic"
  if (haystack.includes("conference")) return "conference"
  if (haystack.includes("fundrais") || haystack.includes("gala")) return "fundraiser"
  if (haystack.includes("seminar")) return "seminar"
  return "workshop"
}

function resolveEventImage(src?: string) {
  if (!src || src.startsWith("/placeholder")) {
    return "/images/gallery-1.jpg"
  }
  return src
}

export default function EventsPage() {
  const { events } = useSiteData()
  const [selectedEvent, setSelectedEvent] = useState<EventRecord | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const typedEvents: EventRecord[] = events

  const filteredEvents = typedEvents.filter((event) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query)

    const category = inferEventCategory(event)
    const matchesCategory = categoryFilter === "all" || category === categoryFilter

    return matchesSearch && matchesCategory
  })

  const hasActiveFilters = searchQuery.trim().length > 0 || categoryFilter !== "all"

  const resetFilters = () => {
    setSearchQuery("")
    setCategoryFilter("all")
  }

  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Public Schedule
              </p>
              <CraftStamp className="text-base">Open Attendance</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block whitespace-nowrap">
                <span>Events</span>
                <HandUnderline immediate durationMs={880} className="absolute -bottom-2 left-0 w-full" />
              </span>{" "}
              &amp; Workshops
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Join our upcoming workshops, legal aid clinics, and community forums to learn about social justice and
              participate in our local initiatives.
            </p>
          </div>
        </div>
      </header>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Search events"
                placeholder="Search by title, topic, or location..."
                className="min-h-[44px] pl-10 bg-card border-border-strong rounded-organic-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="w-full md:w-64">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="min-h-[44px] bg-card border-border-strong rounded-organic-sm" aria-label="Filter events by category">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                    <SelectValue placeholder="Filter by category" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="workshop">Workshops</SelectItem>
                  <SelectItem value="conference">Conferences</SelectItem>
                  <SelectItem value="fundraiser">Fundraisers</SelectItem>
                  <SelectItem value="clinic">Legal Clinics</SelectItem>
                  <SelectItem value="seminar">Seminars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between type-caption text-muted-foreground mb-8 pb-4 border-b border-dashed border-border-strong/70">
            <p className="tabular-figures">
              Showing {filteredEvents.length} of {typedEvents.length}{" "}
              {typedEvents.length === 1 ? "event" : "events"}
            </p>
            {hasActiveFilters && (
              <Button type="button" variant="ghost" size="sm" onClick={resetFilters} className="min-h-[44px] text-xs">
                <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Reset filters
              </Button>
            )}
          </div>

          {filteredEvents.length === 0 ? (
            <div className="craft-note p-8 sm:p-10 text-center max-w-lg mx-auto my-6">
              <p className="type-hand text-xl mb-1">Empty Schedule Slip</p>
              <h2 className="type-h3 mb-2">
                No matching events found
              </h2>
              <p className="type-caption opacity-90 mb-6">
                Try adjusting your search keywords or selecting a different event category.
              </p>
              <Button type="button" variant="outline" onClick={resetFilters} className="min-h-[44px] craft-button-outline bg-card text-foreground">
                Clear Search &amp; Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
              {filteredEvents.map((event, idx) => {
                const categoryLabel = inferEventCategory(event)
                return (
                  <Reveal
                    key={event.id}
                    as="article"
                    delayMs={(idx % 3) * 70}
                    durationMs={405 + (idx % 2) * 35}
                    className="group relative flex flex-col craft-card"
                  >
                    <CraftTape position={idx % 2 === 0 ? "top-left" : "top-right"} />
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[12px] bg-surface-placeholder photo-veil border-b border-border">
                      <Image
                        src={resolveEventImage(event.image)}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover photo-grade group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 type-caption text-muted-foreground mb-3 tabular-figures">
                        <span className="capitalize font-semibold text-cta-text">{categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{event.date}</span>
                      </div>

                      <h2 className="type-h4 text-card-foreground mb-3">
                        {event.title}
                      </h2>

                      <div className="space-y-1.5 type-caption text-muted-foreground mb-4">
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                          <span>{event.time}</span>
                        </p>
                        <p className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{event.location}</span>
                        </p>
                      </div>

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
                )
              })}
            </div>
          )}
        </div>
      </section>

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
                alt={selectedEvent.title}
                fill
                sizes="(max-width: 640px) 100vw, 600px"
                className="object-cover photo-grade"
              />
            </div>

            <div className="space-y-4 type-body text-muted-foreground prose-measure">
              <p>{selectedEvent.description}</p>
              <div className="pt-4 border-t border-dashed border-border-strong/70">
                <h3 className="type-h4 text-card-foreground mb-1.5">
                  Event Details
                </h3>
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
              <Button className="min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold" asChild>
                <Link href={`/contact?subject=${encodeURIComponent(`Event Registration: ${selectedEvent.title}`)}`}>
                  Register Now
                </Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </main>
  )
}
