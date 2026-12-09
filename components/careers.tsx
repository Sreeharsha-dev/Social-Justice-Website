"use client"

import { useState } from "react"
import Link from "next/link"
import { Briefcase, Users, MapPin, Calendar, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"

const careersData = [
  {
    id: 1,
    title: "Legal Associate",
    type: "job" as const,
    location: "Tirupati, Andhra Pradesh, India",
    department: "Legal",
    postedDate: "May 15, 2025",
    description:
      "We are seeking a Legal Associate to join our team with experience in civil rights and consumer protection advocacy.",
    responsibilities: [
      "Provide legal assistance to clients",
      "Conduct legal research and analysis",
      "Draft legal documents and correspondence",
      "Represent clients in proceedings",
    ],
    requirements: [
      "Law degree (LL.B. or J.D.)",
      "Active bar council enrollment",
      "1 to 3 years of experience in civil rights law",
      "Strong research and writing skills",
    ],
  },
  {
    id: 2,
    title: "Legal Clinic Volunteer",
    type: "volunteer" as const,
    location: "Tirupati & Nearby Mandals",
    department: "Legal Aid",
    postedDate: "May 20, 2025",
    description:
      "Assist with community legal clinics through client intake, workshop support, and documentation.",
    responsibilities: [
      "Assist with resident intake and screening",
      "Provide coordination support to volunteer advocates",
      "Help organize legal awareness camps",
    ],
    requirements: [
      "Interest in legal aid and social justice",
      "Strong communication skills",
      "Ability to maintain confidentiality",
    ],
  },
]

export default function Careers() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredCareers = careersData.filter((career) => {
    if (activeTab === "all") return true
    return career.type === activeTab
  })

  return (
    <section id="careers" className="py-16 md:py-24 bg-surface-subtle khadi-ruled border-b border-border">
      <div className="container mx-auto">
        <Reveal durationMs={415} className="max-w-3xl mb-10">
          <p className="type-overline text-cta-text mb-3">
            Join the Forum
          </p>
          <h2 className="type-h2 text-foreground mb-4">
            <span className="relative inline-block whitespace-nowrap">
              <span>Careers</span>
              <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
            </span>{" "}
            &amp; Volunteer Opportunities
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            Join our team and make a difference in advancing social justice and legal rights through professional or
            volunteer service.
          </p>
        </Reveal>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="h-12 bg-card border border-border-strong rounded-organic-sm p-1 mb-8">
            <TabsTrigger value="all" className="min-h-[38px] rounded-organic-sm">
              All Opportunities
            </TabsTrigger>
            <TabsTrigger value="job" className="min-h-[38px] rounded-organic-sm">
              Jobs
            </TabsTrigger>
            <TabsTrigger value="volunteer" className="min-h-[38px] rounded-organic-sm">
              Volunteer
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 pt-2">
              {filteredCareers.map((career, idx) => (
                <Reveal
                  key={career.id}
                  as="article"
                  delayMs={idx * 75}
                  durationMs={410 + idx * 30}
                  className="relative flex flex-col justify-between craft-card p-6 sm:p-8"
                >
                  <CraftTape position={idx % 2 === 0 ? "top-left" : "top-right"} />
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 type-caption text-muted-foreground mb-3 tabular-figures">
                      <span className="font-semibold text-cta-text">
                        {career.type === "job" ? "Employment" : "Volunteer"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{career.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>Posted {career.postedDate}</span>
                    </div>

                    <h3 className="type-h3 text-card-foreground mb-3">
                      {career.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 type-caption text-muted-foreground mb-5 pb-5 border-b border-dashed border-border-strong/60">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                        {career.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        {career.type === "job" ? (
                          <Briefcase className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                        ) : (
                          <Users className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                        )}
                        {career.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-figures">
                        <Calendar className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                        {career.postedDate}
                      </span>
                    </div>

                    <p className="type-body text-muted-foreground mb-5">
                      {career.description}
                    </p>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="type-h4 text-card-foreground mb-2">
                          Responsibilities
                        </h4>
                        <ul className="space-y-1.5">
                          {career.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2 type-caption text-muted-foreground">
                              <Check className="h-4 w-4 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="type-h4 text-card-foreground mb-2">
                          Requirements
                        </h4>
                        <ul className="space-y-1.5">
                          {career.requirements.map((item) => (
                            <li key={item} className="flex items-start gap-2 type-caption text-muted-foreground">
                              <Check className="h-4 w-4 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold" asChild>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        career.type === "job"
                          ? `Job Application: ${career.title}`
                          : `Volunteer Application: ${career.title}`,
                      )}`}
                    >
                      {career.type === "job" ? "Apply Now" : "Volunteer"}
                    </Link>
                  </Button>
                </Reveal>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
