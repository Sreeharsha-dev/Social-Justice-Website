"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { HandDivider } from "@/components/handmade-marks"
import { Reveal } from "@/components/motion-reveal"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
]

const serviceLinks = [
  { href: "/services/legal-aid", label: "Legal Aid" },
  { href: "/services/community-outreach", label: "Community Outreach" },
  { href: "/careers?type=volunteer", label: "Volunteer Opportunities" },
  { href: "/donate", label: "Make a Donation" },
]

const socialLinks = [
  {
    href: "https://www.facebook.com/profile.php?id=61577863854037",
    label: "Facebook",
    icon: Facebook,
  },
  {
    href: "https://www.instagram.com/socialjusticeandlegalrights/",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "http://www.linkedin.com/in/social-justice-and-legal-rights-forum",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.youtube.com/channel/UCUJ-iUnuNXvth6nzZXtFKwQ",
    label: "YouTube",
    icon: Youtube,
  },
]

export default function Footer() {
  return (
    <footer className="surface-footer khadi-ruled border-t-2 border-border-strong text-foreground">
      <div className="container mx-auto pt-8 pb-2 md:pt-12 md:pb-4">
        <div className="flex justify-center mb-6 md:mb-8">
          <HandDivider />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-8 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Institutional Identity */}
          <Reveal delayMs={0} durationMs={410} className="col-span-2 lg:col-span-4 space-y-3">
            <Link href="/" className="group inline-flex items-center gap-3 min-h-[44px] rounded-organic-sm">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-secondary-brand/80 bg-hero-surface shadow-sm transition-transform duration-fast group-hover:-rotate-3">
                <Image
                  src="/images/Logo.jpg"
                  alt="Social Justice and Legal Rights Forum emblem"
                  fill
                  sizes="44px"
                  className="object-cover scale-[1.68]"
                />
              </div>
              <span className="font-serif text-base font-bold leading-snug text-foreground">
                Social Justice &amp; Legal Rights Forum
              </span>
            </Link>
            <p className="type-caption text-muted-foreground max-w-sm">
              Advocating for justice and equality for all through legal aid, education, and community engagement across
              India. Founded in 2020 as a non-political, non-profit forum.
            </p>
            <p className="inline-block craft-note px-3.5 py-2 type-caption tabular-figures">
              Registration: <span className="font-semibold">[REG_NO]</span> · Tax Exemption:{" "}
              <span className="font-semibold">[80G_STATUS]</span>
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center craft-button-outline bg-card text-muted-foreground hover:text-primary"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          </Reveal>

          {/* Column 2: Quick Links */}
          <Reveal delayMs={65} durationMs={445} className="col-span-1 lg:col-span-2">
            <h2 className="font-serif text-base font-bold text-foreground mb-3">Quick Links</h2>
            <ul className="grid grid-rows-4 grid-flow-col gap-x-3 gap-y-0.5 sm:grid-flow-row sm:grid-cols-1 sm:grid-rows-none">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-muted-foreground hover:text-primary transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 3: Services & Support */}
          <Reveal delayMs={135} durationMs={395} className="col-span-1 lg:col-span-3">
            <h2 className="font-serif text-base font-bold text-foreground mb-3">Our Services</h2>
            <ul className="space-y-0.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-flex min-h-[36px] items-center text-sm transition-colors duration-fast ${
                      item.href === "/donate"
                        ? "font-semibold text-cta-text hover:underline"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 4: Contact Details */}
          <Reveal delayMs={200} durationMs={460} className="col-span-2 lg:col-span-3">
            <h2 className="font-serif text-base font-bold text-foreground mb-3">Contact</h2>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-1 shrink-0 text-secondary-brand" aria-hidden="true" />
                <a
                  href="mailto:contact@socialjusticeandlegalrightsforum.com"
                  className="break-all text-[13px] hover:text-primary transition-colors duration-fast min-h-[36px] inline-flex items-center"
                >
                  contact@socialjusticeandlegalrightsforum.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-1 shrink-0 text-secondary-brand" aria-hidden="true" />
                <a
                  href="tel:+918711966999"
                  className="tabular-figures hover:text-primary transition-colors duration-fast min-h-[36px] inline-flex items-center"
                >
                  (+91) 87119 66999
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-secondary-brand" aria-hidden="true" />
                <span className="py-1">Tirupati, Andhra Pradesh, India</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-5 pt-3 md:mt-6 md:pt-4 border-t border-dashed border-border-strong/75 flex flex-col sm:flex-row items-center justify-between gap-0.5 sm:gap-4">
          <p className="type-caption text-muted-foreground text-center sm:text-left">
            &copy; {new Date().getFullYear()} Social Justice &amp; Legal Rights Forum. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 type-caption">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[28px] sm:min-h-[36px] items-center text-muted-foreground hover:text-primary transition-colors duration-fast"
            >
              Privacy &amp; Policy
            </Link>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <Link
              href="/contact"
              className="inline-flex min-h-[28px] sm:min-h-[36px] items-center text-muted-foreground hover:text-primary transition-colors duration-fast"
            >
              Get Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
