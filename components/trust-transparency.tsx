"use client"

import Link from "next/link"
import { FileText, ShieldCheck, Info, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"

/**
 * Per Hard Rule 2: Zero invented facts.
 * Replace the bracketed placeholders below with audited figures and registration numbers
 * once confirmed by the Forum's governing board.
 */
const fundAllocation = [
  {
    id: "legal-aid",
    label: "Pro Bono Legal Aid & Clinics",
    share: 45,
    colorToken: "hsl(var(--chart-1))",
    patternId: "pattern-solid-primary",
    patternLabel: "Solid Ashoka indigo",
    summary: "Direct legal consultation, case filing guidance, and community legal camps.",
  },
  {
    id: "outreach",
    label: "Student & Community Welfare",
    share: 30,
    colorToken: "hsl(var(--chart-2))",
    patternId: "pattern-diag-accent",
    patternLabel: "Diagonal-striped peacock teal",
    summary: "Academic kit distributions, consumer rights workshops, and grassroots relief.",
  },
  {
    id: "advocacy",
    label: "Civic Education & Research",
    share: 15,
    colorToken: "hsl(var(--chart-3))",
    patternId: "pattern-dots-teal",
    patternLabel: "Dotted vermilion",
    summary: "Multilingual rights handbooks, school awareness drives, and policy dialogues.",
  },
  {
    id: "admin",
    label: "Governance & Administration",
    share: 10,
    colorToken: "hsl(var(--chart-5))",
    patternId: "pattern-vert-neutral",
    patternLabel: "Vertical-striped graphite",
    summary: "Compliance, statutory audit, record keeping, and Tirupati office operations.",
  },
]

const publicDocuments = [
  {
    title: "Annual Activity Report [FY_YEAR]",
    format: "PDF",
    size: "[FILE_SIZE_MB]",
    status: "Placeholder pending document upload",
  },
  {
    title: "Audited Income & Expenditure Statement [FY_YEAR]",
    format: "PDF",
    size: "[FILE_SIZE_MB]",
    status: "Placeholder pending CA-certified upload",
  },
  {
    title: "Trust / Society Registration & Charter Summary",
    format: "PDF",
    size: "[FILE_SIZE_MB]",
    status: "Placeholder pending official copy",
  },
]

export default function TrustTransparency() {
  let cumulativeX = 0

  return (
    <section
      id="transparency"
      aria-labelledby="transparency-heading"
      className="py-16 md:py-24 bg-background border-b border-border"
    >
      <div className="container mx-auto">
        <Reveal durationMs={405} className="max-w-3xl mb-12 md:mb-16">
          <p className="type-overline text-cta-text mb-3">
            Governance &amp; Accountability
          </p>
          <h2 id="transparency-heading" className="type-h2 text-foreground mb-5">
            Registration &amp; Fund{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span>Stewardship</span>
              <HandUnderline durationMs={660} className="absolute -bottom-1.5 left-0 w-full" />
            </span>
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            Public trust rests on verifiable records. Below are our institutional credentials, how contributions are
            structured across programs, and our public disclosure schedule.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Registration Details & Downloadable Reports */}
          <Reveal delayMs={65} durationMs={435} className="lg:col-span-5 space-y-6">
            <div className="craft-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <h3 className="type-h4 text-card-foreground">Institutional Credentials</h3>
              </div>

              <dl className="divide-y divide-dashed divide-border-strong/60 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-muted-foreground">Organization</dt>
                  <dd className="font-medium text-card-foreground text-right">
                    Social Justice &amp; Legal Rights Forum
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-muted-foreground">Established</dt>
                  <dd className="font-medium text-card-foreground tabular-figures text-right">2020 · Tirupati, AP</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-muted-foreground">Registration No.</dt>
                  <dd className="font-medium text-card-foreground tabular-figures text-right">[REG_NO]</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-muted-foreground">Governing Statute</dt>
                  <dd className="font-medium text-card-foreground text-right">[TRUST_OR_SOCIETY_ACT]</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-muted-foreground">80G / 12A Tax Status</dt>
                  <dd className="font-medium text-card-foreground tabular-figures text-right">
                    [80G_CERT_NO] / [12A_CERT_NO]
                  </dd>
                </div>
              </dl>

              <div className="mt-5 craft-note px-4 py-3 flex items-start gap-2.5 text-xs">
                <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Note:</strong> Bracketed entries (e.g., <code className="font-semibold">[REG_NO]</code>) are
                  explicit placeholders awaiting verified statutory filings from the Forum office.
                </p>
              </div>
            </div>

            <div className="craft-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <FileText className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <h3 className="type-h4 text-card-foreground">Public Reports</h3>
              </div>

              <ul className="divide-y divide-dashed divide-border-strong/60">
                {publicDocuments.map((doc) => (
                  <li key={doc.title} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-card-foreground">{doc.title}</p>
                      <p className="type-caption text-muted-foreground mt-0.5">
                        {doc.format} · {doc.size} · {doc.status}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="min-h-[44px] px-3.5 shrink-0 craft-button-outline bg-background"
                      asChild
                    >
                      <Link
                        href={`/contact?subject=${encodeURIComponent(`Document Request: ${doc.title}`)}`}
                      >
                        Request
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Featured Crafted Fund Allocation Dossier */}
          <Reveal delayMs={140} durationMs={465} className="lg:col-span-7 relative pt-2">
            <CraftTape position="top-right" />
            <div className="craft-card-featured p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div>
                  <p className="type-hand text-cta-text mb-1">Public Ledger</p>
                  <h3 className="type-h3 text-card-foreground mb-1.5">
                    Fund Allocation Breakdown
                  </h3>
                  <p className="type-caption text-muted-foreground">
                    Pattern-coded visual breakdown paired with a full data table for screen-reader and color-blind access.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-organic-sm bg-highlight px-3 py-1.5 text-xs font-semibold text-highlight-foreground border border-dashed border-highlight-stroke/60 shrink-0">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Illustrative · Replace with audited FY data
                </span>
              </div>

              {/* Accessible Stacked Proportional Bar with Color + SVG Patterns + Direct Labels */}
              <figure className="mb-8">
                <svg
                  viewBox="0 0 600 64"
                  role="img"
                  aria-labelledby="fund-chart-title fund-chart-desc"
                  className="w-full h-auto rounded-organic-sm overflow-hidden border border-border-strong"
                >
                  <title id="fund-chart-title">
                    Illustrative Fund Allocation Chart (45% Legal Aid, 30% Community Welfare, 15% Civic Education, 10% Governance)
                  </title>
                  <desc id="fund-chart-desc">
                    Stacked horizontal bar distinguishing each spending category by both palette color and geometric hatch pattern.
                  </desc>
                  <defs>
                    <pattern id="pattern-solid-primary" width="8" height="8" patternUnits="userSpaceOnUse">
                      <rect width="8" height="8" fill="hsl(var(--chart-1))" />
                    </pattern>
                    <pattern
                      id="pattern-diag-accent"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <rect width="10" height="10" fill="hsl(var(--chart-2))" />
                      <line x1="0" y1="0" x2="0" y2="10" stroke="hsl(var(--card))" strokeWidth="2.5" strokeOpacity="0.45" />
                    </pattern>
                    <pattern id="pattern-dots-teal" width="10" height="10" patternUnits="userSpaceOnUse">
                      <rect width="10" height="10" fill="hsl(var(--chart-3))" />
                      <circle cx="5" cy="5" r="1.8" fill="hsl(var(--card))" fillOpacity="0.55" />
                    </pattern>
                    <pattern id="pattern-vert-neutral" width="8" height="8" patternUnits="userSpaceOnUse">
                      <rect width="8" height="8" fill="hsl(var(--chart-5))" />
                      <line x1="4" y1="0" x2="4" y2="8" stroke="hsl(var(--card))" strokeWidth="2" strokeOpacity="0.45" />
                    </pattern>
                  </defs>

                  {fundAllocation.map((segment) => {
                    const width = (segment.share / 100) * 600
                    const x = cumulativeX
                    cumulativeX += width
                    return (
                      <g key={segment.id}>
                        <rect
                          x={x}
                          y={0}
                          width={width}
                          height={64}
                          fill={`url(#${segment.patternId})`}
                          stroke="hsl(var(--card))"
                          strokeWidth="2"
                        />
                        <text
                          x={x + width / 2}
                          y={38}
                          textAnchor="middle"
                          fill="hsl(var(--primary-foreground))"
                          fontSize="15"
                          fontWeight="700"
                          className="tabular-figures"
                        >
                          {segment.share}%
                        </text>
                      </g>
                    )
                  })}
                </svg>
                <figcaption className="type-caption text-muted-foreground mt-2.5">
                  Illustrative breakdown placeholder (`[AUDITED_FY_PENDING]`). Each series uses a distinct geometric
                  pattern in addition to color.
                </figcaption>
              </figure>

              {/* Accessible Semantic Data Table Alternative */}
              <div className="overflow-x-auto rounded-organic-sm border border-border-strong/70">
                <table className="w-full text-left border-collapse text-sm">
                  <caption className="sr-only">
                    Illustrative fund allocation table paired with the stacked bar chart
                  </caption>
                  <thead className="bg-surface-subtle text-foreground">
                    <tr className="border-b border-border-strong/70">
                      <th scope="col" className="py-3 px-4 font-semibold">Program Area</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-right">Share</th>
                      <th scope="col" className="py-3 px-4 font-semibold hidden sm:table-cell">Allocation Scope</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {fundAllocation.map((row) => (
                      <tr key={row.id} className="hover:bg-surface-subtle/60 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-card-foreground">
                          <span className="inline-flex items-center gap-2.5">
                            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 rounded-sm border border-border-strong">
                              <rect width="16" height="16" fill={`url(#${row.patternId})`} />
                            </svg>
                            <span>{row.label}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-semibold tabular-figures text-card-foreground">
                          {row.share}%
                        </td>
                        <td className="py-3.5 px-4 text-muted-foreground hidden sm:table-cell">
                          {row.summary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-6 border-t border-dashed border-border-strong/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="type-caption text-muted-foreground">
                  Every online donation generates an official transaction receipt via Razorpay.
                </p>
                <Button
                  className="min-h-[44px] px-5 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold shrink-0"
                  asChild
                >
                  <Link href="/donate" className="inline-flex items-center gap-2">
                    Support Our Programs
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
