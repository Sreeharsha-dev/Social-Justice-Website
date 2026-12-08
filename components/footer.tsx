import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { HandDivider } from "@/components/handmade-marks"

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
  { href: "/admin", label: "Admin Portal" },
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
    <footer className="surface-footer border-t-2 border-border-strong text-foreground">
      <div className="container mx-auto pt-7 pb-6 md:pt-9 md:pb-7">
        <div className="flex justify-center mb-5 md:mb-6">
          <HandDivider />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-x-5 gap-y-6 lg:gap-8 items-start">
          {/* Column 1: Institutional Identity */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-2.5">
            <Link href="/" className="group inline-flex items-center gap-2.5 rounded-md">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-organic-sm border border-border-strong bg-card shadow-sm transition-transform duration-fast group-hover:-rotate-2">
                <Image
                  src="/images/Logo.jpg"
                  alt="Social Justice and Legal Rights Forum emblem"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-base font-semibold leading-snug text-foreground">
                Social Justice &amp; Legal Rights Forum
              </span>
            </Link>
            <p className="type-caption text-muted-foreground max-w-sm leading-relaxed">
              Advocating for justice and equality for all through legal aid, education, and community engagement across
              India. Founded in 2020 as a non-political, non-profit forum.
            </p>
            <p className="inline-block craft-note px-3 py-1.5 text-xs tabular-figures">
              Registration: <span className="font-semibold">[REG_NO]</span> · Tax Exemption:{" "}
              <span className="font-semibold">[80G_STATUS]</span>
            </p>
            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center craft-button-outline bg-card text-muted-foreground hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (side by side with Our Services on mobile) */}
          <div className="col-span-1 lg:col-span-2">
            <h2 className="font-serif text-base font-semibold text-foreground mb-2.5">Quick Links</h2>
            <ul className="space-y-1">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-sm leading-snug text-muted-foreground hover:text-primary transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services & Support (side by side with Quick Links on mobile) */}
          <div className="col-span-1 lg:col-span-3">
            <h2 className="font-serif text-base font-semibold text-foreground mb-2.5">Our Services</h2>
            <ul className="space-y-1">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-block py-1 text-sm leading-snug transition-colors duration-fast ${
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
          </div>

          {/* Column 4: Contact Details */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h2 className="font-serif text-base font-semibold text-foreground mb-2.5">Contact</h2>
            <ul className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <li className="min-[400px]:col-span-2 sm:col-span-1 flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href="mailto:contact@socialjusticeandlegalrightsforum.com"
                  className="break-words min-w-0 leading-snug hover:text-primary transition-colors duration-fast"
                >
                  contact@socialjusticeandlegalrightsforum.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href="tel:+918711966999"
                  className="tabular-figures leading-snug hover:text-primary transition-colors duration-fast"
                >
                  (+91) 87119 66999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="leading-snug">Tirupati, Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border-strong/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="text-muted-foreground text-center sm:text-left">
            &copy; {new Date().getFullYear()} Social Justice &amp; Legal Rights Forum. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/privacy-policy"
              className="py-1 text-muted-foreground hover:text-primary transition-colors duration-fast"
            >
              Privacy &amp; Policy
            </Link>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <Link
              href="/contact"
              className="py-1 text-muted-foreground hover:text-primary transition-colors duration-fast"
            >
              Get Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
