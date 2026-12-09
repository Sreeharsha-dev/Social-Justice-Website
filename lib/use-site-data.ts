"use client"

import { createContext, useContext } from "react"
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

/**
 * Populated in the root layout with server-loaded content, then refreshed by
 * the provider whenever the visitor navigates to another page.
 */
export const SiteDataContext = createContext<SiteData>(fallbackSiteData)

export function useSiteData(): SiteData {
  return useContext(SiteDataContext)
}
