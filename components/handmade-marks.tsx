"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

function useStrokeDraw(immediate: boolean) {
  const ref = useRef<SVGSVGElement | null>(null)
  const [drawn, setDrawn] = useState(true)

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setDrawn(true)
      return
    }

    if (immediate) {
      setDrawn(false)
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setDrawn(true))
      })
      return () => window.cancelAnimationFrame(raf)
    }

    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      setDrawn(false)
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setDrawn(true))
      })
      return () => window.cancelAnimationFrame(raf)
    }

    setDrawn(false)
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setDrawn(true)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          finish()
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    const fallback = window.setTimeout(finish, 3400)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [immediate])

  return { ref, drawn }
}

/**
 * Hand-drawn calligraphic double-stroke underline that draws in with stroke-dashoffset.
 * Signature moment on hero (1080ms) or deliberate reveal on section headings (580-660ms).
 */
export function HandUnderline({
  className = "",
  immediate = false,
  durationMs = 1080,
  color = "hsl(var(--cta))",
}: {
  className?: string
  immediate?: boolean
  durationMs?: number
  color?: string
}) {
  const { ref, drawn } = useStrokeDraw(immediate)
  const pathLength = 240

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 18"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={`block w-full h-3.5 overflow-visible ${className}`}
    >
      <path
        d="M3 12.2C46 5.2 122 3.1 217 10.4"
        stroke={color}
        strokeWidth="3.3"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={{ "--stroke-duration": `${durationMs}ms` } as React.CSSProperties}
      />
      <path
        d="M24 15.8C84 11.2 150 11.0 202 14.4"
        stroke={color}
        strokeWidth="1.65"
        strokeOpacity="0.62"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": `${Math.round(durationMs * 1.07)}ms`,
            transitionDelay: "115ms",
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Hand-drawn oval ink loop circling a key word or headline impact figure.
 */
export function HandCircle({
  className = "",
  immediate = false,
  durationMs = 980,
  color = "hsl(var(--cta))",
}: {
  className?: string
  immediate?: boolean
  durationMs?: number
  color?: string
}) {
  const { ref, drawn } = useStrokeDraw(immediate)
  const pathLength = 420

  return (
    <svg
      ref={ref}
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -inset-x-3.5 -inset-y-1.5 w-[calc(100%+1.75rem)] h-[calc(100%+0.75rem)] overflow-visible ${className}`}
    >
      <path
        d="M20 14C56 3 136 2 164 18C184 30 172 52 132 58C82 64 20 57 8 40C-2 26 14 10 50 8"
        stroke={color}
        strokeWidth="2.4"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={{ "--stroke-duration": `${durationMs}ms` } as React.CSSProperties}
      />
    </svg>
  )
}

/**
 * Hand-sketched chapter divider with an organic ink rule and central civic seal diamond.
 */
export function HandDivider({
  className = "",
  color = "hsl(var(--border-strong))",
  accent = "hsl(var(--cta))",
}: {
  className?: string
  color?: string
  accent?: string
}) {
  const { ref, drawn } = useStrokeDraw(false)
  const lineLen = 320

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 18"
      fill="none"
      aria-hidden="true"
      className={`w-48 sm:w-64 h-4 overflow-visible ${className}`}
    >
      <path
        d="M2 9.5C44 7.4 92 11.2 140 9"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray={lineLen}
        strokeDashoffset={drawn ? 0 : lineLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "460ms" } as React.CSSProperties}
      />
      <path
        d="M153 9L160 3.5L167 9L160 14.5Z"
        stroke={accent}
        strokeWidth="1.7"
        strokeDasharray={64}
        strokeDashoffset={drawn ? 0 : 64}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": "390ms",
            transitionDelay: "130ms",
          } as React.CSSProperties
        }
      />
      <path
        d="M180 9C226 7 272 11 318 8.4"
        stroke={color}
        strokeWidth="1.6"
        strokeDasharray={lineLen}
        strokeDashoffset={drawn ? 0 : lineLen}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": "505ms",
            transitionDelay: "170ms",
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Curved hand-drawn ink arrow guiding attention from a handwritten annotation to a key action.
 */
export function HandArrow({
  className = "",
  immediate = false,
  durationMs = 920,
  color = "hsl(var(--cta))",
}: {
  className?: string
  immediate?: boolean
  durationMs?: number
  color?: string
}) {
  const { ref, drawn } = useStrokeDraw(immediate)
  const pathLength = 140

  return (
    <svg
      ref={ref}
      viewBox="0 0 88 38"
      fill="none"
      aria-hidden="true"
      className={`w-16 h-7 overflow-visible ${className}`}
    >
      <path
        d="M4 8C24 28 54 31 80 18"
        stroke={color}
        strokeWidth="2.1"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={{ "--stroke-duration": `${durationMs}ms` } as React.CSSProperties}
      />
      <path
        d="M70 12L82 17.5L74 28"
        stroke={color}
        strokeWidth="2.1"
        strokeDasharray={48}
        strokeDashoffset={drawn ? 0 : 48}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": "350ms",
            transitionDelay: `${Math.round(durationMs * 0.54)}ms`,
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Hand-inked archival folio registration corner brackets that draw in around key plates.
 */
export function HandFolioFrame({
  className = "",
  immediate = false,
  color = "hsl(var(--hero-gold) / 0.65)",
}: {
  className?: string
  immediate?: boolean
  color?: string
}) {
  const { ref, drawn } = useStrokeDraw(immediate)
  const cornerLen = 74

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 384"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      {/* Top-left corner */}
      <path
        d="M12 42C11.5 26 12.2 14 14 12.5C22 11.8 34 12.4 46 12"
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray={cornerLen}
        strokeDashoffset={drawn ? 0 : cornerLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "540ms" } as React.CSSProperties}
      />
      {/* Top-right corner */}
      <path
        d="M274 12C288 12.4 300 11.8 306.5 13C308 21 307.6 33 308 44"
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray={cornerLen}
        strokeDashoffset={drawn ? 0 : cornerLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "590ms", transitionDelay: "90ms" } as React.CSSProperties}
      />
      {/* Bottom-left corner */}
      <path
        d="M12 340C12.5 354 11.8 366 13.5 371.5C22 372.4 34 371.6 46 372"
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray={cornerLen}
        strokeDashoffset={drawn ? 0 : cornerLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "610ms", transitionDelay: "160ms" } as React.CSSProperties}
      />
      {/* Bottom-right corner */}
      <path
        d="M274 372C288 371.4 300 372.2 307 370.8C308 362 307.5 350 308 339"
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray={cornerLen}
        strokeDashoffset={drawn ? 0 : cornerLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "560ms", transitionDelay: "220ms" } as React.CSSProperties}
      />
    </svg>
  )
}

/**
 * Translucent archival drafting-tape corner strip rotated gently (1.8deg to 3deg).
 */
export function CraftTape({
  position = "top-center",
  className = "",
}: {
  position?: "top-center" | "top-left" | "top-right"
  className?: string
}) {
  const positionStyles = {
    "top-center": "-top-3 left-1/2 -translate-x-1/2 -rotate-2",
    "top-left": "-top-2.5 left-4 -rotate-3",
    "top-right": "-top-2.5 right-4 rotate-2",
  }[position]

  return <span aria-hidden="true" className={`craft-tape ${positionStyles} ${className}`} />
}

/**
 * Tactile rubber-stamp label using the hand-lettered Kalam face for short annotations only.
 */
export function CraftStamp({
  children,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode
  className?: string
  variant?: "default" | "hero"
}) {
  const base = variant === "hero" ? "craft-stamp-hero" : "craft-stamp"
  return (
    <span className={`${base} craft-stamp-hover stamp-enter type-hand ${className}`}>
      {children}
    </span>
  )
}
