"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-provider"

const primaryNavLinks = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
]

const serviceLinks = [
  { href: "/about", label: "About Forum" },
  { href: "/services/legal-aid", label: "Legal Aid" },
  { href: "/services/community-outreach", label: "Community Outreach" },
  { href: "/privacy-policy", label: "Privacy Policy" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const isScrolledRef = useRef(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24
      if (next !== isScrolledRef.current) {
        isScrolledRef.current = next
        setIsScrolled(next)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b surface-navbar transition-[box-shadow,background-color] duration-base ease-standard ${
        isScrolled ? "shadow-card" : ""
      }`}
    >
      <div className="container mx-auto">
        <div
          className={`flex items-center justify-between gap-4 lg:gap-8 transition-[height] duration-base ease-standard ${
            isScrolled ? "h-[62px]" : "h-16 md:h-[78px]"
          }`}
        >
          {/* Zone 1: Brand Emblem & Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 min-h-[44px] min-w-0 shrink-0 rounded-md"
          >
            <div
              className={`relative shrink-0 overflow-hidden rounded-organic-sm border border-border-strong bg-card shadow-sm transition-transform duration-fast ease-standard group-hover:-rotate-2 ${
                isScrolled ? "h-8 w-8" : "h-9 w-9"
              }`}
            >
              <Image
                src="/images/Logo.jpg"
                alt="Social Justice and Legal Rights Forum emblem"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-foreground whitespace-nowrap truncate max-w-[165px] sm:max-w-[260px] xl:max-w-none">
              Social Justice Forum
            </span>
          </Link>

          {/* Zone 2: Single-line Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {primaryNavLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-fast ease-standard ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <svg
                      viewBox="0 0 80 8"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute bottom-2 left-0 w-full h-2 overflow-visible"
                    >
                      <path
                        d="M2 5.5C22 2.2 54 1.8 78 5"
                        stroke="hsl(var(--cta))"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Crafted Sienna Donate CTA + Mobile Drawer */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <ThemeToggle />

            <Button
              asChild
              className="hidden sm:inline-flex min-h-[44px] px-5 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold whitespace-nowrap shrink-0"
            >
              <Link href="/donate">Donate</Link>
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="lg:hidden min-h-[44px] min-w-[44px] text-foreground hover:bg-secondary rounded-organic-sm"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[min(88vw,340px)] bg-background border-l border-border-strong p-6 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <SheetHeader className="text-left pb-5 border-b border-border">
                    <SheetTitle className="font-serif text-lg font-semibold text-foreground">
                      Social Justice &amp; Legal Rights Forum
                    </SheetTitle>
                    <SheetDescription className="text-xs text-muted-foreground">
                      Tirupati, Andhra Pradesh, India
                    </SheetDescription>
                  </SheetHeader>

                  <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1.5">
                    {primaryNavLinks.map((item) => {
                      const isActive =
                        item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setIsOpen(false)}
                          className={`flex min-h-[44px] items-center justify-between rounded-organic-sm px-3.5 text-base font-medium transition-colors duration-fast ${
                            isActive
                              ? "bg-highlight text-highlight-foreground font-semibold border border-dashed border-cta/50"
                              : "text-foreground hover:bg-secondary/75"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              className="h-2 w-2 rounded-full bg-cta shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      )
                    })}
                  </nav>

                  <div className="mt-6 pt-5 border-t border-border">
                    <p className="px-3 mb-2 type-overline text-muted-foreground">
                      Programs &amp; Information
                    </p>
                    <div className="flex flex-col gap-1">
                      {serviceLinks.map((item) => {
                        const isActive = pathname === item.href
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex min-h-[44px] items-center rounded-organic-sm px-3 text-sm transition-colors duration-fast ${
                              isActive
                                ? "bg-secondary text-primary font-semibold"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                            }`}
                          >
                            {item.label}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex flex-col gap-2.5">
                  <Button
                    asChild
                    className="w-full min-h-[44px] craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
                  >
                    <Link href="/donate" onClick={() => setIsOpen(false)}>
                      Donate Now
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full min-h-[44px] craft-button-outline bg-card border-border-strong"
                  >
                    <Link href="/admin" onClick={() => setIsOpen(false)}>
                      Admin Portal
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
