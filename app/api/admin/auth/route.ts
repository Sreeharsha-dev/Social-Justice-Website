import { randomUUID } from "node:crypto"
import { NextResponse } from "next/server"

// POST: Authenticate admin user
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = typeof body?.password === "string" ? body.password : ""

    const expectedEmail = (process.env.ADMIN_EMAIL || "nareshroy4u@gmail.com").trim().toLowerCase()
    const expectedPassword = process.env.ADMIN_PASSWORD || "Naresh@2027"

    if (email === expectedEmail && password === expectedPassword) {
      return NextResponse.json({
        success: true,
        user: {
          id: "1",
          email: expectedEmail,
          name: "Naresh Babu Reddycherla",
        },
        token: randomUUID(),
      })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    console.error("Error during authentication:", error)
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 })
  }
}

