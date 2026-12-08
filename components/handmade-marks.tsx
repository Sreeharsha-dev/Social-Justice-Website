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

    if (reducedMotion || typeof IntersectionObserver === "undefined" || immediate) {
      setDrawn(true)
      return
    }

    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      setDrawn(true)
      return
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
      { threshold: 0.05, rootMargin: "140px 0px" },
    )

    observer.observe(el)
    const fallback = window.setTimeout(finish, 1200)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [immediate])

  return { ref, drawn }
}

/**
 * Hand-drawn ink underline that sweeps in with stroke-dashoffset.
 * Signature moment on hero (1050ms) or gentle reveal on section headings (560ms).
 */
export function HandUnderline({
  className = "",
  immediate = false,
  durationMs = 1050,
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
        d="M3 12.5C44 5.5 118 3.2 217 10.2"
        stroke={color}
        strokeWidth="3.2"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={{ "--stroke-duration": `${durationMs}ms` } as React.CSSProperties}
      />
      <path
        d="M28 15.8C86 11.4 148 11.2 198 14.2"
        stroke={color}
        strokeWidth="1.6"
        strokeOpacity="0.58"
        strokeDasharray={pathLength}
        strokeDashoffset={drawn ? 0 : pathLength}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": `${Math.round(durationMs * 1.08)}ms`,
            transitionDelay: "120ms",
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Hand-drawn oval ink loop circling a key word or number.
 */
export function HandCircle({
  className = "",
  immediate = false,
  durationMs = 960,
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
      className={`pointer-events-none absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)] overflow-visible ${className}`}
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
 * Hand-sketched chapter divider with an organic ink wave and central diamond mark.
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
      viewBox="0 0 320 16"
      fill="none"
      aria-hidden="true"
      className={`w-48 sm:w-64 h-4 overflow-visible ${className}`}
    >
      <path
        d="M2 8.5C44 6.5 92 10.5 142 8"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray={lineLen}
        strokeDashoffset={drawn ? 0 : lineLen}
        className="hand-stroke"
        style={{ "--stroke-duration": "480ms" } as React.CSSProperties}
      />
      <path
        d="M154 8L160 3.5L166 8L160 12.5Z"
        stroke={accent}
        strokeWidth="1.6"
        strokeDasharray={60}
        strokeDashoffset={drawn ? 0 : 60}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": "380ms",
            transitionDelay: "140ms",
          } as React.CSSProperties
        }
      />
      <path
        d="M178 8C224 6 272 10.2 318 7.6"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray={lineLen}
        strokeDashoffset={drawn ? 0 : lineLen}
        className="hand-stroke"
        style={
          {
            "--stroke-duration": "510ms",
            transitionDelay: "180ms",
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Curved hand-drawn ink arrow guiding attention from a handwritten note to a key action.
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
            "--stroke-duration": "360ms",
            transitionDelay: `${Math.round(durationMs * 0.55)}ms`,
          } as React.CSSProperties
        }
      />
    </svg>
  )
}

/**
 * Translucent masking-tape corner strip rotated gently (1.5deg to 3deg).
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
 * Tactile rubber-stamp label using the hand-lettered Caveat face for short annotations only.
 */
export function CraftStamp({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span className={`craft-stamp craft-stamp-hover stamp-enter type-hand ${className}`}>
      {children}
    </span>
  )
}
