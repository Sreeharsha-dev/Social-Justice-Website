// File-backed data store used by the public site and the admin portal.
// Data is persisted to data/site-data.json so admin changes survive refreshes.
// On hosts with a read-only project directory (for example Vercel), it falls
// back to a writable temporary directory when VERCEL is set.

import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { randomUUID } from "node:crypto"
import {
  defaultCareers,
  defaultEvents,
  defaultGalleryItems,
  defaultStatistics,
} from "@/lib/site-defaults"
import type {
  SiteCareer,
  SiteEvent,
  SiteGalleryItem,
  SiteMessage,
  SiteStatistic,
} from "@/lib/site-types"

export type ContactSubmission = SiteMessage
export type GalleryItem = SiteGalleryItem
export type Event = SiteEvent
export type Career = SiteCareer
export type Statistic = SiteStatistic

type StoreData = {
  events: SiteEvent[]
  galleryItems: SiteGalleryItem[]
  careers: SiteCareer[]
  statistics: SiteStatistic[]
  contactSubmissions: SiteMessage[]
}

const DATA_DIR =
  process.env.SITE_DATA_DIR?.trim() ||
  (process.env.VERCEL
    ? path.join(os.tmpdir(), "sjf-site-data")
    : path.join(process.cwd(), "data"))
const DATA_FILE = path.join(DATA_DIR, "site-data.json")

function cloneCareer(career: SiteCareer): SiteCareer {
  return {
    ...career,
    responsibilities: [...career.responsibilities],
    requirements: [...career.requirements],
  }
}

function createSeedStore(): StoreData {
  return {
    events: defaultEvents.map((item) => ({ ...item })),
    galleryItems: defaultGalleryItems.map((item) => ({ ...item })),
    careers: defaultCareers.map(cloneCareer),
    statistics: defaultStatistics.map((item) => ({ ...item })),
    contactSubmissions: [],
  }
}

function normalizeStore(raw: Partial<StoreData> | null | undefined): StoreData {
  return {
    events: Array.isArray(raw?.events) ? raw.events : defaultEvents.map((item) => ({ ...item })),
    galleryItems: Array.isArray(raw?.galleryItems)
      ? raw.galleryItems
      : defaultGalleryItems.map((item) => ({ ...item })),
    careers: Array.isArray(raw?.careers) ? raw.careers : defaultCareers.map(cloneCareer),
    statistics: Array.isArray(raw?.statistics)
      ? raw.statistics
      : defaultStatistics.map((item) => ({ ...item })),
    contactSubmissions: Array.isArray(raw?.contactSubmissions) ? raw.contactSubmissions : [],
  }
}

async function saveStore(data: StoreData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8")
}

async function loadStore(): Promise<StoreData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8")
    return normalizeStore(JSON.parse(raw.replace(/^\uFEFF/, "")) as Partial<StoreData>)
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code

    if (code === "ENOENT") {
      const seeded = createSeedStore()
      await saveStore(seeded)
      return seeded
    }

    if (error instanceof SyntaxError) {
      const backupFile = `${DATA_FILE}.corrupt-${Date.now()}`
      await fs.rename(DATA_FILE, backupFile).catch(() => undefined)
      const seeded = createSeedStore()
      await saveStore(seeded)
      return seeded
    }

    throw error
  }
}

// Serialize every read/write so concurrent requests cannot clobber each other.
let queue: Promise<unknown> = Promise.resolve()

function runExclusive<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task, task)
  queue = result.then(
    () => undefined,
    () => undefined,
  )
  return result
}

/* ------------------------------- Events -------------------------------- */

export async function getEvents(): Promise<SiteEvent[]> {
  return runExclusive(async () => (await loadStore()).events)
}

export async function createEvent(data: Omit<SiteEvent, "id">): Promise<SiteEvent> {
  return runExclusive(async () => {
    const store = await loadStore()
    const event: SiteEvent = { ...data, id: randomUUID() }
    store.events.unshift(event)
    await saveStore(store)
    return event
  })
}

export async function updateEvent(
  id: string,
  data: Partial<Omit<SiteEvent, "id">>,
): Promise<SiteEvent | null> {
  return runExclusive(async () => {
    const store = await loadStore()
    const index = store.events.findIndex((item) => item.id === id)
    if (index === -1) return null
    store.events[index] = { ...store.events[index], ...data, id }
    await saveStore(store)
    return store.events[index]
  })
}

export async function deleteEvent(id: string): Promise<boolean> {
  return runExclusive(async () => {
    const store = await loadStore()
    const next = store.events.filter((item) => item.id !== id)
    if (next.length === store.events.length) return false
    store.events = next
    await saveStore(store)
    return true
  })
}

/* ------------------------------- Gallery ------------------------------- */

export async function getGalleryItems(): Promise<SiteGalleryItem[]> {
  return runExclusive(async () => (await loadStore()).galleryItems)
}

export async function createGalleryItem(
  data: Omit<SiteGalleryItem, "id">,
): Promise<SiteGalleryItem> {
  return runExclusive(async () => {
    const store = await loadStore()
    const item: SiteGalleryItem = { ...data, id: randomUUID() }
    store.galleryItems.unshift(item)
    await saveStore(store)
    return item
  })
}

export async function updateGalleryItem(
  id: string,
  data: Partial<Omit<SiteGalleryItem, "id">>,
): Promise<SiteGalleryItem | null> {
  return runExclusive(async () => {
    const store = await loadStore()
    const index = store.galleryItems.findIndex((item) => item.id === id)
    if (index === -1) return null
    store.galleryItems[index] = { ...store.galleryItems[index], ...data, id }
    await saveStore(store)
    return store.galleryItems[index]
  })
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  return runExclusive(async () => {
    const store = await loadStore()
    const next = store.galleryItems.filter((item) => item.id !== id)
    if (next.length === store.galleryItems.length) return false
    store.galleryItems = next
    await saveStore(store)
    return true
  })
}

/* ------------------------------- Careers ------------------------------- */

export async function getCareers(): Promise<SiteCareer[]> {
  return runExclusive(async () => (await loadStore()).careers)
}

export async function createCareer(data: Omit<SiteCareer, "id">): Promise<SiteCareer> {
  return runExclusive(async () => {
    const store = await loadStore()
    const career: SiteCareer = { ...data, id: randomUUID() }
    store.careers.unshift(career)
    await saveStore(store)
    return career
  })
}

export async function updateCareer(
  id: string,
  data: Partial<Omit<SiteCareer, "id">>,
): Promise<SiteCareer | null> {
  return runExclusive(async () => {
    const store = await loadStore()
    const index = store.careers.findIndex((item) => item.id === id)
    if (index === -1) return null
    store.careers[index] = { ...store.careers[index], ...data, id }
    await saveStore(store)
    return store.careers[index]
  })
}

export async function deleteCareer(id: string): Promise<boolean> {
  return runExclusive(async () => {
    const store = await loadStore()
    const next = store.careers.filter((item) => item.id !== id)
    if (next.length === store.careers.length) return false
    store.careers = next
    await saveStore(store)
    return true
  })
}

/* ----------------------------- Statistics ------------------------------ */

export async function getStatistics(): Promise<SiteStatistic[]> {
  return runExclusive(async () => (await loadStore()).statistics)
}

export async function saveStatistics(statistics: SiteStatistic[]): Promise<SiteStatistic[]> {
  return runExclusive(async () => {
    const store = await loadStore()
    store.statistics = statistics.map((stat) => ({
      id: stat.id || randomUUID(),
      value: Number.isFinite(Number(stat.value)) ? Number(stat.value) : 0,
      label: String(stat.label ?? "").trim(),
      suffix: String(stat.suffix ?? ""),
    }))
    await saveStore(store)
    return store.statistics
  })
}

/* --------------------------- Contact messages -------------------------- */

export async function saveContactSubmission(
  data: Omit<SiteMessage, "id" | "createdAt" | "read">,
): Promise<SiteMessage> {
  return runExclusive(async () => {
    const store = await loadStore()
    const submission: SiteMessage = {
      id: randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
      read: false,
    }
    store.contactSubmissions.unshift(submission)
    await saveStore(store)
    return submission
  })
}

export async function getContactSubmissions(): Promise<SiteMessage[]> {
  return runExclusive(async () => (await loadStore()).contactSubmissions)
}

export async function markContactSubmissionAsRead(id: string): Promise<boolean> {
  return runExclusive(async () => {
    const store = await loadStore()
    const submission = store.contactSubmissions.find((item) => item.id === id)
    if (!submission) return false
    submission.read = true
    await saveStore(store)
    return true
  })
}

export async function deleteContactSubmission(id: string): Promise<boolean> {
  return runExclusive(async () => {
    const store = await loadStore()
    const next = store.contactSubmissions.filter((item) => item.id !== id)
    if (next.length === store.contactSubmissions.length) return false
    store.contactSubmissions = next
    await saveStore(store)
    return true
  })
}
