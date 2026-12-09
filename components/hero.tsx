"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, HandFolioFrame, HandArrow, CraftStamp } from "@/components/handmade-marks"

const HELPLINE = { href: "tel:+918711966999", label: "(+91) 87119 66999" }

// Add the real registration number here. The line stays hidden while empty.
const REG_NO = ""

const FACTS = [
  { term: "Free legal guidance", detail: "Consumer protection and civil rights clinics" },
  { term: "Independent and non-profit", detail: "Non-political, charitable and open to all" },
  { term: "Headquartered in Tirupati", detail: "Andhra Pradesh, open Monday to Saturday" },
]

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-gold"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden hero-indigo-canvas text-hero-foreground border-b-2 border-border-strong"
    >
      <div className="container mx-auto grid max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-4 pt-28 pb-12 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Artwork: first on phones, right-hand column on desktop */}
        <div className="relative mx-auto w-60 sm:w-72 lg:order-2 lg:col-span-5 lg:w-full lg:max-w-[420px]">
          <div className="relative aspect-[5/6] w-full p-3 sm:p-4">
            <HandFolioFrame immediate />
            <div className="hero-crest-enter mix-blend-lighten relative h-full w-full overflow-hidden rounded-organic-lg">
              <Image
                src="/images/hero.jpg"
                alt="Crest of the Social Justice and Legal Rights Forum over a map of India"
                fill
                sizes="(max-width: 1024px) 288px, 420px"
                className="object-contain object-center"
                priority
              />
            </div>
          </div>
          <p className="mt-2 text-center type-hand text-sm text-hero-gold/90">
            Constitutional Charter · India
          </p>
        </div>

        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <CraftStamp variant="hero" className="text-sm">
              Est. 2020 · Tirupati
            </CraftStamp>
            <p className="text-sm font-medium text-hero-foreground/85">
              Social Justice &amp; Legal Rights Forum, serving since 2020
            </p>
          </div>

          <h1 id="hero-heading" className="type-h1 max-w-4xl text-balance text-hero-foreground">
            Advocating for{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Justice</span>
              <HandUnderline
                immediate
                durationMs={1080}
                color="hsl(var(--hero-gold))"
                className="absolute -bottom-2 left-0 w-full"
              />
            </span>{" "}
            and Equality for All
          </h1>

          <p className="type-lead mt-7 max-w-2xl text-balance text-hero-foreground/90">
            Free legal guidance, civic education and community action to help people across India
            understand and defend their rights.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-4 lg:justify-start sm:w-auto sm:flex-row">
            <Button
              size="lg"
              className={`craft-button min-h-[52px] border-hero-gold/30 bg-cta px-8 font-semibold text-cta-foreground hover:bg-cta-hover active:bg-cta-active ${FOCUS}`}
              asChild
            >
              <Link href="/contact" className="inline-flex items-center justify-center gap-2">
                Get free legal help
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={`craft-button-hero-ghost min-h-[52px] px-8 font-semibold hover:text-hero-foreground ${FOCUS}`}
              asChild
            >
              <Link href="/donate" className="inline-flex items-center justify-center gap-2">
                <Heart className="h-4 w-4 text-hero-gold" aria-hidden="true" />
                Donate
              </Link>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <a
              href={HELPLINE.href}
              className={`inline-flex min-h-[48px] flex-wrap items-center justify-center gap-x-2.5 rounded-organic-sm px-2 lg:justify-start hover:underline ${FOCUS}`}
            >
              <Phone className="h-4 w-4 text-hero-gold" aria-hidden="true" />
              <span className="text-sm text-hero-foreground/85">Community helpline</span>
              <span className="tabular-figures text-lg font-semibold text-hero-foreground">
                {HELPLINE.label}
              </span>
            </a>
            <HandArrow
              immediate
              durationMs={940}
              color="hsl(var(--hero-gold) / 0.85)"
              className="hidden sm:block w-12 h-6 -scale-x-100 rotate-6"
            />
          </div>

          <p className="mt-3 text-sm text-hero-foreground/85">
            <Link
              href="/contact"
              className={`font-semibold text-hero-foreground underline decoration-hero-gold/75 underline-offset-4 hover:text-hero-gold transition-colors duration-fast ${FOCUS}`}
            >
              Get involved
            </Link>{" "}
            or{" "}
            <Link
              href="#about"
              className={`font-semibold text-hero-foreground underline decoration-hero-gold/75 underline-offset-4 hover:text-hero-gold transition-colors duration-fast ${FOCUS}`}
            >
              read about our mission
            </Link>
          </p>
        </div>
      </div>

      {/* Facts, aligned to the same edges as the content */}
      <Reveal
        delayMs={90}
        durationMs={430}
        className="container relative z-10 mx-auto max-w-6xl px-4 pb-10 text-center sm:px-6 lg:text-left"
      >
        <dl className="grid grid-cols-1 divide-y divide-dashed divide-hero-foreground/25 border-t border-dashed border-hero-gold/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {FACTS.map(({ term, detail }, idx) => (
            <div key={term} className="px-5 pt-5 pb-4 sm:pb-0 lg:first:pl-0">
              <dt className="flex items-center justify-center gap-2 text-sm font-semibold text-hero-foreground lg:justify-start">
                <span className="type-hand text-base text-hero-gold tabular-figures">
                  0{idx + 1}.
                </span>
                <span>{term}</span>
              </dt>
              <dd className="mt-1.5 text-sm text-hero-foreground/80">{detail}</dd>
            </div>
          ))}
        </dl>
        {REG_NO && <p className="mt-5 text-xs text-hero-foreground/75">Registration no. {REG_NO}</p>}
      </Reveal>
    </section>
  )
}