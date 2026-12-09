import { NextResponse } from "next/server"
import { createEvent, deleteEvent, getEvents, updateEvent } from "@/lib/db"

export const dynamic = "force-dynamic"

type EventPayload = {
  title: string
  date: string
  time: string
  location: string
  image: string
  description: string
  details: string
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function parseEventPayload(data: unknown): EventPayload | null {
  if (!data || typeof data !== "object") return null
  const body = data as Record<string, unknown>

  const title = readString(body.title)
  const date = readString(body.date)
  const location = readString(body.location)
  const description = readString(body.description)

  if (!title || !date || !location || !description) return null

  return {
    title,
    date,
    time: readString(body.time) || "10:00 AM to 12:00 PM",
    location,
    image: readString(body.image) || "/images/gallery-1.jpg",
    description,
    details: readString(body.details),
  }
}

// GET: Fetch all events
export async function GET() {
  try {
    const events = await getEvents()
    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 })
  }
}

// POST: Create a new event
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const payload = parseEventPayload(data)

    if (!payload) {
      return NextResponse.json(
        { error: "Title, date, location, and description are required." },
        { status: 400 },
      )
    }

    const event = await createEvent(payload)
    return NextResponse.json({ success: true, data: event }, { status: 201 })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 })
  }
}

// PUT: Update an existing event
export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const id = data && typeof data.id === "string" ? data.id : ""
    const payload = parseEventPayload(data)

    if (!id) {
      return NextResponse.json({ error: "Missing event ID" }, { status: 400 })
    }

    if (!payload) {
      return NextResponse.json(
        { error: "Title, date, location, and description are required." },
        { status: 400 },
      )
    }

    const event = await updateEvent(id, payload)
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: event })
  } catch (error) {
    console.error("Error updating event:", error)
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 })
  }
}

// DELETE: Remove an event
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Missing event ID" }, { status: 400 })
    }

    const deleted = await deleteEvent(id)
    if (!deleted) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting event:", error)
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 })
  }
}
