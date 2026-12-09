"use client"

import Image from "next/image"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

const charterObjectives = [
  "To empower and promote Legal Rights through a proper cell for all possible development and welfare of society.",
  "To protect and build awareness of Legal Rights for needy people and detect cases in society through proper channels, bringing them before the Government.",
  "The right to be protected against marketing of goods and services which are hazardous to life and property.",
  "The right to be informed about the quality, quantity, potency, purity, standard, and price of goods or services so as to protect consumers against unfair trade practices.",
  "The right to be assured, wherever possible, of access to a variety of goods and services at competitive prices.",
  "The right to be heard and to be assured that consumers' interests will receive due consideration at appropriate forums.",
  "The right to seek redressal against unfair trade practices, restrictive trade practices, or unscrupulous exploitation of consumers.",
  "To provide support services to elderly people, destitute individuals, and orphans by way of food and shelter in every possible manner for their well-being.",
  "To conduct women empowerment and awareness programmes and trainings on Human Rights and Consumer Protection with the participation of the local public.",
  "To conduct health and sanitary awareness camps and programmes, and to provide care, education, relief, and rehabilitation support for HIV/AIDS affected and infected persons and their families.",
  "To uphold that all activities are purely charitable and non-religious in nature, not motivated by profit, and that the society shall remain irrevocable.",
]

const milestones = [
  {
    step: "01",
    year: "2020",
    title: "Foundation Established",
    description:
      "The Social Justice and Legal Rights Forum was founded to empower and uplift the underprivileged, marking the beginning of our journey for justice and equality.",
  },
  {
    step: "02",
    year: "2022",
    title: "Empowering Young Learners",
    description:
      "Distributed essential accessories to government school children, helping them pursue their education with confidence and dignity.",
  },
  {
    step: "03",
    year: "2022",
    title: "Celebrating Academic Excellence",
    description:
      "Honored a young scholar who achieved Mandal First in 10th examinations, supporting her next steps with a scholarship for further studies.",
  },
  {
    step: "04",
    year: "2023",
    title: "Lifesavers in Action",
    description:
      "Provided urgent blood support to over 90 individuals, including pregnant women, making a life-saving difference in critical moments.",
  },
  {
    step: "05",
    year: "2024",
    title: "Supporting Future Scholars",
    description:
      "Distributed exam accessories to government school students, empowering the next generation to excel in their academic pursuits.",
  },
]

const leadershipTeam = [
  {
    name: "Naresh Babu Reddycherla",
    role: "Founder & President",
    image: "/images/Naresh.jpg",
    description: "Visionary leader with 15+ years in social justice and nonprofit advocacy.",
  },
  {
    name: "D. Sudeer Kumar",
    role: "Vice President",
    image: "/images/vicepresident.jpg",
    description: "Legal expert committed to advancing human rights and legal aid.",
  },
  {
    name: "P. Naveen Chandrakanth",
    role: "Secretary",
    image: "/images/NaveenChandra.jpg",
    description: "Drives initiatives in public health, education, and legal awareness.",
  },
  {
    name: "C. Yugandhar",
    role: "Joint Secretary",
    image: "/images/image.png",
    description: "Manages volunteer coordination and community development events.",
  },
  {
    name: "Sumathi Chalasani",
    role: "Treasurer",
    image: "/images/image.png",
    description: "Experienced in nonprofit finance and grassroots community engagement.",
  },
  {
    name: "T. Omkar",
    role: "Executive Member",
    image: "/images/image.png",
    description: "Supports outreach operations and facilitates welfare programs.",
  },
  {
    name: "M. Raja",
    role: "Executive Member",
    image: "/images/image.png",
    description: "Assists in mobilizing community resources and organizing initiatives.",
  },
]

export default function WhoWeArePage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Institutional Profile
              </p>
              <CraftStamp className="text-base">Charter &amp; Officers</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block">
                <span>Who We Are</span>
                <HandUnderline immediate durationMs={860} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              A voluntary, humanitarian, non-governmental, non-political, non-communal, non-sectarian, and non-profit
              society operating across India to protect legal and consumer rights.
            </p>
          </div>
        </div>
      </header>

      {/* Charter & Milestones */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Charter Objectives */}
            <Reveal durationMs={420} className="lg:col-span-7">
              <p className="type-overline text-cta-text mb-2">
                Founding Charter
              </p>
              <h2 className="type-h2 text-foreground mb-4">
                About Us &amp; Core Objectives
              </h2>
              <p className="type-body text-muted-foreground mb-8 prose-measure">
                The society functions anywhere within India and does not carry out activities outside of India. Its
                charter is anchored in eleven core commitments:
              </p>

              <ol className="craft-card p-6 sm:p-8 divide-y divide-dashed divide-border-strong/60">
                {charterObjectives.map((objective, idx) => (
                  <li key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="type-hand text-lg text-cta-text tabular-figures pt-0.5 shrink-0 w-8">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <p className="type-body text-muted-foreground">
                      {objective}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Milestones */}
            <Reveal delayMs={110} durationMs={450} className="lg:col-span-5">
              <p className="type-overline text-cta-text mb-2">
                Chronology
              </p>
              <h2 className="type-h2 text-foreground mb-8">
                Milestones
              </h2>

              <div className="space-y-5">
                {milestones.map((milestone, idx) => (
                  <article
                    key={`${milestone.year}-${milestone.step}`}
                    className={`craft-card p-5 sm:p-6 ${
                      idx === 0 ? "craft-card-featured" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="type-hand text-xl text-cta-text tabular-figures">
                        {milestone.year}
                      </span>
                      <span className="type-caption text-muted-foreground tabular-figures">
                        Milestone {milestone.step}
                      </span>
                    </div>
                    <h3 className="type-h4 text-card-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="type-caption text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <Reveal durationMs={410} className="max-w-2xl mb-10">
            <p className="type-overline text-cta-text mb-2">
              Guiding Principles
            </p>
            <h2 className="type-h2 text-foreground">
              Our{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span>Mission</span>
                <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
              </span>{" "}
              &amp; Vision
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delayMs={0} durationMs={415}>
              <article className="craft-card p-6 sm:p-8 h-full">
                <p className="type-hand text-cta-text mb-1">Our Mandate</p>
                <h3 className="type-h3 text-primary mb-4">Our Mission</h3>
                <p className="type-body text-muted-foreground prose-measure">
                  To promote legal awareness, uphold consumer rights, and support vulnerable communities through
                  voluntary, humanitarian efforts. We are committed to empowering citizens with knowledge, protecting the
                  underprivileged, advocating for justice, and offering welfare services, ensuring all actions remain
                  non-political, non-profit, and inclusive across India.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={85} durationMs={450}>
              <article className="craft-card p-6 sm:p-8 h-full">
                <p className="type-hand text-cta-text mb-1">Our Horizon</p>
                <h3 className="type-h3 text-primary mb-4">Our Vision</h3>
                <p className="type-body text-muted-foreground prose-measure">
                  A just, informed, and compassionate society where every individual, regardless of background, enjoys
                  equal legal rights, consumer protection, social dignity, and access to essential services.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto">
          <Reveal durationMs={415} className="max-w-2xl mb-12">
            <p className="type-overline text-cta-text mb-2">
              Governance &amp; Stewardship
            </p>
            <h2 className="type-h2 text-foreground mb-4">
              Our{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span>Leadership</span>
                <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
              </span>{" "}
              Team
            </h2>
            <p className="type-lead text-muted-foreground prose-measure">
              Dedicated officers and executive members guiding our legal awareness, student welfare, and community
              relief initiatives.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 pt-2">
            {leadershipTeam.map((member, idx) => (
              <Reveal
                key={member.name}
                delayMs={(idx % 4) * 65}
                durationMs={405 + (idx % 2) * 35}
              >
                <article className="relative craft-card p-2.5 pb-0 flex flex-col h-full">
                  <CraftTape position="top-center" />
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-organic-sm bg-surface-placeholder photo-veil">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top photo-grade"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="type-hand text-base text-cta-text mb-1">{member.role}</p>
                    <h3 className="type-h4 text-card-foreground mb-2">
                      {member.name}
                    </h3>
                    <p className="type-caption text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
