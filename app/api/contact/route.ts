import { NextResponse } from "next/server"
import { saveContactSubmission } from "@/lib/db"
import { sendContactEmails, SmtpConfigError } from "@/lib/mailer"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const name = typeof data?.name === "string" ? data.name.trim() : ""
    const email = typeof data?.email === "string" ? data.email.trim() : ""
    const phone = typeof data?.phone === "string" ? data.phone.trim() : ""
    const subject = typeof data?.subject === "string" ? data.subject.trim() : ""
    const message = typeof data?.message === "string" ? data.message.trim() : ""

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 })
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 },
      )
    }

    const submission = await saveContactSubmission({
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
    })

    await sendContactEmails({
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
    })

    return NextResponse.json({ success: true, emailSent: true, data: submission }, { status: 201 })
  } catch (error) {
    if (error instanceof SmtpConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 })
    }

    console.error("Error processing contact submission:", error)
    return NextResponse.json(
      { error: "Unable to send email right now. Please verify your SMTP configuration and try again." },
      { status: 502 },
    )
  }
}
