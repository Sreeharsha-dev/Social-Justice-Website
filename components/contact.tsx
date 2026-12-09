"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"

export default function Contact() {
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
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (subjectParam) {
      setFormData((prev) => ({ ...prev, subject: subjectParam }))
    }
  }, [subjectParam])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We will get back to you soon.",
      })
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch {
      toast({
        title: "Submission Error",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto">
        <Reveal durationMs={410} className="max-w-3xl mb-12">
          <p className="type-overline text-cta-text mb-3">
            Reach Our Team
          </p>
          <h2 className="type-h2 text-foreground mb-4">
            <span className="relative inline-block">
              <span>Contact Us</span>
              <HandUnderline durationMs={640} className="absolute -bottom-1.5 left-0 w-full" />
            </span>
          </h2>
          <p className="type-lead text-muted-foreground prose-measure">
            Have questions or want to get involved? Reach out using the form below or contact us directly.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <Reveal durationMs={420} className="lg:col-span-5 craft-card p-6 sm:p-8 space-y-6">
            <h3 className="type-h3 text-foreground">Get in Touch</h3>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all">contact@socialjusticeandlegalrightsforum.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                <span className="tabular-figures">(+91) 87119 66999</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                <span>Tirupati, Andhra Pradesh, India</span>
              </div>
            </div>

            <div className="pt-5 border-t border-dashed border-border-strong/60">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
                <h4 className="type-h4 text-foreground">Office Hours</h4>
              </div>
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Monday to Friday</dt>
                  <dd className="font-medium text-foreground tabular-figures">9:00 AM to 5:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Saturday</dt>
                  <dd className="font-medium text-foreground tabular-figures">10:00 AM to 2:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Sunday</dt>
                  <dd className="text-muted-foreground">Closed</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delayMs={80} durationMs={445} className="lg:col-span-7 relative pt-2">
            <CraftTape position="top-right" />
            <div className="craft-card-featured p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-phone">Phone</Label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    rows={6}
                    className="bg-background border-border-strong rounded-organic-sm"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover font-semibold"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
