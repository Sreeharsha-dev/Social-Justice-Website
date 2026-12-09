import { NextResponse } from "next/server"
import { getCareers, getEvents, getGalleryItems, getStatistics } from "@/lib/db"

export const dynamic = "force-dynamic"

// Public read-only snapshot of all content managed from the admin portal.
export async function GET() {
  try {
    const [events, galleryItems, careers, statistics] = await Promise.all([
      getEvents(),
      getGalleryItems(),
      getCareers(),
      getStatistics(),
    ])

    return NextResponse.json({ events, galleryItems, careers, statistics })
  } catch (error) {
    console.error("Error loading site data:", error)
    return NextResponse.json({ error: "Failed to load site data" }, { status: 500 })
  }
}
