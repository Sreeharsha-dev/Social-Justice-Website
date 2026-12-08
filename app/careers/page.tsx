"use client"

import type React from "react"
import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Briefcase, Users, MapPin, Calendar, Search, RotateCcw, Check, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

interface CareerOpportunity {
  id: number
  title: string
  type: "job" | "volunteer"
  location: string
  department: string
  postedDate: string
  description: string
  responsibilities: string[]
  requirements: string[]
}

interface ApplicationTarget {
  roleTitle: string
  roleType: "job" | "volunteer" | "general"
  department: string
}

interface ApplicationFormErrors {
  name?: string
  email?: string
  phone?: string
  coverLetter?: string
}

const careersData: CareerOpportunity[] = [
  {
    id: 1,
    title: "Legal Associate",
    type: "job",
    location: "Tirupati, Andhra Pradesh, India",
    department: "Legal",
    postedDate: "May 15, 2025",
    description:
      "We are seeking a Legal Associate to join our team. The ideal candidate will have experience in civil rights law and a passion for social justice.",
    responsibilities: [
      "Provide legal assistance to clients",
      "Conduct legal research and analysis",
      "Draft legal documents and correspondence",
      "Represent clients in court proceedings",
      "Collaborate with other team members on cases",
    ],
    requirements: [
      "Law degree (LL.B. or J.D.)",
      "Active bar council enrollment",
      "1 to 3 years of experience in civil or consumer rights law",
      "Strong research and writing skills",
      "Commitment to social justice",
    ],
  },
  {
    id: 2,
    title: "Community Legal Clinic Volunteer",
    type: "volunteer",
    location: "Tirupati & Yerravari Palle, Andhra Pradesh",
    department: "Legal Aid & Outreach",
    postedDate: "May 20, 2025",
    description:
      "Support our community legal clinics and awareness drives by assisting with resident intake, documentation, and local workshop coordination.",
    responsibilities: [
      "Assist with resident intake during outreach camps",
      "Coordinate educational workshop materials and logistics",
      "Support students during academic kit distributions",
      "Maintain accurate attendance and feedback records",
    ],
    requirements: [
      "Passion for civic rights and community service",
      "Strong communication skills in Telugu or English",
      "Ability to maintain strict confidentiality",
      "Commitment of at least 4 hours per week",
    ],
  },
]

const initialApplicationForm = {
  name: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  portfolioUrl: "",
  coverLetter: "",
}

function CareersContent() {
  const searchParams = useSearchParams()
  const rawType = searchParams.get("type")
  const initialTab = rawType === "job" || rawType === "volunteer" ? rawType : "all"
  const { toast } = useToast()

  const [activeTab, setActiveTab] = useState<string>(initialTab)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState<ApplicationTarget | null>(null)
  const [formData, setFormData] = useState(initialApplicationForm)
  const [errors, setErrors] = useState<ApplicationFormErrors>({})
  const [submitError, setSubmitError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [lastSubmitted, setLastSubmitted] = useState<{ roleTitle: string; email: string } | null>(null)

  useEffect(() => {
    if (rawType === "job" || rawType === "volunteer" || rawType === "all") {
      setActiveTab(rawType)
    }
  }, [rawType])

  const filteredCareers = careersData.filter((career) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      career.title.toLowerCase().includes(query) ||
      career.description.toLowerCase().includes(query) ||
      career.location.toLowerCase().includes(query) ||
      career.department.toLowerCase().includes(query)

    const matchesType = activeTab === "all" || career.type === activeTab
    return matchesSearch && matchesType
  })

  const hasActiveFilters = searchQuery.trim().length > 0 || activeTab !== "all"

  const resetFilters = () => {
    setSearchQuery("")
    setActiveTab("all")
  }

  const openApplicationModal = (target: ApplicationTarget) => {
    setSelectedRole(target)
    setErrors({})
    setSubmitError("")
  }

  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (submitError) setSubmitError("")
  }

  const validateApplication = (): boolean => {
    const nextErrors: ApplicationFormErrors = {}
    if (!formData.name.trim()) nextErrors.name = "Please enter your full name."
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (!formData.phone.trim()) nextErrors.phone = "Please enter a phone number."
    if (!formData.coverLetter.trim() || formData.coverLetter.trim().length < 15) {
      nextErrors.coverLetter = "Please write at least 15 characters about your experience or interest."
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole || !validateApplication()) return

    setIsSubmitting(true)
    setSubmitError("")

    try {
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roleTitle: selectedRole.roleTitle,
          roleType: selectedRole.roleType,
          department: selectedRole.department,
          ...formData,
        }),
      })

      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(payload.error || "Unable to submit your application.")
      }

      const applicantEmail = formData.email.trim()
      const appliedRole = selectedRole.roleTitle
      setLastSubmitted({ roleTitle: appliedRole, email: applicantEmail })
      setFormData(initialApplicationForm)
      setSelectedRole(null)

      toast({
        title: "Application Submitted",
        description: `Confirmation email sent to ${applicantEmail}. Our team will review your application shortly.`,
      })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "There was an error submitting your application."
      setSubmitError(message)
      toast({
        title: "Submission Failed",
        description: message,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto">
        {lastSubmitted && (
          <div
            role="status"
            className="mb-8 flex items-start gap-3 rounded-organic-sm border border-dashed border-success/50 bg-success-subtle p-4 text-sm text-foreground"
          >
            <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                Application received for {lastSubmitted.roleTitle}.
              </p>
              <p className="text-muted-foreground mt-0.5">
                A confirmation email has been sent to {lastSubmitted.email}, and our Tirupati team has been notified.
              </p>
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-6">
            <TabsList className="h-12 bg-surface-subtle border border-border-strong rounded-organic-sm p-1 w-full md:w-auto grid grid-cols-3 md:inline-flex">
              <TabsTrigger value="all" className="min-h-[38px] text-xs sm:text-sm rounded-organic-sm">
                All Roles
              </TabsTrigger>
              <TabsTrigger value="job" className="min-h-[38px] text-xs sm:text-sm rounded-organic-sm">
                Jobs
              </TabsTrigger>
              <TabsTrigger value="volunteer" className="min-h-[38px] text-xs sm:text-sm rounded-organic-sm">
                Volunteer
              </TabsTrigger>
            </TabsList>

            <div className="relative w-full md:w-72">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Search opportunities"
                placeholder="Search opportunities..."
                className="min-h-[44px] pl-10 bg-card border-border-strong rounded-organic-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between type-caption text-muted-foreground mb-8 pb-4 border-b border-dashed border-border-strong/70">
            <p className="tabular-figures">
              Showing {filteredCareers.length} of {careersData.length} open opportunities
            </p>
            {hasActiveFilters && (
              <Button type="button" variant="ghost" size="sm" onClick={resetFilters} className="min-h-[44px] text-xs">
                <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Reset filters
              </Button>
            )}
          </div>

          <TabsContent value={activeTab} className="mt-0">
            {filteredCareers.length === 0 ? (
              <div className="craft-note p-8 sm:p-10 text-center max-w-lg mx-auto my-6">
                <p className="type-hand text-xl mb-1">No Matching Postings</p>
                <h2 className="type-h3 mb-2">
                  No opportunities found
                </h2>
                <p className="type-caption opacity-90 mb-6">
                  Try adjusting your search keywords or switching between Jobs and Volunteer roles.
                </p>
                <Button type="button" variant="outline" onClick={resetFilters} className="min-h-[44px] craft-button-outline bg-card text-foreground">
                  Show All Opportunities
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 pt-2">
                {filteredCareers.map((career, idx) => (
                  <Reveal
                    key={career.id}
                    as="article"
                    delayMs={idx * 80}
                    durationMs={420 + idx * 25}
                    className="relative flex flex-col justify-between craft-card p-6 sm:p-8"
                  >
                    <CraftTape position={idx % 2 === 0 ? "top-left" : "top-right"} />
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 type-caption text-muted-foreground mb-3 tabular-figures">
                        <span className="font-semibold text-cta-text">
                          {career.type === "job" ? "Employment" : "Volunteer"}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{career.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>Posted {career.postedDate}</span>
                      </div>

                      <h2 className="type-h3 text-card-foreground mb-3">
                        {career.title}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 type-caption text-muted-foreground mb-5 pb-5 border-b border-dashed border-border-strong/60">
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
                        <span className="inline-flex items-center gap-1.5 tabular-figures">
                          <Calendar className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                          {career.postedDate}
                        </span>
                      </div>

                      <p className="type-body text-muted-foreground mb-6">
                        {career.description}
                      </p>

                      <div className="space-y-5 mb-8">
                        <div>
                          <h3 className="type-h4 text-card-foreground mb-2.5">
                            Responsibilities
                          </h3>
                          <ul className="space-y-2">
                            {career.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 type-caption text-muted-foreground">
                                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="type-h4 text-card-foreground mb-2.5">
                            Requirements
                          </h3>
                          <ul className="space-y-2">
                            {career.requirements.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 type-caption text-muted-foreground">
                                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="button"
                      onClick={() =>
                        openApplicationModal({
                          roleTitle: career.title,
                          roleType: career.type,
                          department: career.department,
                        })
                      }
                      className="w-full min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold"
                    >
                      {career.type === "job" ? "Apply Now" : "Apply to Volunteer"}
                    </Button>
                  </Reveal>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <Reveal delayMs={90} durationMs={435} className="mt-14 relative pt-3">
          <CraftTape position="top-center" />
          <div className="craft-card-featured p-6 sm:p-10 text-center">
            <p className="type-hand text-cta-text text-lg mb-1">Open Expressions of Interest</p>
            <h2 className="type-h3 text-foreground mb-2">
              General Career &amp; Volunteer Inquiries
            </h2>
            <p className="type-body text-muted-foreground max-w-2xl mx-auto mb-6">
              Do not see a position that matches your background? We welcome expressions of interest from advocates,
              educators, and community volunteers passionate about social justice.
            </p>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() =>
                openApplicationModal({
                  roleTitle: "General Career / Volunteer Inquiry",
                  roleType: "general",
                  department: "General",
                })
              }
              className="min-h-[44px] craft-button-outline bg-background px-6"
            >
              Submit General Application
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Career / Volunteer Application Dialog */}
      <Dialog open={!!selectedRole} onOpenChange={(open) => !open && setSelectedRole(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[580px] max-h-[90vh] overflow-y-auto bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <DialogHeader>
            <DialogTitle className="type-h3 text-card-foreground">
              Apply: {selectedRole?.roleTitle}
            </DialogTitle>
            <DialogDescription className="type-caption text-muted-foreground">
              Submit your details below. Both you and our Tirupati coordinator team will receive an email copy.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleApplicationSubmit} noValidate className="space-y-4">
            {submitError && (
              <div
                role="alert"
                className="rounded-organic-sm border border-dashed border-destructive/50 bg-destructive-subtle px-4 py-3 text-sm text-destructive font-medium"
              >
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="apply-name">Full Name</Label>
                <Input
                  id="apply-name"
                  name="name"
                  value={formData.name}
                  onChange={handleFieldChange}
                  placeholder="Your full name"
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                  aria-invalid={!!errors.name}
                  required
                />
                {errors.name && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="apply-email">Email Address</Label>
                <Input
                  id="apply-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                  placeholder="you@example.com"
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                  aria-invalid={!!errors.email}
                  required
                />
                {errors.email && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="apply-phone">Phone Number</Label>
                <Input
                  id="apply-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleFieldChange}
                  placeholder="+91 98765 43210"
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                  aria-invalid={!!errors.phone}
                  required
                />
                {errors.phone && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="apply-location">Current City (Optional)</Label>
                <Input
                  id="apply-location"
                  name="location"
                  value={formData.location}
                  onChange={handleFieldChange}
                  placeholder="Tirupati, Andhra Pradesh"
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="apply-experience">Experience / Qualification (Optional)</Label>
                <Input
                  id="apply-experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleFieldChange}
                  placeholder="e.g., LL.B., 2 years practice"
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="apply-portfolio">Resume / LinkedIn Link (Optional)</Label>
                <Input
                  id="apply-portfolio"
                  name="portfolioUrl"
                  type="url"
                  value={formData.portfolioUrl}
                  onChange={handleFieldChange}
                  placeholder="https://..."
                  className="min-h-[42px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="apply-cover">Why would you like to join? / Cover Note</Label>
              <Textarea
                id="apply-cover"
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleFieldChange}
                placeholder="Share your background, availability, and interest in this role..."
                rows={4}
                className="bg-background border-border-strong rounded-organic-sm"
                aria-invalid={!!errors.coverLetter}
                required
              />
              {errors.coverLetter && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {errors.coverLetter}
                </p>
              )}
            </div>

            <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedRole(null)}
                className="min-h-[44px] craft-button-outline bg-background"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[44px] px-6 craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold"
              >
                {isSubmitting ? "Submitting Application..." : "Submit Application"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default function CareersPage() {
  return (
    <main className="pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Join the Forum
              </p>
              <CraftStamp className="text-base">Advocates &amp; Volunteers</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block whitespace-nowrap">
                <span>Careers</span>
                <HandUnderline immediate durationMs={880} className="absolute -bottom-2 left-0 w-full" />
              </span>{" "}
              &amp; Volunteer Opportunities
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Join our team and help strengthen social justice and legal rights. We offer both professional positions
              and grassroots volunteer roles.
            </p>
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="container mx-auto py-16 text-center type-hand text-lg text-muted-foreground">
            Gathering open opportunities...
          </div>
        }
      >
        <CareersContent />
      </Suspense>
    </main>
  )
}
