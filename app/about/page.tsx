import About from "@/components/about"
import WorkDone from "@/components/work-done"
import Statistics from "@/components/statistics"
import TrustTransparency from "@/components/trust-transparency"
import Testimonials from "@/components/testimonials"
import Sponsors from "@/components/sponsors"
import ContactCta from "@/components/contact-cta"
import { HandUnderline, CraftStamp } from "@/components/handmade-marks"

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                About the Forum
              </p>
              <CraftStamp className="text-base">Founded 2020</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              <span className="relative inline-block">
                <span>About Us</span>
                <HandUnderline immediate durationMs={860} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Learn about our mission, vision, values, governance stewardship, and the programs we operate to promote
              social justice, consumer protection, and equal legal rights.
            </p>
          </div>
        </div>
      </header>
      <About />
      <WorkDone />
      <Statistics />
      <TrustTransparency />
      <Testimonials />
      <Sponsors />
      <ContactCta />
    </main>
  )
}
