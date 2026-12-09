"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, IndianRupee, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

function ThankYouReceipt() {
  const searchParams = useSearchParams()
  const transactionId = searchParams.get("tx") || "SJLRF-CONFIRMED"
  const rawAmount = Number.parseFloat(searchParams.get("amount") || "1000")
  const amount = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 1000
  const type = searchParams.get("type") === "monthly" ? "Monthly Donation" : "One-time Donation"
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date())

  return (
    <div className="max-w-lg mx-auto">
      <div className="text-center mb-9">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-organic-md bg-success-subtle text-success border border-dashed border-success/50 mb-5 shadow-card">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-center gap-3 mb-2">
          <p className="type-overline text-success">
            Contribution Received
          </p>
          <CraftStamp className="text-base">Receipt Issued</CraftStamp>
        </div>
        <h1 className="type-h2 text-foreground mb-5">
          Thank You for Your{" "}
          <span className="relative inline-block">
            <span>Donation</span>
            <HandUnderline immediate durationMs={860} className="absolute -bottom-1.5 left-0 w-full" />
          </span>
        </h1>
        <p className="type-lead text-muted-foreground">
          Your generous contribution strengthens our legal aid clinics, student welfare drives, and community rights
          education.
        </p>
      </div>

      <div className="relative pt-2 mb-9">
        <CraftTape position="top-center" />
        <div className="craft-card-featured p-6 sm:p-8">
          <h2 className="type-h4 text-card-foreground pb-4 border-b border-dashed border-border-strong/70 mb-5">
            Donation Receipt
          </h2>
          <dl className="space-y-3.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Transaction ID</dt>
              <dd className="font-mono text-xs sm:text-sm font-semibold text-foreground break-all text-right">
                {transactionId}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Date</dt>
              <dd className="font-medium text-foreground">{formattedDate}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Contribution Type</dt>
              <dd className="font-medium text-foreground">{type}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-dashed border-border-strong/70">
              <dt className="font-semibold text-foreground">Amount Paid</dt>
              <dd className="font-serif tabular-figures text-2xl font-semibold text-primary inline-flex items-center">
                <IndianRupee className="h-4 w-4 mr-0.5" aria-hidden="true" />
                {amount.toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Payment Gateway</dt>
              <dd className="font-medium text-foreground">Razorpay</dd>
            </div>
          </dl>
          <p className="craft-note px-4 py-3 text-xs leading-relaxed mt-6">
            A confirmation receipt has been dispatched to your registered email address. Please retain it for your
            records.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
        <Button size="lg" className="min-h-[48px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold px-6" asChild>
          <Link href="/" className="inline-flex items-center justify-center gap-2">
            Return to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button size="lg" variant="outline" className="min-h-[48px] craft-button-outline bg-card px-6" asChild>
          <Link href="/contact">Contact Us</Link>
        </Button>
      </div>
    </div>
  )
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px] bg-surface-subtle khadi-ruled">
      <section className="py-16 md:py-24">
        <div className="container mx-auto">
          <Suspense
            fallback={
              <div className="max-w-lg mx-auto craft-card p-8 text-center type-hand text-lg text-muted-foreground">
                Preparing your donation receipt...
              </div>
            }
          >
            <ThankYouReceipt />
          </Suspense>
        </div>
      </section>
    </main>
  )
}
