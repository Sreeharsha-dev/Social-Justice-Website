import { NextResponse } from "next/server"
import {
  createGalleryItem,
  deleteGalleryItem,
  getGalleryItems,
  updateGalleryItem,
} from "@/lib/db"

export const dynamic = "force-dynamic"

type GalleryPayload = {
  title: string
  date: string
  location: string
  image: string
  description: string
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function todayLabel(): string {
  return new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function parseGalleryPayload(data: unknown): GalleryPayload | null {
  if (!data || typeof data !== "object") return null
  const body = data as Record<string, unknown>

  const title = readString(body.title)
  const image = readString(body.image)
  const description = readString(body.description)

  if (!title || !image || !description) return null

  return {
    title,
    date: readString(body.date) || todayLabel(),
    location: readString(body.location) || "Tirupati",
    image,
    description,
  }
}

// GET: Fetch all gallery items
export async function GET() {
  try {
    const galleryItems = await getGalleryItems()
    return NextResponse.json({ galleryItems })
  } catch (error) {
    console.error("Error fetching gallery items:", error)
    return NextResponse.json({ error: "Failed to fetch gallery items" }, { status: 500 })
  }
}

// POST: Create a new gallery item
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const payload = parseGalleryPayload(data)

    if (!payload) {
      return NextResponse.json(
        { error: "Title, image, and description are required." },
        { status: 400 },
      )
    }

    const galleryItem = await createGalleryItem(payload)
    return NextResponse.json({ success: true, data: galleryItem }, { status: 201 })
  } catch (error) {
    console.error("Error creating gallery item:", error)
    return NextResponse.json({ error: "Failed to create gallery item" }, { status: 500 })
  }
}

// PUT: Update an existing gallery item
export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const id = data && typeof data.id === "string" ? data.id : ""
    const payload = parseGalleryPayload(data)

    if (!id) {
      return NextResponse.json({ error: "Missing gallery item ID" }, { status: 400 })
    }

    if (!payload) {
      return NextResponse.json(
        { error: "Title, image, and description are required." },
        { status: 400 },
      )
    }

    const galleryItem = await updateGalleryItem(id, payload)
    if (!galleryItem) {
      return NextResponse.json({ error: "Gallery item not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: galleryItem })
  } catch (error) {
    console.error("Error updating gallery item:", error)
    return NextResponse.json({ error: "Failed to update gallery item" }, { status: 500 })
  }
}

// DELETE: Remove a gallery item
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Missing gallery item ID" }, { status: 400 })
    }

    const deleted = await deleteGalleryItem(id)
    if (!deleted) {
      return NextResponse.json({ error: "Gallery item not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting gallery item:", error)
    return NextResponse.json({ error: "Failed to delete gallery item" }, { status: 500 })
  }
}
