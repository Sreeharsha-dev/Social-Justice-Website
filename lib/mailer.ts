import fs from "node:fs"
import path from "node:path"
import nodemailer from "nodemailer"

export class SmtpConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "SmtpConfigError"
  }
}

interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  fromName: string
  fromEmail: string
  adminEmail: string
  ccEmail?: string
}

export interface ContactEmailPayload {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export interface CareerApplicationPayload {
  roleTitle: string
  roleType: "job" | "volunteer" | "general"
  department?: string
  name: string
  email: string
  phone: string
  location?: string
  experience?: string
  portfolioUrl?: string
  coverLetter: string
}

interface EmailField {
  label: string
  value: string
  href?: string
}

interface NextStepItem {
  step: string
  title: string
  detail: string
}

const LOGO_CID = "forum-logo@sjf"
let cachedLogoBuffer: Buffer | null | undefined

function getLogoBuffer(): Buffer | null {
  if (cachedLogoBuffer !== undefined) return cachedLogoBuffer
  const candidate = path.join(process.cwd(), "public", "images", "email-logo.png")
  if (fs.existsSync(candidate)) {
    cachedLogoBuffer = fs.readFileSync(candidate)
  } else {
    cachedLogoBuffer = null
  }
  return cachedLogoBuffer
}

function isUnconfiguredValue(value: string | undefined): boolean {
  if (!value) return true
  const trimmed = value.trim()
  return (
    trimmed.length === 0 ||
    trimmed.startsWith("your_") ||
    trimmed === "example@example.com"
  )
}

function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim()
  const portRaw = process.env.SMTP_PORT?.trim()
  const port = portRaw ? Number.parseInt(portRaw, 10) : 587
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase()
  const secure = secureEnv ? secureEnv === "true" : port === 465
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()

  if (isUnconfiguredValue(host) || isUnconfiguredValue(user) || isUnconfiguredValue(pass)) {
    throw new SmtpConfigError(
      "SMTP email service is not configured yet. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.local.",
    )
  }

  if (!Number.isFinite(port) || port <= 0) {
    throw new SmtpConfigError("Invalid SMTP_PORT configuration in .env.local.")
  }

  const fromName = process.env.SMTP_FROM_NAME?.trim() || "Social Justice & Legal Rights Forum"
  const fromEmail = !isUnconfiguredValue(process.env.SMTP_FROM_EMAIL)
    ? process.env.SMTP_FROM_EMAIL!.trim()
    : user!
  const adminEmail = !isUnconfiguredValue(process.env.SMTP_ADMIN_EMAIL)
    ? process.env.SMTP_ADMIN_EMAIL!.trim()
    : user!
  const rawCc = process.env.SMTP_CC_EMAIL?.trim()
  const ccEmail = !isUnconfiguredValue(rawCc) && rawCc!.toLowerCase() !== adminEmail.toLowerCase()
    ? rawCc!
    : undefined

  return {
    host: host!,
    port,
    secure,
    user: user!,
    pass: pass!,
    fromName,
    fromEmail,
    adminEmail,
    ccEmail,
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatMultilineHtml(input: string): string {
  return escapeHtml(input).replace(/\r?\n/g, "<br />")
}

function safeExternalUrl(url: string | undefined): string | undefined {
  if (!url) return undefined
  const trimmed = url.trim()
  if (/^https?:\/\/\S+$/i.test(trimmed)) return trimmed
  return undefined
}

function createReferenceCode(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  return `${prefix}-${stamp}`
}

const EMAIL_HEAD = `
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <style>
      @media only screen and (max-width: 600px) {
        .email-outer { padding: 16px 8px !important; }
        .email-pad { padding: 22px 20px !important; }
        .email-banner { padding: 12px 20px !important; }
        .meta-label { display: block !important; width: 100% !important; padding: 10px 0 2px !important; border-bottom: none !important; }
        .meta-value { display: block !important; width: 100% !important; padding: 0 0 10px !important; }
        .cta-cell { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }
        .cta-btn { display: block !important; text-align: center !important; }
      }
    </style>
  </head>
`

function renderLogoMark(hasLogo: boolean): string {
  if (hasLogo) {
    return `<img src="cid:${LOGO_CID}" alt="Social Justice &amp; Legal Rights Forum" width="44" height="44" style="display: block; width: 44px; height: 44px; border: 0; border-radius: 999px;" />`
  }
  return `
    <table role="presentation" border="0" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" valign="middle" bgcolor="#1B3D3A" style="width: 42px; height: 42px; border-radius: 999px; color: #FFFFFF; font-family: Georgia, 'Times New Roman', serif; font-size: 15px; font-weight: 700;">
          SJ
        </td>
      </tr>
    </table>
  `
}

function renderMetadataRows(fields: EmailField[]): string {
  const active = fields.filter((f) => f.value.trim().length > 0)
  return active
    .map((field, idx) => {
      const rowBorder = idx < active.length - 1 ? "border-bottom: 1px solid #EAECEF;" : ""
      const safeHref = field.href ? escapeHtml(field.href) : ""
      const valHtml = safeHref
        ? `<a href="${safeHref}" style="color: #1B3D3A; font-weight: 600; text-decoration: none; word-break: break-word;">${escapeHtml(field.value)}</a>`
        : `<span style="color: #111827; font-weight: 500; word-break: break-word;">${escapeHtml(field.value)}</span>`

      return `
        <tr>
          <td class="meta-label" width="140" valign="top" style="width: 140px; padding: 10px 12px 10px 0; ${rowBorder} font-size: 13px; line-height: 1.5; color: #6B7280; font-weight: 500;">
            ${escapeHtml(field.label)}
          </td>
          <td class="meta-value" valign="top" style="padding: 10px 0; ${rowBorder} font-size: 14px; line-height: 1.5;">
            ${valHtml}
          </td>
        </tr>
      `
    })
    .join("")
}

function renderConfirmationEmail({
  hasLogo,
  preheader,
  referenceCode,
  eyebrow,
  heading,
  greeting,
  intro,
  fields,
  quoteLabel,
  quoteBody,
  nextSteps,
  closingNote,
}: {
  hasLogo: boolean
  preheader: string
  referenceCode: string
  eyebrow: string
  heading: string
  greeting: string
  intro: string
  fields: EmailField[]
  quoteLabel: string
  quoteBody: string
  nextSteps: NextStepItem[]
  closingNote: string
}): string {
  const stepsRows = nextSteps
    .map(
      (item, idx) => `
        <tr>
          <td width="32" valign="top" style="width: 32px; padding-top: ${idx === 0 ? "0" : "12px"};">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0">
              <tr>
                <td align="center" valign="middle" bgcolor="#1B3D3A" style="width: 22px; height: 22px; border-radius: 999px; color: #FFFFFF; font-size: 11px; font-weight: 700; line-height: 22px;">
                  ${escapeHtml(item.step)}
                </td>
              </tr>
            </table>
          </td>
          <td valign="top" style="padding: ${idx === 0 ? "0" : "12px"} 0 0 8px;">
            <div style="font-size: 14px; font-weight: 600; color: #111827; line-height: 1.4;">
              ${escapeHtml(item.title)}
            </div>
            <div style="font-size: 13.5px; color: #4B5563; line-height: 1.55; margin-top: 2px;">
              ${escapeHtml(item.detail)}
            </div>
          </td>
        </tr>
      `,
    )
    .join("")

  return `<!DOCTYPE html>
<html lang="en">
${EMAIL_HEAD}
<body style="margin: 0; padding: 0; background-color: #F4F5F7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111827; -webkit-font-smoothing: antialiased;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" class="email-outer" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#F4F5F7" style="background-color: #F4F5F7; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px;">
          <!-- Header -->
          <tr>
            <td class="email-pad" style="padding: 28px 36px 22px; border-bottom: 1px solid #EAECEF;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="44" valign="middle" style="width: 44px;">
                    ${renderLogoMark(hasLogo)}
                  </td>
                  <td valign="middle" style="padding-left: 14px;">
                    <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 16px; font-weight: 700; color: #111827; line-height: 1.25;">
                      Social Justice &amp; Legal Rights Forum
                    </div>
                    <div style="font-size: 12.5px; color: #6B7280; margin-top: 2px;">
                      Tirupati, Andhra Pradesh, India
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td class="email-pad" style="padding: 32px 36px;">
              <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #065F46; margin-bottom: 8px;">
                ${escapeHtml(eyebrow)} · ${escapeHtml(referenceCode)}
              </div>

              <h1 style="margin: 0 0 16px; font-size: 22px; line-height: 1.3; font-weight: 700; color: #111827; letter-spacing: -0.015em;">
                ${escapeHtml(heading)}
              </h1>

              <p style="margin: 0 0 10px; font-size: 15.5px; font-weight: 600; color: #111827; line-height: 1.5;">
                ${escapeHtml(greeting)}
              </p>

              <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.65; color: #374151;">
                ${escapeHtml(intro)}
              </p>

              <!-- Receipt-Style Summary -->
              <div style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #6B7280; padding-bottom: 6px; border-bottom: 2px solid #1B3D3A;">
                Submission Summary
              </div>
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 22px;">
                ${renderMetadataRows(fields)}
              </table>

              <!-- Quoted Message / Cover Note -->
              <div style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #6B7280; margin-bottom: 8px;">
                ${escapeHtml(quoteLabel)}
              </div>
              <div style="border-left: 3px solid #1B3D3A; padding: 4px 0 4px 16px; margin-bottom: 26px; font-size: 14.5px; line-height: 1.65; color: #374151; word-break: break-word;">
                ${formatMultilineHtml(quoteBody)}
              </div>

              <!-- Next Steps -->
              <div style="background-color: #F9FAFB; border: 1px solid #EAECEF; border-radius: 6px; padding: 18px 20px; margin-bottom: 22px;">
                <div style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #4B5563; margin-bottom: 14px;">
                  What Happens Next
                </div>
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                  ${stepsRows}
                </table>
              </div>

              <p style="margin: 0; font-size: 13.5px; line-height: 1.6; color: #4B5563;">
                ${escapeHtml(closingNote)}
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="email-pad" bgcolor="#F9FAFB" style="padding: 20px 36px; background-color: #F9FAFB; border-top: 1px solid #EAECEF;">
              <div style="font-size: 13px; font-weight: 600; color: #111827; margin-bottom: 4px;">
                Social Justice &amp; Legal Rights Forum
              </div>
              <div style="font-size: 12.5px; line-height: 1.6; color: #6B7280;">
                Helpline: <a href="tel:+918711966999" style="color: #1B3D3A; font-weight: 600; text-decoration: none;">(+91) 87119 66999</a> · Mon–Fri 9:00 AM–5:00 PM IST, Sat 10:00 AM–2:00 PM IST
                <br />
                Non-Political · Non-Profit · Pro Bono Legal Rights Advocacy (Est. 2020)
              </div>
            </td>
          </tr>
        </table>

        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
          <tr>
            <td align="center" style="padding: 16px 12px 0; font-size: 12px; line-height: 1.5; color: #9CA3AF;">
              Automated confirmation email · Reference ${escapeHtml(referenceCode)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function renderNotificationEmail({
  hasLogo,
  preheader,
  bannerText,
  referenceCode,
  headline,
  subheadline,
  fields,
  messageLabel,
  messageBody,
  primaryBtnLabel,
  primaryBtnHref,
  secondaryBtnLabel,
  secondaryBtnHref,
}: {
  hasLogo: boolean
  preheader: string
  bannerText: string
  referenceCode: string
  headline: string
  subheadline: string
  fields: EmailField[]
  messageLabel: string
  messageBody: string
  primaryBtnLabel: string
  primaryBtnHref: string
  secondaryBtnLabel?: string
  secondaryBtnHref?: string
}): string {
  return `<!DOCTYPE html>
<html lang="en">
${EMAIL_HEAD}
<body style="margin: 0; padding: 0; background-color: #F4F5F7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111827; -webkit-font-smoothing: antialiased;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" class="email-outer" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#F4F5F7" style="background-color: #F4F5F7; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px;">
          <!-- Internal Operations Banner -->
          <tr>
            <td class="email-banner" bgcolor="#1B3D3A" style="background-color: #1B3D3A; padding: 12px 36px; border-radius: 8px 8px 0 0;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #FFFFFF;">
                    ${escapeHtml(bannerText)}
                  </td>
                  <td align="right" style="font-size: 11.5px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D1FAE5; white-space: nowrap;">
                    ${escapeHtml(referenceCode)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Snapshot Header -->
          <tr>
            <td class="email-pad" style="padding: 26px 36px 20px; border-bottom: 1px solid #EAECEF;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="44" valign="top" style="width: 44px; padding-top: 2px;">
                    ${renderLogoMark(hasLogo)}
                  </td>
                  <td valign="top" style="padding-left: 14px;">
                    <h1 style="margin: 0 0 4px; font-size: 21px; line-height: 1.3; font-weight: 700; color: #111827;">
                      ${escapeHtml(headline)}
                    </h1>
                    <div style="font-size: 14px; color: #4B5563; line-height: 1.45;">
                      ${escapeHtml(subheadline)}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details & Message -->
          <tr>
            <td class="email-pad" style="padding: 26px 36px 32px;">
              <div style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #6B7280; padding-bottom: 6px; border-bottom: 2px solid #EAECEF;">
                Submission Details
              </div>
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 22px;">
                ${renderMetadataRows(fields)}
              </table>

              <div style="font-size: 11.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #6B7280; margin-bottom: 8px;">
                ${escapeHtml(messageLabel)}
              </div>
              <div style="background-color: #F9FAFB; border: 1px solid #E5E7EB; border-left: 3px solid #AE4328; border-radius: 4px; padding: 16px 18px; margin-bottom: 26px; font-size: 14.5px; line-height: 1.65; color: #1F2937; word-break: break-word;">
                ${formatMultilineHtml(messageBody)}
              </div>

              <!-- Bulletproof CTA Row -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="cta-cell" align="center" bgcolor="#1B3D3A" style="border-radius: 6px;">
                    <a href="${escapeHtml(primaryBtnHref)}" class="cta-btn" style="display: inline-block; padding: 12px 24px; font-size: 14px; font-weight: 600; color: #FFFFFF; text-decoration: none; border-radius: 6px; border: 1px solid #1B3D3A;">
                      ${escapeHtml(primaryBtnLabel)}
                    </a>
                  </td>
                  ${
                    secondaryBtnLabel && secondaryBtnHref
                      ? `<td class="cta-cell" style="padding-left: 12px;" align="center">
                           <a href="${escapeHtml(secondaryBtnHref)}" class="cta-btn" style="display: inline-block; padding: 12px 20px; font-size: 14px; font-weight: 600; color: #111827; background-color: #F3F4F6; text-decoration: none; border-radius: 6px; border: 1px solid #D1D5DB;">
                             ${escapeHtml(secondaryBtnLabel)}
                           </a>
                         </td>`
                      : ""
                  }
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="email-pad" bgcolor="#F9FAFB" style="padding: 16px 36px; background-color: #F9FAFB; border-top: 1px solid #EAECEF; font-size: 12px; line-height: 1.55; color: #6B7280;">
              Social Justice &amp; Legal Rights Forum · Internal Portal Notification · Reply directly to respond to the sender.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildPlainText({
  referenceCode,
  heading,
  greeting,
  intro,
  fields,
  messageTitle,
  messageBody,
  footerNote,
}: {
  referenceCode: string
  heading: string
  greeting?: string
  intro: string
  fields: EmailField[]
  messageTitle: string
  messageBody: string
  footerNote: string
}): string {
  const fieldLines = fields
    .filter((f) => f.value.trim().length > 0)
    .map((f) => `${f.label}: ${f.value}`)
    .join("\n")

  return [
    "SOCIAL JUSTICE & LEGAL RIGHTS FORUM",
    `Reference ID: ${referenceCode}`,
    heading,
    "=".repeat(Math.min(heading.length, 60)),
    "",
    ...(greeting ? [greeting, ""] : []),
    intro,
    "",
    fieldLines,
    "",
    `${messageTitle}:`,
    messageBody,
    "",
    footerNote,
    "",
    "--",
    "Social Justice & Legal Rights Forum | Tirupati, Andhra Pradesh, India | (+91) 87119 66999",
  ].join("\n")
}

async function sendDualEmails({
  adminSubject,
  adminReplyTo,
  adminHtml,
  adminText,
  userTo,
  userSubject,
  userHtml,
  userText,
}: {
  adminSubject: string
  adminReplyTo: string
  adminHtml: string
  adminText: string
  userTo: string
  userSubject: string
  userHtml: string
  userText: string
}): Promise<void> {
  const config = getSmtpConfig()
  const logoBuffer = getLogoBuffer()

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  })

  const fromAddress = `"${config.fromName.replace(/"/g, "")}" <${config.fromEmail}>`
  const userReplyTo = config.ccEmail
    ? `${config.adminEmail}, ${config.ccEmail}`
    : config.adminEmail
  const inlineLogoAttachment = logoBuffer
    ? [
        {
          filename: "forum-logo.png",
          content: logoBuffer,
          cid: LOGO_CID,
          contentDisposition: "inline" as const,
          contentType: "image/png",
        },
      ]
    : undefined

  await Promise.all([
    transporter.sendMail({
      from: fromAddress,
      to: config.adminEmail,
      ...(config.ccEmail ? { cc: config.ccEmail } : {}),
      replyTo: adminReplyTo,
      subject: adminSubject,
      text: adminText,
      html: adminHtml,
      attachments: inlineLogoAttachment,
    }),
    transporter.sendMail({
      from: fromAddress,
      to: userTo,
      replyTo: userReplyTo,
      subject: userSubject,
      text: userText,
      html: userHtml,
      attachments: inlineLogoAttachment,
    }),
  ])
}

export async function sendContactEmails(data: ContactEmailPayload): Promise<void> {
  const ref = createReferenceCode("SJF-INQ")
  const submittedAt = `${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`
  const hasLogo = getLogoBuffer() !== null

  const adminFields: EmailField[] = [
    { label: "Name", value: data.name },
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    ...(data.phone?.trim()
      ? [{ label: "Phone", value: data.phone.trim(), href: `tel:${data.phone.trim()}` }]
      : []),
    { label: "Subject", value: data.subject },
    { label: "Submitted", value: submittedAt },
  ]

  const userFields: EmailField[] = [
    { label: "Subject", value: data.subject },
    { label: "Name", value: data.name },
    { label: "Email", value: data.email },
    ...(data.phone?.trim() ? [{ label: "Phone", value: data.phone.trim() }] : []),
    { label: "Submitted", value: submittedAt },
  ]

  await sendDualEmails({
    adminSubject: `[${ref}] New Inquiry: ${data.subject} — ${data.name}`,
    adminReplyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
    adminHtml: renderNotificationEmail({
      hasLogo,
      preheader: `${data.name} submitted an inquiry: ${data.subject}`,
      bannerText: "New Contact Inquiry",
      referenceCode: ref,
      headline: data.subject,
      subheadline: `From ${data.name} (${data.email})`,
      fields: adminFields,
      messageLabel: "Message",
      messageBody: data.message,
      primaryBtnLabel: `Reply to ${data.name}`,
      primaryBtnHref: `mailto:${data.email}?subject=${encodeURIComponent(`Re: ${data.subject} [${ref}]`)}`,
    }),
    adminText: buildPlainText({
      referenceCode: ref,
      heading: `New Contact Inquiry: ${data.subject}`,
      intro: `${data.name} submitted an inquiry through the website Contact form.`,
      fields: adminFields,
      messageTitle: "Message",
      messageBody: data.message,
      footerNote: "Reply directly to this email to respond to the sender.",
    }),
    userTo: data.email,
    userSubject: `[${ref}] We received your inquiry: ${data.subject}`,
    userHtml: renderConfirmationEmail({
      hasLogo,
      preheader: `Thank you for contacting Social Justice & Legal Rights Forum (Ref: ${ref}).`,
      referenceCode: ref,
      eyebrow: "Inquiry Received",
      heading: "We've received your message",
      greeting: `Dear ${data.name},`,
      intro:
        "Thank you for reaching out to the Social Justice & Legal Rights Forum. Your inquiry has been logged with our Tirupati coordination team, and we typically reply within 2 business days.",
      fields: userFields,
      quoteLabel: "Your Message",
      quoteBody: data.message,
      nextSteps: [
        {
          step: "1",
          title: "Coordinator Review",
          detail: "Our team reviews your inquiry and assigns it to the relevant legal aid or outreach coordinator.",
        },
        {
          step: "2",
          title: "Response Within 2 Business Days",
          detail: "We will reply to this email address or contact you by phone if a number was provided.",
        },
      ],
      closingNote:
        "Need to add extra details or documents? Simply reply directly to this email with your Reference ID intact.",
    }),
    userText: buildPlainText({
      referenceCode: ref,
      heading: "We've received your message",
      greeting: `Dear ${data.name},`,
      intro: "Thank you for contacting us. Our Tirupati team will review your inquiry and reply within 2 business days.",
      fields: userFields,
      messageTitle: "Your Message",
      messageBody: data.message,
      footerNote: "For urgent assistance, call (+91) 87119 66999 during office hours.",
    }),
  })
}

export async function sendCareerApplicationEmails(data: CareerApplicationPayload): Promise<void> {
  const ref = createReferenceCode("SJF-APP")
  const submittedAt = `${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`
  const hasLogo = getLogoBuffer() !== null
  const roleKind =
    data.roleType === "job"
      ? "Employment Application"
      : data.roleType === "volunteer"
        ? "Volunteer Application"
        : "Career & Volunteer Inquiry"

  const resumeHref = safeExternalUrl(data.portfolioUrl)

  const adminFields: EmailField[] = [
    { label: "Track", value: roleKind },
    { label: "Position", value: data.roleTitle },
    ...(data.department?.trim() ? [{ label: "Department", value: data.department.trim() }] : []),
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
    ...(data.location?.trim() ? [{ label: "City", value: data.location.trim() }] : []),
    ...(data.experience?.trim() ? [{ label: "Experience", value: data.experience.trim() }] : []),
    ...(data.portfolioUrl?.trim()
      ? [{ label: "Resume / Link", value: data.portfolioUrl.trim(), href: resumeHref }]
      : []),
    { label: "Submitted", value: submittedAt },
  ]

  const userFields: EmailField[] = [
    { label: "Role", value: data.roleTitle },
    { label: "Track", value: roleKind },
    ...(data.department?.trim() ? [{ label: "Department", value: data.department.trim() }] : []),
    ...(data.location?.trim() ? [{ label: "City", value: data.location.trim() }] : []),
    { label: "Submitted", value: submittedAt },
  ]

  await sendDualEmails({
    adminSubject: `[${ref}] ${roleKind}: ${data.roleTitle} — ${data.name}`,
    adminReplyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
    adminHtml: renderNotificationEmail({
      hasLogo,
      preheader: `${data.name} applied for ${data.roleTitle} (${roleKind}).`,
      bannerText: roleKind,
      referenceCode: ref,
      headline: data.name,
      subheadline: `Applied for ${data.roleTitle}${data.department?.trim() ? ` · ${data.department.trim()}` : ""}`,
      fields: adminFields,
      messageLabel: "Cover Note & Motivation",
      messageBody: data.coverLetter,
      primaryBtnLabel: `Reply to ${data.name}`,
      primaryBtnHref: `mailto:${data.email}?subject=${encodeURIComponent(`Regarding your application: ${data.roleTitle} [${ref}]`)}`,
      secondaryBtnLabel: resumeHref ? "View Resume / Profile" : undefined,
      secondaryBtnHref: resumeHref,
    }),
    adminText: buildPlainText({
      referenceCode: ref,
      heading: `${roleKind}: ${data.roleTitle}`,
      intro: `Candidate ${data.name} submitted an application.`,
      fields: adminFields,
      messageTitle: "Cover Note & Motivation",
      messageBody: data.coverLetter,
      footerNote: "Reply directly to this email to contact the candidate.",
    }),
    userTo: data.email,
    userSubject: `[${ref}] Application received: ${data.roleTitle}`,
    userHtml: renderConfirmationEmail({
      hasLogo,
      preheader: `Application received for ${data.roleTitle} (Ref: ${ref}).`,
      referenceCode: ref,
      eyebrow: "Application Received",
      heading: `Thank you for applying for ${data.roleTitle}`,
      greeting: `Dear ${data.name},`,
      intro:
        "Thank you for your interest in joining the Social Justice & Legal Rights Forum. Our coordination team has received your submission and will review your background carefully.",
      fields: userFields,
      quoteLabel: "Your Cover Note",
      quoteBody: data.coverLetter,
      nextSteps: [
        {
          step: "1",
          title: "Profile Screening",
          detail: "Our team reviews your background, skills, and availability against the role requirements.",
        },
        {
          step: "2",
          title: "Coordinator Outreach",
          detail: "Shortlisted candidates and volunteers are contacted by email or phone for an introduction call.",
        },
      ],
      closingNote:
        "Would you like to include a PDF resume or supporting credentials? Just reply directly to this email with your file attached.",
    }),
    userText: buildPlainText({
      referenceCode: ref,
      heading: `Application Received: ${data.roleTitle}`,
      greeting: `Dear ${data.name},`,
      intro:
        "Thank you for applying with Social Justice & Legal Rights Forum. Our team will review your application and follow up soon.",
      fields: userFields,
      messageTitle: "Your Cover Note",
      messageBody: data.coverLetter,
      footerNote: "You may reply directly to this email with your CV attached if needed.",
    }),
  })
}
