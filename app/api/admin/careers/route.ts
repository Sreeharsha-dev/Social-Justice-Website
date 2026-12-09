import { NextResponse } from "next/server"
import { createCareer, deleteCareer, getCareers, updateCareer } from "@/lib/db"
import type { SiteCareer } from "@/lib/site-types"

export const dynamic = "force-dynamic"

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function readStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.map((item) => readString(item)).filter(Boolean)
}

function parseCareerPayload(data: unknown): Omit<SiteCareer, "id"> | null {
  if (!data || typeof data !== "object") return null
  const body = data as Record<string, unknown>

  const title = readString(body.title)
  const type = body.type === "volunteer" ? "volunteer" : body.type === "job" ? "job" : null
  const description = readString(body.description)
  const responsibilities = readStringList(body.responsibilities)
  const requirements = readStringList(body.requirements)

  if (!title || !type || !description || responsibilities.length === 0 || requirements.length === 0) {
    return null
  }

  return {
    title,
    type,
    location: readString(body.location) || "Tirupati, Andhra Pradesh, India",
    department: readString(body.department) || (type === "job" ? "Legal" : "Community Outreach"),
    postedDate:
      readString(body.postedDate) ||
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    description,
    responsibilities,
    requirements,
  }
}

// GET: Fetch all career opportunities
export async function GET() {
  try {
    const careers = await getCareers()
    return NextResponse.json({ careers })
  } catch (error) {
    console.error("Error fetching careers:", error)
    return NextResponse.json({ error: "Failed to fetch careers" }, { status: 500 })
  }
}

// POST: Create a new career opportunity
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const payload = parseCareerPayload(data)

    if (!payload) {
      return NextResponse.json(
        {
          error:
            "Title, role type, description, and at least one responsibility and requirement are required.",
        },
        { status: 400 },
      )
    }

    const career = await createCareer(payload)
    return NextResponse.json({ success: true, data: career }, { status: 201 })
  } catch (error) {
    console.error("Error creating career:", error)
    return NextResponse.json({ error: "Failed to create career" }, { status: 500 })
  }
}

// PUT: Update an existing career opportunity
export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const id = data && typeof data.id === "string" ? data.id : ""
    const payload = parseCareerPayload(data)

    if (!id) {
      return NextResponse.json({ error: "Missing career ID" }, { status: 400 })
    }

    if (!payload) {
      return NextResponse.json(
        {
          error:
            "Title, role type, description, and at least one responsibility and requirement are required.",
        },
        { status: 400 },
      )
    }

    const career = await updateCareer(id, payload)
    if (!career) {
      return NextResponse.json({ error: "Career opportunity not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: career })
  } catch (error) {
    console.error("Error updating career:", error)
    return NextResponse.json({ error: "Failed to update career" }, { status: 500 })
  }
}

// DELETE: Remove a career opportunity
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Missing career ID" }, { status: 400 })
    }

    const deleted = await deleteCareer(id)
    if (!deleted) {
      return NextResponse.json({ error: "Career opportunity not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting career:", error)
    return NextResponse.json({ error: "Failed to delete career" }, { status: 500 })
  }
}
