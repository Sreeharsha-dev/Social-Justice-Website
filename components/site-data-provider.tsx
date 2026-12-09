"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { SiteDataContext, type SiteData } from "@/lib/use-site-data"

function isSiteData(value: unknown): value is SiteData {
  if (!value || typeof value !== "object") return false
  const candidate = value as Partial<SiteData>
  return (
    Array.isArray(candidate.events) &&
    Array.isArray(candidate.galleryItems) &&
    Array.isArray(candidate.careers) &&
    Array.isArray(candidate.statistics)
  )
}

export function SiteDataProvider({
  initialData,
  children,
}: {
  initialData: SiteData
  children: React.ReactNode
}) {
  const [data, setData] = useState<SiteData>(initialData)
  const pathname = usePathname()

  useEffect(() => {
    let isMounted = true

    fetch("/api/site-data", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return null
        return (await response.json()) as unknown
      })
      .then((payload) => {
        if (isMounted && isSiteData(payload)) {
          setData({
            events: payload.events,
            galleryItems: payload.galleryItems,
            careers: payload.careers,
            statistics: payload.statistics,
          })
        }
      })
      .catch(() => {
        // Keep the server-rendered content if the refresh fails.
      })

    return () => {
      isMounted = false
    }
  }, [pathname])

  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>
}
