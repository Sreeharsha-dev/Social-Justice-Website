"use client"

import Link from "next/link"
import { Briefcase, Users, BookOpen, Scale, ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"

const services = [
  {
    index: "01",
    title: "Legal Aid",
    href: "/services/legal-aid",
    description:
      "We provide pro bono legal services to individuals who cannot afford legal representation, ensuring that everyone has access to justice regardless of their financial situation.",
    icon: Scale,
    delay: 0,
    duration: 400,
  },
  {
    index: "02",
    title: "Community Outreach",
    href: "/services/community-outreach",
    description:
      "Our community programs educate the public about their legal rights and responsibilities, empowering individuals to advocate for themselves and their communities.",
    icon: Users,
    delay: 70,
    duration: 445,
  },
  {
    index: "03",
    title: "Policy Advocacy",
    href: "/who-we-are",
    description:
      "We work with lawmakers and civic stakeholders to develop and implement policies that promote social justice, consumer protection, and human rights.",
    icon: Briefcase,
    delay: 145,
    duration: 415,
  },
  {
    index: "04",
    title: "Education & Research",
    href: "/events",
    description:
      "Through research, publications, and educational workshops, we strengthen public understanding of legal rights and develop evidence-based community solutions.",
    icon: BookOpen,
    delay: 215,
    duration: 460,
  },
]

const legalVictories = [
  "Successfully represented 500+ clients in court with an 85% success rate",
  "Won landmark cases strengthening protections for tenant and consumer rights",
  "Secured over ₹15 crore in fair settlements for victims of discrimination",
]

const communityImpact = [
  "Conducted 200+ workshops educating 5,000+ community members",
  "Established 3 community legal clinics serving underserved regions",
  "Partnered with 50+ organizations to expand legal literacy and outreach",
]

export default function WorkDone() {
  return (
    <section aria-labelledby="work-heading" className="py-16 md:py-24 bg-background border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={410} className="max-w-3xl mb-12 md:mb-16">
          <p className="type-overline text-cta-text mb-3">
            Programs &amp; Practice Areas
          </p>
          <h2 id="work-heading" className="type-h2 text-foreground mb-5">
            Our{" "}
            <span className="relative inline-block">
              <span>Work</span>
              <HandUnderline durationMs={580} className="absolute -bottom-1.5 left-0 w-full" />
            </span>
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            Explore the ways we promote social justice and protect legal rights through structured legal clinics,
            grassroots education, and policy engagement.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Reveal
                key={service.title}
                as="article"
                delayMs={service.delay}
                durationMs={service.duration}
                className="flex flex-col justify-between craft-card p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="type-hand text-cta-text text-xl tabular-figures">
                      No. {service.index}
                    </span>
                    <Icon className="h-5 w-5 text-secondary-brand" aria-hidden="true" />
                  </div>
                  <h3 className="type-h4 text-card-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="type-caption text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-border-strong/60">
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:text-cta-text transition-colors duration-fast"
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delayMs={160} durationMs={450} className="mt-14 md:mt-16 relative pt-2">
          <CraftTape position="top-center" />
          <div className="craft-card-featured khadi-ruled p-6 sm:p-8 md:p-10">
            <div className="mb-8 pb-6 border-b border-dashed border-border-strong/70 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="type-overline text-cta-text mb-2">
                  Track Record
                </p>
                <h3 className="type-h3 text-foreground">
                  Our Achievements
                </h3>
              </div>
              <span className="type-hand text-cta-text text-lg">
                Field Notes · Recorded Outcomes
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h4 className="type-h4 text-foreground mb-4">
                  Legal Victories
                </h4>
                <ul className="space-y-3 prose-measure">
                  {legalVictories.map((item) => (
                    <li key={item} className="flex items-start gap-3 type-body text-muted-foreground tabular-figures">
                      <Check className="h-4 w-4 text-secondary-brand shrink-0 mt-1.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="type-h4 text-foreground mb-4">
                  Community Impact
                </h4>
                <ul className="space-y-3 prose-measure">
                  {communityImpact.map((item) => (
                    <li key={item} className="flex items-start gap-3 type-body text-muted-foreground tabular-figures">
                      <Check className="h-4 w-4 text-secondary-brand shrink-0 mt-1.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
