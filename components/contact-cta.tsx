"use client"

import Link from "next/link"
import { ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, HandArrow, CraftTape, CraftStamp } from "@/components/handmade-marks"

export default function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto">
        <Reveal durationMs={435} className="relative pt-3">
          <CraftTape position="top-left" />
          <CraftTape position="top-right" />
          <div className="craft-card-featured khadi-ruled p-8 sm:p-12 md:p-16">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
                <p className="type-overline text-cta-text">
                  Take Action
                </p>
                <CraftStamp className="text-base">Stand With Tirupati</CraftStamp>
              </div>

              <h2 id="cta-heading" className="type-h2 text-card-foreground mb-5">
                Ready to Support{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span>Justice</span>
                  <HandUnderline durationMs={660} className="absolute -bottom-1.5 left-0 w-full" />
                </span>{" "}
                and Equality?
              </h2>
              <p className="type-lead text-muted-foreground prose-measure mx-auto mb-9">
                Whether you wish to fund pro bono legal aid, volunteer at a community clinic, or seek guidance from our
                Tirupati team, your participation directly strengthens underserved families.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 sm:gap-4 justify-center">
                <Button
                  size="lg"
                  className="min-h-[48px] px-7 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
                  asChild
                >
                  <Link href="/donate" className="inline-flex items-center justify-center gap-2">
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    Donate Now
                  </Link>
                </Button>
                <Button
                  size="lg"
                  className="min-h-[48px] px-6 craft-button bg-primary text-primary-foreground hover:bg-primary-hover font-medium"
                  asChild
                >
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2">
                    Contact Us
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="min-h-[48px] px-6 craft-button-outline bg-background text-foreground hover:bg-secondary font-medium"
                  asChild
                >
                  <Link href="/careers?type=volunteer">Volunteer With Us</Link>
                </Button>
              </div>

              <div className="hidden sm:flex items-center justify-center gap-2.5 mt-4">
                <HandArrow durationMs={760} className="w-12 h-7 -scale-x-100 -scale-y-100 rotate-12" />
                <span className="type-hand text-cta-text pt-1">
                  Direct relief &amp; official Razorpay receipt
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
