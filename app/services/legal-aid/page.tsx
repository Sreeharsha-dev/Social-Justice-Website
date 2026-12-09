import Link from "next/link"
import Image from "next/image"
import { Scale, FileText, Users, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

const legalServices = [
  {
    index: "01",
    title: "Housing Law",
    description:
      "We help with eviction defense, landlord and tenant disputes, housing discrimination, and public housing issues.",
  },
  {
    index: "02",
    title: "Consumer Protection",
    description:
      "We help with debt collection defense, unfair trade practices, predatory lending, and consumer fraud cases.",
  },
  {
    index: "03",
    title: "Employment Law",
    description:
      "We provide assistance with wage theft, workplace discrimination, wrongful termination, and employee benefit disputes.",
  },
  {
    index: "04",
    title: "Public Benefits",
    description:
      "We help with applications and appeals for social security, disability support, food security, and public welfare programs.",
  },
]

const accessSteps = [
  {
    title: "Attend a Legal Clinic",
    description:
      "We host regular legal clinics where you can meet with a legal advisor for a brief consultation. Check our events page for upcoming dates.",
    href: "/events",
    cta: "View Schedule",
    icon: Calendar,
  },
  {
    title: "Apply Online",
    description:
      "Complete our contact form to request legal assistance. Our team reviews every case and responds within 3 to 5 business days.",
    href: "/contact?subject=Legal%20Aid%20Application",
    cta: "Apply Now",
    icon: FileText,
  },
  {
    title: "Call Our Helpline",
    description:
      "Call our legal aid helpline at (+91) 87119 66999 to speak with a coordinator who can guide you through available support.",
    href: "/contact",
    cta: "Contact Us",
    icon: Users,
  },
]

export default function LegalAidPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Services · Legal Representation
              </p>
              <CraftStamp className="text-base">Free Consultation</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block whitespace-nowrap">
                <span>Legal Aid</span>
                <HandUnderline immediate durationMs={880} className="absolute -bottom-2 left-0 w-full" />
              </span>{" "}
              Services
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              We provide pro bono legal services to individuals who cannot afford legal representation, ensuring that
              everyone has access to justice regardless of their financial situation.
            </p>
          </div>
        </div>
      </header>

      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal durationMs={420} className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60 mb-6">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="type-h2 text-foreground mb-5">
                Our Legal Aid Program
              </h2>
              <p className="type-body text-muted-foreground prose-measure mb-4">
                Our Legal Aid Program provides free legal assistance to low-income individuals and families who cannot
                afford to hire an attorney. We believe that access to legal representation is a fundamental right, not a
                privilege.
              </p>
              <p className="type-body text-muted-foreground prose-measure mb-8">
                Our team of dedicated advocates and legal professionals works closely with communities to address
                housing, consumer protection, employment rights, and public welfare claims with dignity and rigor.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <Button className="min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold px-6" asChild>
                  <Link href="/contact?subject=Legal%20Aid%20Inquiry">Get Legal Help</Link>
                </Button>
                <Button variant="outline" className="min-h-[44px] craft-button-outline bg-card px-6" asChild>
                  <Link href="/events">Attend a Legal Clinic</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delayMs={95} durationMs={445} variant="image" className="lg:col-span-6 pt-3">
              <div className="relative craft-tilt-right transition-transform duration-base">
                <CraftTape position="top-center" />
                <div className="relative aspect-[4/3] w-full overflow-hidden photo-frame photo-veil border-2 border-card ring-1 ring-border-strong">
                  <Image
                    src="/images/gallery-2.jpg"
                    alt="Community members participating in a legal rights support program"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover photo-grade"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <Reveal durationMs={410} className="max-w-2xl mb-10">
            <p className="type-overline text-cta-text mb-2">
              Practice Areas
            </p>
            <h2 className="type-h2 text-foreground">
              Our{" "}
              <span className="relative inline-block">
                <span>Legal Services</span>
                <HandUnderline durationMs={620} className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {legalServices.map((service, idx) => (
              <Reveal key={service.title} delayMs={idx * 65} durationMs={410 + (idx % 2) * 35}>
                <article className="craft-card p-6 sm:p-8 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="type-hand text-xl text-cta-text tabular-figures">
                      Area {service.index}
                    </span>
                    <FileText className="h-5 w-5 text-secondary-brand" aria-hidden="true" />
                  </div>
                  <h3 className="type-h4 text-card-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="type-body text-muted-foreground">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container mx-auto">
          <Reveal durationMs={415} className="max-w-2xl mb-10">
            <p className="type-overline text-cta-text mb-2">
              Access Process
            </p>
            <h2 className="type-h2 text-foreground">
              How to Get Help
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {accessSteps.map((step, idx) => {
              const Icon = step.icon
              return (
                <Reveal key={step.title} delayMs={idx * 75} durationMs={415 + idx * 15}>
                  <article className="craft-card p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60 mb-5">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="type-h4 text-card-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="type-caption text-muted-foreground leading-relaxed mb-6">
                        {step.description}
                      </p>
                    </div>
                    <Button variant="outline" className="w-full min-h-[44px] craft-button-outline bg-background" asChild>
                      <Link href={step.href}>{step.cta}</Link>
                    </Button>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto">
          <Reveal durationMs={430} className="relative pt-3">
            <CraftTape position="top-center" />
            <div className="craft-card-featured khadi-ruled p-8 sm:p-12 text-center">
              <p className="type-overline text-cta-text mb-2">Pro Bono Cell</p>
              <h2 className="type-h2 text-card-foreground mb-4">Need Legal Assistance?</h2>
              <p className="type-lead text-muted-foreground max-w-2xl mx-auto mb-8">
                If you are facing a legal issue and cannot afford an attorney, our legal aid cell may be able to help.
                Contact us today to learn more about our services.
              </p>
              <Button size="lg" className="min-h-[48px] px-7 craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold" asChild>
                <Link href="/contact?subject=Legal%20Aid%20Inquiry" className="inline-flex items-center gap-2">
                  Get Legal Help Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
