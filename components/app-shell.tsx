"use client"

import type React from "react"
import { usePathname } from "next/navigation"
import Navbar from "@/components/navbar"
import { PageTransition } from "@/components/motion-reveal"

export function AppShell({
  children,
  footer,
}: {
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  const pathname = usePathname() || "/"
  const isAdminDashboard = pathname.startsWith("/naresh/dashboard")

  if (isAdminDashboard) {
    return (
      <div id="main-content" className="min-h-screen bg-background text-foreground">
        <PageTransition routeKey={pathname}>{children}</PageTransition>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <div id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <PageTransition routeKey={pathname}>{children}</PageTransition>
      </div>
      {footer}
    </div>
  )
}
