import Link from "next/link"
import Image from "next/image"
import { Users, BookOpen, Calendar, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

const outreachPrograms = [
  {
    title: "Know Your Rights Workshops",
    description:
      "Interactive workshops that educate community members about their legal rights in interactions with institutions, housing, employment, and consumer transactions.",
    icon: BookOpen,
  },
  {
    title: "Community Legal Education",
    description:
      "Educational sessions in schools, community centers, and civic venues covering the legal system, civil rights, and navigating official processes.",
    icon: Users,
  },
  {
    title: "Legal Information Fairs",
    description:
      "Community gatherings where residents can learn about essential legal topics, connect with volunteer advisors, and pick up practical guides.",
    icon: Calendar,
  },
  {
    title: "Mobile Legal Clinics",
    description:
      "Traveling legal clinics that bring legal literacy and basic assistance directly to underserved rural and semi-urban communities.",
    icon: MapPin,
  },
  {
    title: "Educational Materials",
    description:
      "Development and distribution of clear, easy-to-understand guides, brochures, and digital resources on legal and consumer rights.",
    icon: BookOpen,
  },
  {
    title: "Train the Trainer Programs",
    description:
      "Programs preparing local community leaders and youth volunteers to share foundational legal information within their neighborhoods.",
    icon: Users,
  },
]

const recentActivities = [
  {
    title: "Books Distribution Program",
    date: "February 20, 2022",
    location: "Tirupati",
    image: "/images/gallery-1.jpg",
  },
  {
    title: "Honoring the Mandal Topper",
    date: "June 10, 2023",
    location: "Yerravari Palle Mandalam",
    image: "/images/gallery-3.png",
  },
  {
    title: "Exam Kit Distribution Program",
    date: "April 05, 2022",
    location: "Tirupati",
    image: "/images/gallery-4.png",
  },
]

export default function CommunityOutreachPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Services · Public Education
              </p>
              <CraftStamp className="text-base">Grassroots Literacy</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              Community{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span>Outreach</span>
                <HandUnderline immediate durationMs={880} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Our community programs educate the public about their legal rights and responsibilities, empowering
              individuals to advocate for themselves and their neighborhoods.
            </p>
          </div>
        </div>
      </header>

      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal delayMs={60} durationMs={440} variant="image" className="lg:col-span-6 order-2 lg:order-1 pt-3">
              <div className="relative craft-tilt-left transition-transform duration-base">
                <CraftTape position="top-center" />
                <div className="relative aspect-[4/3] w-full overflow-hidden photo-frame photo-veil border-2 border-card ring-1 ring-border-strong">
                  <Image
                    src="/images/mission.png"
                    alt="Community outreach and legal education workshop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover photo-grade"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal durationMs={415} className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60 mb-6">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="type-h2 text-foreground mb-5">
                Empowering Communities
              </h2>
              <p className="type-body text-muted-foreground prose-measure mb-4">
                Our Community Outreach Program is dedicated to educating and empowering citizens through workshops,
                seminars, and accessible learning materials about legal and consumer rights.
              </p>
              <p className="type-body text-muted-foreground prose-measure mb-8">
                We believe that knowledge is foundational to justice. By equipping underserved families and students
                with practical legal literacy, we help communities advocate confidently for fair treatment.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <Button className="min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold px-6" asChild>
                  <Link href="/events">Upcoming Workshops</Link>
                </Button>
                <Button variant="outline" className="min-h-[44px] craft-button-outline bg-card px-6" asChild>
                  <Link href="/contact?subject=Community%20Outreach%20Inquiry">Request a Workshop</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <Reveal durationMs={410} className="max-w-2xl mb-10">
            <p className="type-overline text-cta-text mb-2">
              Program Catalog
            </p>
            <h2 className="type-h2 text-foreground">
              Our{" "}
              <span className="relative inline-block">
                <span>Outreach Programs</span>
                <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outreachPrograms.map((program, idx) => {
              const Icon = program.icon
              return (
                <Reveal key={program.title} delayMs={(idx % 3) * 70} durationMs={405 + (idx % 2) * 35}>
                  <article className="craft-card p-6 h-full">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60 mb-4">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="type-h4 text-card-foreground mb-2">
                      {program.title}
                    </h3>
                    <p className="type-caption text-muted-foreground leading-relaxed">
                      {program.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container mx-auto">
          <Reveal durationMs={415} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="type-overline text-cta-text mb-2">
                Field Highlights
              </p>
              <h2 className="type-h2 text-foreground">
                Recent Outreach Activities
              </h2>
            </div>
            <Button variant="outline" className="min-h-[44px] self-start sm:self-auto craft-button-outline bg-card px-5" asChild>
              <Link href="/gallery" className="inline-flex items-center gap-2">
                View Full Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-2">
            {recentActivities.map((activity, idx) => (
              <Reveal key={activity.title} delayMs={idx * 75} durationMs={420 + idx * 15}>
                <div className={`relative transition-transform duration-base ${idx % 2 === 0 ? "craft-tilt-left" : "craft-tilt-right"}`}>
                  <CraftTape position="top-center" />
                  <article className="craft-card p-2.5 overflow-hidden">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-organic-sm bg-surface-placeholder photo-veil">
                      <Image
                        src={activity.image}
                        alt={activity.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover photo-grade"
                      />
                      <div
                        className="absolute inset-0 hero-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-hero-foreground">
                        <h3 className="font-serif text-lg font-semibold leading-snug mb-1">
                          {activity.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-hero-foreground/85 tabular-figures">
                          <span>{activity.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activity.location}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto">
          <Reveal durationMs={430} className="relative pt-3">
            <CraftTape position="top-center" />
            <div className="craft-card-featured khadi-ruled p-8 sm:p-12 text-center">
              <p className="type-overline text-cta-text mb-2">Civic Workshops</p>
              <h2 className="type-h2 text-card-foreground mb-4">
                Request a Workshop or Presentation
              </h2>
              <p className="type-lead text-muted-foreground max-w-2xl mx-auto mb-8">
                We offer workshops and presentations on legal rights and consumer protection for community groups,
                schools, and civic organizations. Contact us to schedule a session.
              </p>
              <Button size="lg" className="min-h-[48px] px-7 craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold" asChild>
                <Link href="/contact?subject=Workshop%20Request" className="inline-flex items-center gap-2">
                  Request a Workshop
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
