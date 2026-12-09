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

    // Save first so the message always appears in the admin inbox, even if the
    // SMTP notification fails. Never reject the submission after it is stored,
    // otherwise visitors resubmit and create duplicates.
    const submission = await saveContactSubmission({
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
    })

    let emailSent = true
    try {
      await sendContactEmails({
        name,
        email,
        phone: phone || undefined,
        subject,
        message,
      })
    } catch (emailError) {
      emailSent = false
      if (emailError instanceof SmtpConfigError) {
        console.warn("Contact message saved, but SMTP is not configured:", emailError.message)
      } else {
        console.error("Contact message saved, but the email notification failed:", emailError)
      }
    }

    return NextResponse.json({ success: true, emailSent, data: submission }, { status: 201 })
  } catch (error) {
    console.error("Error processing contact submission:", error)
    return NextResponse.json(
      { error: "Unable to save your message right now. Please try again in a moment." },
      { status: 500 },
    )
  }
}
