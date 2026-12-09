import Link from "next/link"
import { Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion-reveal"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Institutional Governance
              </p>
              <CraftStamp className="text-base">Public Charter</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-5">
              <span className="relative inline-block">
                <span>Privacy &amp; Policy</span>
                <HandUnderline immediate durationMs={860} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Our standards for civic neutrality, anti-corruption integrity, and responsible stewardship of visitor
              information.
            </p>
          </div>
        </div>
      </header>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto">
          <div className="max-w-2xl space-y-8">
            <Reveal durationMs={415} className="relative pt-2">
              <CraftTape position="top-right" />
              <div className="craft-card-featured p-6 sm:p-8 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-organic-sm bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="type-h3 text-card-foreground">
                  Core Institutional Commitments
                </h2>
                <ul className="space-y-3 type-body text-foreground font-medium">
                  <li className="pb-3 border-b border-dashed border-border-strong/60">
                    We are not involved in any political or personal issues.
                  </li>
                  <li>We stand firmly against corruption in all forms.</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={80} durationMs={440} className="craft-card p-6 sm:p-8 space-y-6 type-body text-muted-foreground">
              <div>
                <h2 className="type-h3 text-foreground mb-3">
                  Information Collection &amp; Use
                </h2>
                <p>
                  Your privacy is important to us. We do not collect personal information unless you voluntarily
                  provide it through our contact forms, donation forms, or other direct communication. Any information
                  you share with us is used solely for the purpose of responding to your inquiries or providing the
                  services you request. We do not share your information with third parties except as required by law.
                </p>
              </div>

              <div className="pt-6 border-t border-dashed border-border-strong/60">
                <h2 className="type-h3 text-foreground mb-3">
                  Consent &amp; Inquiries
                </h2>
                <p>
                  By using our website, you consent to this privacy policy. If you have any questions or concerns about
                  how we handle information, please reach out through our Contact page.
                </p>
              </div>
            </Reveal>

            <div className="pt-2">
              <Button variant="outline" className="min-h-[44px] craft-button-outline bg-card px-5" asChild>
                <Link href="/contact" className="inline-flex items-center gap-2">
                  Contact Our Office
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
