import { NextResponse } from "next/server"
import { getStatistics, saveStatistics } from "@/lib/db"
import type { SiteStatistic } from "@/lib/site-types"

export const dynamic = "force-dynamic"

function parseStatistics(data: unknown): SiteStatistic[] | null {
  if (!data || typeof data !== "object") return null
  const body = data as { statistics?: unknown }
  if (!Array.isArray(body.statistics) || body.statistics.length === 0) return null

  return body.statistics.map((item, index) => {
    const record = (item ?? {}) as Record<string, unknown>
    const parsedValue =
      typeof record.value === "number" ? record.value : Number.parseInt(String(record.value ?? ""), 10)

    return {
      id: typeof record.id === "string" && record.id ? record.id : `stat-${index + 1}`,
      value: Number.isFinite(parsedValue) ? parsedValue : 0,
      label: typeof record.label === "string" ? record.label.trim() : "",
      suffix: typeof record.suffix === "string" ? record.suffix.trim() : "",
    }
  })
}

// GET: Fetch all statistics
export async function GET() {
  try {
    const statistics = await getStatistics()
    return NextResponse.json({ statistics })
  } catch (error) {
    console.error("Error fetching statistics:", error)
    return NextResponse.json({ error: "Failed to fetch statistics" }, { status: 500 })
  }
}

// PUT: Update statistics
export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const statistics = parseStatistics(data)

    if (!statistics) {
      return NextResponse.json({ error: "Invalid statistics data" }, { status: 400 })
    }

    const updatedStatistics = await saveStatistics(statistics)
    return NextResponse.json({ success: true, data: updatedStatistics })
  } catch (error) {
    console.error("Error updating statistics:", error)
    return NextResponse.json({ error: "Failed to update statistics" }, { status: 500 })
  }
}
