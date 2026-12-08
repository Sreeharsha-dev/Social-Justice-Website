import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, Scale, ShieldCheck, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroParallax, Reveal } from "@/components/motion-reveal"
import { HandUnderline, HandArrow, CraftTape, CraftStamp } from "@/components/handmade-marks"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-20 pb-12 md:pt-28 md:pb-16 bg-background border-b border-border overflow-x-clip"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-organic-sm border border-border-strong bg-card shadow-sm">
                <Image
                  src="/images/Logo.jpg"
                  alt="Social Justice and Legal Rights Forum official crest"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <p className="type-overline text-cta-text">
                Social Justice &amp; Legal Rights Forum · Est. 2020
              </p>
              <CraftStamp className="text-base">Tirupati · Pro Bono</CraftStamp>
            </div>

            <h1 id="hero-heading" className="type-h1 text-foreground mb-7">
              Advocating for{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">Justice</span>
                <HandUnderline
                  immediate
                  durationMs={1050}
                  className="absolute -bottom-2 left-0 w-full"
                />
              </span>{" "}
              and Equality for All
            </h1>

            <p className="type-lead text-muted-foreground prose-measure mb-8">
              We are dedicated to protecting legal rights, promoting social justice, and creating a more equitable society
              through pro bono legal advocacy, civic education, and grassroots community engagement across India.
            </p>

            {/* Primary Warm Accent CTA + Secondary Primary CTA + Handwritten Cue */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Button
                size="lg"
                className="min-h-[48px] px-6 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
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
                  Get Involved
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-h-[48px] px-5 craft-button-outline bg-card text-foreground hover:bg-secondary font-medium"
                asChild
              >
                <Link href="#about">Explore Our Mission</Link>
              </Button>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 mt-3 pl-8">
              <HandArrow immediate durationMs={960} className="w-12 h-7 -scale-x-100 -scale-y-100 rotate-12" />
              <span className="type-hand text-cta-text pt-1">
                Every contribution strengthens legal aid clinics
              </span>
            </div>
          </div>

          {/* Taped Institutional Field Photograph (Priority Loading + Subtle Hero-Only Parallax) */}
          <div className="lg:col-span-5 flex flex-col pt-3 lg:pt-2">
            <div className="relative flex-1 flex flex-col craft-tilt-right transition-transform duration-base ease-standard">
              <CraftTape position="top-center" />
              <figure className="relative flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-[440px] w-full overflow-hidden photo-frame photo-veil border-2 border-card ring-1 ring-border-strong">
                <HeroParallax className="absolute -top-7 inset-x-0 bottom-0">
                  <Image
                    src="/images/hero.jpg"
                    alt="Community members and advocates participating in a Social Justice and Legal Rights Forum initiative"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top photo-grade"
                    priority
                  />
                </HeroParallax>
                <div className="absolute inset-0 hero-scrim pointer-events-none" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-hero-foreground">
                  <p className="type-overline text-hero-foreground/85 mb-1.5">
                    Tirupati, Andhra Pradesh · Humanitarian Legal Mandate
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-medium leading-snug text-hero-foreground">
                    Access to justice is a fundamental right, not a privilege.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Operational Utility Strip styled as Stitched Field Ledger */}
        <Reveal
          delayMs={90}
          durationMs={430}
          className="mt-10 pt-6 border-t border-dashed border-border-strong grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          <div className="craft-card p-4 flex items-start gap-3">
            <Scale className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Non-Political &amp; Non-Profit</p>
              <p className="type-caption text-muted-foreground mt-0.5">
                Independent, charitable, and inclusive · Reg. [REG_NO]
              </p>
            </div>
          </div>

          <div className="craft-card p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Free Legal Guidance</p>
              <p className="type-caption text-muted-foreground mt-0.5">
                Consumer protection and civil rights clinics
              </p>
            </div>
          </div>

          <div className="craft-card p-4 flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Tirupati Headquarters</p>
              <p className="type-caption text-muted-foreground mt-0.5">
                Andhra Pradesh, India · Mon to Sat
              </p>
            </div>
          </div>

          <div className="craft-card p-4 flex items-start gap-3">
            <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Community Helpline</p>
              <a
                href="tel:+918711966999"
                className="type-caption text-cta-text font-semibold hover:underline transition-colors tabular-figures mt-0.5 inline-flex min-h-[44px] items-center -my-2"
              >
                (+91) 87119 66999
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
