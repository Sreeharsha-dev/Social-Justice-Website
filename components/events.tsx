"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { eventsData } from "@/lib/events-data"

function resolveEventImage(src?: string) {
  if (!src || src.startsWith("/placeholder")) {
    return "/images/gallery-1.jpg"
  }
  return src
}

export default function Events() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedEvent, setSelectedEvent] = useState<(typeof eventsData)[number] | null>(null)

  return (
    <section id="events" className="py-16 md:py-24 bg-surface-subtle border-b border-border" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-primary mb-3">
              Public Schedule
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Upcoming Events
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Join us at our upcoming events to learn more about legal rights, connect with volunteers, and get
              involved in our community programs.
            </p>
          </div>
          <Button variant="outline" className="min-h-[44px] self-start md:self-auto border-border-strong" asChild>
            <Link href="/events" className="inline-flex items-center gap-2">
              View All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsData.map((event) => (
            <article
              key={event.id}
              className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <Image
                  src={resolveEventImage(event.image)}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground mb-2">
                  <span>{event.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{event.time}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                  {event.title}
                </h3>
                <p className="flex items-start gap-1.5 text-sm text-muted-foreground mb-6 flex-1">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{event.location}</span>
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full min-h-[44px] border-border-strong"
                  onClick={() => setSelectedEvent(event)}
                >
                  View Details
                </Button>
              </div>
            </article>
          ))}
        </div>

        <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
          {selectedEvent && (
            <DialogContent className="sm:max-w-[640px] max-h-[90vh] overflow-y-auto bg-card border-border">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-card-foreground">
                  {selectedEvent.title}
                </DialogTitle>
                <DialogDescription asChild>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                      {selectedEvent.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                      {selectedEvent.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      {selectedEvent.location}
                    </span>
                  </div>
                </DialogDescription>
              </DialogHeader>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border my-4 bg-muted">
                <Image
                  src={resolveEventImage(selectedEvent.image)}
                  alt={selectedEvent.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                <p>{selectedEvent.description}</p>
                <div className="pt-4 border-t border-border">
                  <h4 className="font-serif text-base font-semibold text-card-foreground mb-1.5">
                    Event Details
                  </h4>
                  <p>{selectedEvent.details}</p>
                </div>
              </div>
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6">
                <Button type="button" variant="outline" className="min-h-[44px]" onClick={() => setSelectedEvent(null)}>
                  Close
                </Button>
                <Button className="min-h-[44px] bg-primary text-primary-foreground hover:bg-primary/90" asChild>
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
