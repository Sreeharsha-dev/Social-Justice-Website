"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, HandDivider } from "@/components/handmade-marks"

const coreValues = [
  "Integrity and transparency in all our actions",
  "Respect for the dignity and rights of all individuals",
  "Commitment to diversity, equity, and inclusion",
  "Collaboration with communities and organizations to achieve common goals",
  "Innovation in addressing complex social and legal challenges",
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={410} className="max-w-3xl mb-12 md:mb-16">
          <p className="type-overline text-cta-text mb-3">
            Institutional Purpose
          </p>
          <h2 id="about-heading" className="type-h2 text-foreground mb-5">
            Our{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span>Mission</span>
              <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
            </span>{" "}
            &amp; Vision
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            The Social Justice &amp; Legal Rights Forum is a non-profit organization dedicated to advocating for the
            rights of marginalized communities, providing legal assistance to those in need, and working toward a more
            just and equitable society. We believe that access to justice is a fundamental right, not a privilege.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal delayMs={65} durationMs={440} className="lg:col-span-6 space-y-6">
            <div className="craft-card p-6 sm:p-7">
              <p className="type-hand text-secondary-brand mb-1">01 · Purpose</p>
              <h3 className="type-h3 text-foreground mb-3">Our Mission</h3>
              <p className="type-body text-muted-foreground prose-measure">
                Our mission is to empower individuals and communities by providing them with the tools and resources
                they need to navigate the legal system and advocate for their rights. We believe that everyone deserves
                access to justice, regardless of their background or circumstances.
              </p>
            </div>

            <div className="craft-card p-6 sm:p-7">
              <p className="type-hand text-secondary-brand mb-1">02 · Horizon</p>
              <h3 className="type-h3 text-foreground mb-3">Our Vision</h3>
              <p className="type-body text-muted-foreground prose-measure">
                Our vision is to create a society where everyone has access to the legal system, where their rights are
                respected and protected, and where social inequalities are addressed through systemic change. We strive
                to be at the forefront of this transformation.
              </p>
            </div>

            <div className="craft-card p-6 sm:p-7">
              <p className="type-hand text-secondary-brand mb-1">03 · Principles</p>
              <h3 className="type-h3 text-foreground mb-4">Our Values</h3>
              <ul className="space-y-3 prose-measure">
                {coreValues.map((value) => (
                  <li key={value} className="flex items-start gap-3 type-body text-muted-foreground">
                    <Check className="h-4 w-4 text-secondary-brand shrink-0 mt-1.5" aria-hidden="true" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button
                variant="outline"
                className="min-h-[44px] craft-button-outline bg-card hover:bg-secondary font-medium px-5"
                asChild
              >
                <Link href="/who-we-are" className="inline-flex items-center gap-2">
                  Read Our Full Charter &amp; Milestones
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delayMs={135} durationMs={460} variant="image" className="lg:col-span-6 flex flex-col gap-6 pt-3 lg:pt-2">
            <div className="relative flex-1 flex flex-col craft-tilt-left transition-transform duration-base ease-standard">
              <CraftTape position="top-left" />
              <CraftTape position="top-right" />
              <figure className="relative flex-1 min-h-[340px] sm:min-h-[420px] w-full overflow-hidden photo-frame photo-veil border-2 border-card ring-1 ring-border-strong">
                <Image
                  src="/images/mission.png"
                  alt="Social Justice and Legal Rights Forum founding mission and community outreach in Tirupati"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center photo-grade"
                />
                <div
                  className="absolute inset-0 hero-scrim pointer-events-none"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-hero-foreground">
                  <p className="type-overline text-hero-foreground/85 mb-2">
                    Our History · Founded 2020 · Tirupati, Andhra Pradesh
                  </p>
                  <p className="type-body text-hero-foreground/95 prose-measure">
                    Founded in 2020 in Tirupati, the Social Justice &amp; Legal Rights Forum works directly with
                    marginalized families, students, and citizens to provide legal literacy, welfare support, and equal
                    representation.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <HandDivider className="w-28 sm:w-36 shrink" />
              <span className="craft-note px-3.5 py-2 type-hand text-sm sm:text-base max-w-full text-center">
                Tirupati Field Charter · Since 2020
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
