import type React from "react"
import type { Metadata } from "next"
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AppShell } from "@/components/app-shell"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: true,
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: true,
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
  display: "swap",
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  title: "Social Justice & Legal Rights Forum",
  description:
    "Advocating for social justice, consumer protection, and legal rights for underserved communities across India.",
  openGraph: {
    title: "Social Justice & Legal Rights Forum",
    description:
      "Advocating for social justice, consumer protection, and legal rights for underserved communities across India.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${caveat.variable}`}
    >
      <body className="font-sans bg-background text-foreground paper-grain">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AppShell footer={<Footer />}>{children}</AppShell>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
