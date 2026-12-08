"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface RevealProps {
  children: React.ReactNode
  className?: string
  delayMs?: number
  durationMs?: number
  variant?: "section" | "image"
  as?: "div" | "article" | "figure"
}

/**
 * Progressive-enhancement scroll reveal with snappy timing:
 * - Renders fully visible in SSR HTML and if JS or IntersectionObserver fails.
 * - Pre-arms with generous rootMargin so sections reveal before reaching center viewport.
 * - Instantly visible under prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  durationMs,
  variant = "section",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [state, setState] = useState<"ssr" | "hidden" | "visible">("ssr")

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setState("visible")
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 1.05) {
      setState("visible")
      return
    }

    setState("hidden")

    let revealed = false
    const revealNow = () => {
      if (revealed) return
      revealed = true
      setState("visible")
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealNow()
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: "150px 0px 150px 0px" },
    )

    observer.observe(el)
    const fallbackTimer = window.setTimeout(revealNow, 1200)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const hiddenClass = variant === "image" ? "reveal-image-hidden" : "reveal-hidden"
  const stateClass =
    state === "hidden" ? hiddenClass : state === "visible" ? "reveal-visible" : ""

  const cappedDelay = Math.min(delayMs, 90)
  const cappedDuration = durationMs ? Math.min(durationMs, 260) : undefined

  const style: React.CSSProperties = {}
  if (cappedDelay > 0) style.transitionDelay = `${cappedDelay}ms`
  if (cappedDuration) style.transitionDuration = `${cappedDuration}ms`

  const Tag = as
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal-base ${stateClass} ${className}`.trim()}
      style={Object.keys(style).length > 0 ? style : undefined}
    >
      {children}
    </Tag>
  )
}

/**
 * Lightweight page wrapper with zero artificial transition delay during navigation.
 */
export function PageTransition({
  children,
}: {
  routeKey?: string
  children: React.ReactNode
}) {
  return <div>{children}</div>
}

interface HeroParallaxProps {
  children: React.ReactNode
  className?: string
}

/**
 * Transform-only parallax for the Hero focal print without triggering React re-renders on scroll.
 */
export function HeroParallax({ children, className = "" }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion) return

    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const scrollY = window.scrollY
      const next = Math.min(24, Math.max(0, scrollY * 0.06))
      el.style.transform = next > 0 ? `translate3d(0, ${next}px, 0)` : ""
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={containerRef} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  )
}
