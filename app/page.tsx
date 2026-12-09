import Hero from "@/components/hero"
import About from "@/components/about"
import Statistics from "@/components/statistics"
import TrustTransparency from "@/components/trust-transparency"
import HomeEvents from "@/components/home-events"
import HomeGallery from "@/components/home-gallery"
import ContactCta from "@/components/contact-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Statistics />
      <TrustTransparency />
      <HomeEvents />
      <HomeGallery />
      <ContactCta />
    </main>
  )
}
