"use client"

import { useEffect, useState } from "react"
import {
  defaultCareers,
  defaultEvents,
  defaultGalleryItems,
  defaultStatistics,
} from "@/lib/site-defaults"
import type { SiteCareer, SiteEvent, SiteGalleryItem, SiteStatistic } from "@/lib/site-types"

export interface SiteData {
  events: SiteEvent[]
  galleryItems: SiteGalleryItem[]
  careers: SiteCareer[]
  statistics: SiteStatistic[]
}

export const fallbackSiteData: SiteData = {
  events: defaultEvents,
  galleryItems: defaultGalleryItems,
  careers: defaultCareers,
  statistics: defaultStatistics,
}

let cachedSiteData: SiteData = fallbackSiteData
let inFlightRequest: Promise<SiteData> | null = null
const subscribers = new Set<(data: SiteData) => void>()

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

function loadSiteData(): Promise<SiteData> {
  if (inFlightRequest) return inFlightRequest

  inFlightRequest = fetch("/api/site-data", { cache: "no-store" })
    .then(async (response) => {
      if (!response.ok) return cachedSiteData
      const payload: unknown = await response.json()
      if (!isSiteData(payload)) return cachedSiteData

      cachedSiteData = {
        events: payload.events,
        galleryItems: payload.galleryItems,
        careers: payload.careers,
        statistics: payload.statistics,
      }
      subscribers.forEach((subscriber) => subscriber(cachedSiteData))
      return cachedSiteData
    })
    .catch(() => cachedSiteData)
    .finally(() => {
      inFlightRequest = null
    })

  return inFlightRequest
}

/**
 * Loads content managed by the admin portal. Every mounted consumer also
 * requests a fresh snapshot, so changes appear as soon as the page loads.
 */
export function useSiteData(): SiteData {
  const [data, setData] = useState<SiteData>(cachedSiteData)

  useEffect(() => {
    let isMounted = true
    subscribers.add(setData)

    loadSiteData().then((next) => {
      if (isMounted) setData(next)
    })

    return () => {
      isMounted = false
      subscribers.delete(setData)
    }
  }, [])

  return data
}
