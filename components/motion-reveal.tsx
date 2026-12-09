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
 * Progressive-enhancement scroll reveal with crafted timing:
 * - Renders fully visible in SSR HTML and if JS or IntersectionObserver fails.
 * - Starts from opacity 0 + 20px vertical offset once below-fold intersection is armed.
 * - Supports handmade ~10% duration/stagger variation so motion feels organic.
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
    if (rect.top < window.innerHeight * 0.94) {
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
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" },
    )

    observer.observe(el)
    const fallbackTimer = window.setTimeout(revealNow, 3400)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const hiddenClass = variant === "image" ? "reveal-image-hidden" : "reveal-hidden"
  const stateClass =
    state === "hidden" ? hiddenClass : state === "visible" ? "reveal-visible" : ""

  const style: React.CSSProperties = {}
  if (delayMs > 0) style.transitionDelay = `${delayMs}ms`
  if (durationMs) style.transitionDuration = `${durationMs}ms`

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
 * Consistent page transition wrapper (320ms ease-out settle, static under reduced-motion).
 */
export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string
  children: React.ReactNode
}) {
  return (
    <div key={routeKey} className="page-transition-enter">
      {children}
    </div>
  )
}

interface HeroParallaxProps {
  children: React.ReactNode
  className?: string
}

/**
 * Subtle transform-only parallax strictly for the Hero focal print.
 * Automatically disabled under prefers-reduced-motion.
 */
export function HeroParallax({ children, className = "" }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion) return

    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const scrollY = window.scrollY
      const next = Math.min(26, Math.max(0, scrollY * 0.065))
      setOffsetY(next)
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
    <div
      ref={containerRef}
      className={className}
      style={{
        transform: offsetY > 0 ? `translate3d(0, ${offsetY}px, 0)` : undefined,
        willChange: offsetY > 0 ? "transform" : undefined,
      }}
    >
      {children}
    </div>
  )
}
