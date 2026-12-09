"use client"

import type React from "react"
import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

interface ContactFormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

function ContactFormSection() {
  const searchParams = useSearchParams()
  const subjectParam = searchParams.get("subject") || ""
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: subjectParam,
    message: "",
  })
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false)

  useEffect(() => {
    if (subjectParam) {
      setFormData((prev) => ({ ...prev, subject: subjectParam }))
    }
  }, [subjectParam])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (submittedSuccessfully) setSubmittedSuccessfully(false)
  }

  const validate = (): boolean => {
    const nextErrors: ContactFormErrors = {}
    if (!formData.name.trim()) nextErrors.name = "Please enter your full name."
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (!formData.subject.trim()) nextErrors.subject = "Please provide a subject for your inquiry."
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters."
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setSubmittedSuccessfully(false)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}))
        throw new Error(errPayload.error || "Unable to send your message.")
      }

      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. A confirmation email has been sent to your inbox.",
      })
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
      setSubmittedSuccessfully(true)
    } catch (error) {
      toast({
        title: "Submission Failed",
        description:
          error instanceof Error
            ? error.message
            : "There was an error sending your message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Details Panel */}
          <Reveal durationMs={415} className="lg:col-span-5">
            <aside className="craft-card p-6 sm:p-8 space-y-8">
              <div>
                <p className="type-hand text-cta-text mb-1">Tirupati Desk</p>
                <h2 className="type-h3 text-foreground mb-2">Get in Touch</h2>
                <p className="type-caption text-muted-foreground leading-relaxed">
                  Reach our Tirupati office directly for legal aid referrals, volunteer coordination, or workshop
                  requests.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans text-sm font-semibold text-foreground">Email</h3>
                    <a
                      href="mailto:contact@socialjusticeandlegalrightsforum.com"
                      className="text-sm text-muted-foreground hover:text-primary break-all transition-colors"
                    >
                      contact@socialjusticeandlegalrightsforum.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-foreground">Phone</h3>
                    <a
                      href="tel:+918711966999"
                      className="text-sm text-muted-foreground hover:text-primary tabular-figures transition-colors"
                    >
                      (+91) 87119 66999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-foreground">Address</h3>
                    <p className="text-sm text-muted-foreground">
                      Tirupati
                      <br />
                      Andhra Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-dashed border-border-strong/60">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
                  <h3 className="type-h4 text-foreground">Office Hours</h3>
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Monday to Friday</dt>
                    <dd className="font-medium text-foreground tabular-figures">9:00 AM to 5:00 PM</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Saturday</dt>
                    <dd className="font-medium text-foreground tabular-figures">10:00 AM to 2:00 PM</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Sunday</dt>
                    <dd className="font-medium text-muted-foreground">Closed</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delayMs={80} durationMs={445} className="lg:col-span-7 relative pt-2">
            <CraftTape position="top-right" />
            <div className="craft-card-featured p-6 sm:p-8">
              <p className="type-hand text-cta-text mb-1">Direct Correspondence</p>
              <h2 className="type-h3 text-card-foreground mb-2">
                Send a Message
              </h2>
              <p className="type-caption text-muted-foreground mb-6">
                Fill out the form below and a forum coordinator will follow up with you.
              </p>

              {submittedSuccessfully && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-organic-sm border border-dashed border-success/50 bg-success-subtle p-4 text-sm text-foreground"
                >
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Your message has been received.</p>
                    <p className="text-muted-foreground mt-0.5">
                      A confirmation email has been sent to your inbox, and our team typically replies within 2 business days.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                      aria-invalid={!!errors.name}
                      required
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs font-medium text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email address"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject of your inquiry"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                      aria-invalid={!!errors.subject}
                      required
                    />
                    {errors.subject && (
                      <p role="alert" className="text-xs font-medium text-destructive">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share details of your inquiry, legal aid request, or volunteer interest..."
                    rows={6}
                    className="bg-background border-border-strong rounded-organic-sm"
                    aria-invalid={!!errors.message}
                    required
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold"
                >
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Regional Map Embed (Tirupati, Andhra Pradesh) */}
        <Reveal delayMs={110} durationMs={440} className="mt-14 md:mt-16 craft-card overflow-hidden p-2">
          <div className="overflow-hidden rounded-organic-sm border border-border">
            <iframe
              src="https://maps.google.com/maps?q=Tirupati%2C%20Andhra%20Pradesh%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="360"
              className="w-full border-0 block"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tirupati, Andhra Pradesh location map"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Reach Our Team
              </p>
              <CraftStamp className="text-base">Tirupati Office</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block">
                <span>Contact Us</span>
                <HandUnderline immediate durationMs={840} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Have questions about legal aid, upcoming clinics, or volunteer roles? Reach out using the form below or
              contact our Tirupati office directly.
            </p>
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="container mx-auto py-16 text-center type-hand text-lg text-muted-foreground">
            Opening correspondence form...
          </div>
        }
      >
        <ContactFormSection />
      </Suspense>
    </main>
  )
}
