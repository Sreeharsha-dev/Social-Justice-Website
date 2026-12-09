"use client"

import { useState, useEffect, useRef } from "react"
import { Reveal } from "@/components/motion-reveal"
import { HandCircle } from "@/components/handmade-marks"

export interface ImpactStat {
  id?: string
  value: number
  label: string
  suffix: string
}

const defaultStats: ImpactStat[] = [
  { id: "cases", value: 5000, label: "Cases Handled", suffix: "+" },
  { id: "volunteers", value: 200, label: "Volunteers", suffix: "+" },
  { id: "partners", value: 50, label: "Community Partners", suffix: "" },
  { id: "years", value: 12, label: "Years of Service", suffix: "" },
]

const organicStaggers = [0, 75, 165, 240]

export default function Statistics() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)
  const [stats, setStats] = useState<ImpactStat[]>(defaultStats)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let isMounted = true

    async function fetchStatistics() {
      try {
        const res = await fetch("/api/admin/statistics")
        if (!res.ok) return
        const payload = await res.json()
        if (isMounted && Array.isArray(payload?.statistics) && payload.statistics.length > 0) {
          setStats(payload.statistics)
        }
      } catch {
        // Retain default baseline metrics if endpoint is unavailable
      }
    }

    fetchStatistics()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className="py-16 md:py-24 hero-indigo-canvas text-hero-foreground border-b-2 border-border-strong"
    >
      <div className="container mx-auto">
        <Reveal durationMs={410} className="max-w-3xl mb-12 md:mb-16">
          <p className="type-overline text-hero-gold mb-3">
            Measured Impact
          </p>
          <h2 id="impact-heading" className="type-h2 text-hero-foreground mb-4">
            Our Impact Across Communities
          </h2>
          <p className="type-lead text-hero-foreground/85 prose-measure">
            Our work has made a tangible difference in the lives of thousands of individuals and families through legal
            aid clinics, academic support, and community advocacy.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <StatCounter
              key={stat.id ?? `${stat.label}-${index}`}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delayMs={organicStaggers[index % organicStaggers.length]}
              featured={index === 0}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCounter({
  value,
  label,
  suffix,
  delayMs,
  featured,
  inView,
}: {
  value: number
  label: string
  suffix: string
  delayMs: number
  featured: boolean
  inView: boolean
}) {
  // Initialized to final value so SSR / no-JS / reduced-motion always display exact figures
  const [count, setCount] = useState(value)
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return
    hasAnimatedRef.current = true

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReducedMotion) {
      setCount(value)
      return
    }

    const duration = 950
    const startTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setCount(value)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [inView, value])

  return (
    <Reveal
      delayMs={delayMs}
      durationMs={430}
      className="pt-6 border-t border-dashed border-hero-gold/45"
    >
      <div className="mb-2.5">
        <span className="relative inline-block font-serif tabular-figures text-4xl sm:text-5xl font-bold tracking-tight text-hero-foreground">
          {count.toLocaleString("en-IN")}
          {suffix}
          {featured && (
            <HandCircle
              durationMs={980}
              color="hsl(var(--hero-gold) / 0.85)"
            />
          )}
        </span>
      </div>
      <p className="type-body text-hero-foreground/85">{label}</p>
    </Reveal>
  )
}
