"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Briefcase, Users, MapPin, Calendar, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeTab, setActiveTab] = useState("all")

  const filteredCareers = careersData.filter((career) => {
    if (activeTab === "all") return true
    return career.type === activeTab
  })

  return (
    <section id="careers" className="py-16 md:py-24 bg-surface-subtle border-b border-border" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-10"
        >
          <p className="text-xs font-medium tracking-wider text-primary mb-3">
            Join the Forum
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Careers &amp; Volunteer Opportunities
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Join our team and make a difference in advancing social justice and legal rights through professional or
            volunteer service.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="h-11 bg-card border border-border p-1 mb-8">
            <TabsTrigger value="all" className="min-h-[36px]">
              All Opportunities
            </TabsTrigger>
            <TabsTrigger value="job" className="min-h-[36px]">
              Jobs
            </TabsTrigger>
            <TabsTrigger value="volunteer" className="min-h-[36px]">
              Volunteer
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCareers.map((career) => (
                <article
                  key={career.id}
                  className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 sm:p-8 shadow-card"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground mb-3">
                      <span className="font-semibold text-primary">
                        {career.type === "job" ? "Employment" : "Volunteer"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{career.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>Posted {career.postedDate}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-card-foreground mb-3">
                      {career.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground mb-5 pb-5 border-b border-border">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                        {career.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        {career.type === "job" ? (
                          <Briefcase className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                        ) : (
                          <Users className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                        )}
                        {career.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                        {career.postedDate}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mb-5">
                      {career.description}
                    </p>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-serif text-base font-semibold text-card-foreground mb-2">
                          Responsibilities
                        </h4>
                        <ul className="space-y-1.5">
                          {career.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-semibold text-card-foreground mb-2">
                          Requirements
                        </h4>
                        <ul className="space-y-1.5">
                          {career.requirements.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full min-h-[44px] bg-primary text-primary-foreground hover:bg-primary/90" asChild>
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
                </article>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
