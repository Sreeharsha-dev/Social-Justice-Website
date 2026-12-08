import { NextResponse } from "next/server"
import { sendCareerApplicationEmails, SmtpConfigError } from "@/lib/mailer"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const roleTitle = typeof data?.roleTitle === "string" ? data.roleTitle.trim() : ""
    const roleType =
      data?.roleType === "job" || data?.roleType === "volunteer" ? data.roleType : "general"
    const department = typeof data?.department === "string" ? data.department.trim() : ""
    const name = typeof data?.name === "string" ? data.name.trim() : ""
    const email = typeof data?.email === "string" ? data.email.trim() : ""
    const phone = typeof data?.phone === "string" ? data.phone.trim() : ""
    const location = typeof data?.location === "string" ? data.location.trim() : ""
    const experience = typeof data?.experience === "string" ? data.experience.trim() : ""
    const portfolioUrl = typeof data?.portfolioUrl === "string" ? data.portfolioUrl.trim() : ""
    const coverLetter = typeof data?.coverLetter === "string" ? data.coverLetter.trim() : ""

    if (!roleTitle || !name || !email || !phone || !coverLetter) {
      return NextResponse.json({ error: "Please complete all required application fields." }, { status: 400 })
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 })
    }

    if (coverLetter.length < 15) {
      return NextResponse.json(
        { error: "Please write at least 15 characters about your interest or background." },
        { status: 400 },
      )
    }

    await sendCareerApplicationEmails({
      roleTitle,
      roleType,
      department: department || undefined,
      name,
      email,
      phone,
      location: location || undefined,
      experience: experience || undefined,
      portfolioUrl: portfolioUrl || undefined,
      coverLetter,
    })

    return NextResponse.json({ success: true, emailSent: true }, { status: 201 })
  } catch (error) {
    if (error instanceof SmtpConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 })
    }

    console.error("Error processing career application:", error)
    return NextResponse.json(
      { error: "Unable to send application email right now. Please verify your SMTP configuration and try again." },
      { status: 502 },
    )
  }
}
