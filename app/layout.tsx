import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AppShell } from "@/components/app-shell"
import { Toaster } from "@/components/ui/toaster"
import { SiteDataProvider } from "@/components/site-data-provider"
import { getCareers, getEvents, getGalleryItems, getStatistics } from "@/lib/db"

export const dynamic = "force-dynamic"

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [events, galleryItems, careers, statistics] = await Promise.all([
    getEvents(),
    getGalleryItems(),
    getCareers(),
    getStatistics(),
  ])

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Kalam:wght@400;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&display=swap"
        />
      </head>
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
          <SiteDataProvider initialData={{ events, galleryItems, careers, statistics }}>
            <AppShell>{children}</AppShell>
          </SiteDataProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
