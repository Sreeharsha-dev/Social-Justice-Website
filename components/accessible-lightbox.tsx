"use client"

import { useEffect } from "react"
import Image from "next/image"
import { Calendar, MapPin, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export interface LightboxItem {
  id: number | string
  title: string
  date: string
  location: string
  description: string
  image: string
}

interface AccessibleLightboxProps {
  items: LightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

/**
 * WCAG AA Gallery Lightbox:
 * - Built on Radix Dialog for reliable focus trapping, Esc to close, and focus restoration to trigger.
 * - Supports ArrowLeft / ArrowRight keyboard navigation and 44x44px Previous/Next controls.
 * - Renders structured who/where/when metadata captions and unified photo color grading.
 */
export function AccessibleLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: AccessibleLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const activeItem = isOpen ? items[activeIndex] : null
  const total = items.length

  const goPrev = () => {
    if (activeIndex === null || total <= 1) return
    onNavigate((activeIndex - 1 + total) % total)
  }

  const goNext = () => {
    if (activeIndex === null || total <= 1) return
    onNavigate((activeIndex + 1) % total)
  }

  useEffect(() => {
    if (!isOpen || total <= 1) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        onNavigate(((activeIndex ?? 0) - 1 + total) % total)
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        onNavigate(((activeIndex ?? 0) + 1) % total)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, activeIndex, total, onNavigate])

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      {activeItem && activeIndex !== null && (
        <DialogContent className="sm:max-w-[740px] max-h-[92vh] overflow-y-auto bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated p-5 sm:p-7">
          <DialogHeader className="pr-8">
            <p className="type-overline text-cta-text mb-1 tabular-figures" aria-live="polite">
              Photograph {activeIndex + 1} of {total}
            </p>
            <DialogTitle className="type-h3 text-card-foreground">
              {activeItem.title}
            </DialogTitle>
            <DialogDescription asChild>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 type-caption text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>When: {activeItem.date}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Where: {activeItem.location}</span>
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>

          <figure className="my-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden photo-frame photo-veil border-2 border-card ring-1 ring-border-strong">
              <Image
                src={activeItem.image}
                alt={`${activeItem.title} in ${activeItem.location} on ${activeItem.date}`}
                fill
                sizes="(max-width: 740px) 100vw, 680px"
                className="object-cover photo-grade"
              />
            </div>
            <figcaption className="mt-4 space-y-1.5 type-caption text-muted-foreground prose-measure">
              <p className="text-foreground font-semibold">
                Social Justice &amp; Legal Rights Forum community program · {activeItem.location} · {activeItem.date}
              </p>
              <p className="leading-relaxed">{activeItem.description}</p>
            </figcaption>
          </figure>

          {total > 1 && (
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-border-strong/70">
              <Button
                type="button"
                variant="outline"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="min-h-[44px] px-4 craft-button-outline bg-background gap-2"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </Button>
              <span className="type-caption text-muted-foreground hidden sm:inline">
                Use Left and Right arrow keys to browse, Esc to close
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={goNext}
                aria-label="Next photograph"
                className="min-h-[44px] px-4 craft-button-outline bg-background gap-2"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </DialogContent>
      )}
    </Dialog>
  )
}
