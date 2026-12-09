"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Image as ImageIcon,
  Calendar,
  Briefcase,
  BarChart3,
  Mail,
  LogOut,
  Menu,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { ThemeToggle } from "@/components/theme-provider"
import { useToast } from "@/hooks/use-toast"
import {
  clearAdminSession,
  getAdminSession,
  type AdminCareerItem,
  type AdminEventItem,
  type AdminGalleryItem,
  type AdminMessageItem,
  type AdminSession,
  type AdminStatisticItem,
} from "@/components/admin/admin-types"
import { OverviewPanel } from "@/components/admin/overview-panel"
import { GalleryPanel } from "@/components/admin/gallery-panel"
import { EventsPanel } from "@/components/admin/events-panel"
import { CareersPanel } from "@/components/admin/careers-panel"
import { StatisticsPanel } from "@/components/admin/statistics-panel"
import { MessagesPanel } from "@/components/admin/messages-panel"

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "events", label: "Events", icon: Calendar },
  { id: "careers", label: "Careers", icon: Briefcase },
  { id: "statistics", label: "Statistics", icon: BarChart3 },
  { id: "messages", label: "Messages", icon: Mail },
] as const

function formatMessageDate(value: string): string {
  if (!value) return ""
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

function normalizeMessages(submissions: AdminMessageItem[]): AdminMessageItem[] {
  return submissions.map((item) => ({
    ...item,
    createdAt: formatMessageDate(item.createdAt),
  }))
}

export default function AdminDashboard() {
  const router = useRouter()
  const { toast } = useToast()

  const [session, setSession] = useState<AdminSession | null>(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [activeTab, setActiveTab] = useState<string>("overview")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const [galleryItems, setGalleryItems] = useState<AdminGalleryItem[]>([])
  const [events, setEvents] = useState<AdminEventItem[]>([])
  const [careers, setCareers] = useState<AdminCareerItem[]>([])
  const [statistics, setStatistics] = useState<AdminStatisticItem[]>([])
  const [messages, setMessages] = useState<AdminMessageItem[]>([])

  useEffect(() => {
    const activeSession = getAdminSession()
    if (!activeSession) {
      router.replace("/naresh")
      return
    }
    setSession(activeSession)
    setAuthChecked(true)
  }, [router])

  useEffect(() => {
    if (!authChecked) return

    let isMounted = true

    async function hydrateFromApi() {
      const [gRes, eRes, cRes, sRes, mRes] = await Promise.allSettled([
        fetch("/api/admin/gallery", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/events", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/careers", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/statistics", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/messages", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)),
      ])

      if (!isMounted) return

      // Always replace local state, including empty arrays. This is what makes
      // deletes and cleared lists survive a page refresh.
      if (gRes.status === "fulfilled" && Array.isArray(gRes.value?.galleryItems)) {
        setGalleryItems(gRes.value.galleryItems)
      }
      if (eRes.status === "fulfilled" && Array.isArray(eRes.value?.events)) {
        setEvents(eRes.value.events)
      }
      if (cRes.status === "fulfilled" && Array.isArray(cRes.value?.careers)) {
        setCareers(cRes.value.careers)
      }
      if (sRes.status === "fulfilled" && Array.isArray(sRes.value?.statistics)) {
        setStatistics(sRes.value.statistics)
      }
      if (mRes.status === "fulfilled" && Array.isArray(mRes.value?.submissions)) {
        setMessages(normalizeMessages(mRes.value.submissions))
      }
    }

    hydrateFromApi()
    return () => {
      isMounted = false
    }
  }, [authChecked])

  // Refresh messages whenever the user opens the inbox or overview.
  useEffect(() => {
    if (!authChecked || (activeTab !== "messages" && activeTab !== "overview")) return

    let isMounted = true

    async function refreshMessages() {
      try {
        const response = await fetch("/api/admin/messages", { cache: "no-store" })
        if (!response.ok) return
        const payload = await response.json()
        if (isMounted && Array.isArray(payload?.submissions)) {
          setMessages(normalizeMessages(payload.submissions))
        }
      } catch {
        // Keep the current list if the refresh request fails.
      }
    }

    refreshMessages()
    return () => {
      isMounted = false
    }
  }, [authChecked, activeTab])

  // Poll messages while the dashboard is open so new contact-form inquiries
  // appear without needing a manual refresh.
  useEffect(() => {
    if (!authChecked) return

    const interval = window.setInterval(async () => {
      try {
        const response = await fetch("/api/admin/messages", { cache: "no-store" })
        if (!response.ok) return
        const payload = await response.json()
        if (Array.isArray(payload?.submissions)) {
          setMessages(normalizeMessages(payload.submissions))
        }
      } catch {
        // Ignore background refresh failures and retry on the next tick.
      }
    }, 20000)

    return () => window.clearInterval(interval)
  }, [authChecked])

  const handleLogout = () => {
    clearAdminSession()
    toast({
      title: "Signed Out",
      description: "Your admin session has been closed.",
    })
    router.push("/naresh")
  }

  const activeNavMeta = navItems.find((item) => item.id === activeTab) ?? navItems[0]

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background p-6 md:p-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      </div>
    )
  }

  const sidebarNavContent = (
    <nav aria-label="Admin sections" className="flex flex-col gap-1">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = activeTab === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveTab(item.id)
              setMobileNavOpen(false)
            }}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-organic-sm px-3 text-sm font-medium transition-colors duration-fast ${
              isActive
                ? "bg-highlight text-highlight-foreground font-semibold border border-dashed border-cta/50"
                : "text-sidebar-foreground hover:bg-sidebar-accent/70"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-border-strong bg-sidebar khadi-ruled p-5 sticky top-0 h-screen">
        <div>
          <div className="pb-5 mb-5 border-b border-dashed border-border-strong/70">
            <p className="type-hand text-cta-text text-base">Administration</p>
            <p className="font-serif text-lg font-semibold text-sidebar-foreground mt-0.5">
              Social Justice Forum
            </p>
          </div>
          {sidebarNavContent}
        </div>

        <div className="pt-5 border-t border-dashed border-border-strong/70 space-y-2">
          <div className="px-3 py-2 text-xs">
            <p className="font-medium text-sidebar-foreground truncate">{session?.user.name}</p>
            <p className="text-muted-foreground truncate">{session?.user.email}</p>
          </div>
          <Button variant="outline" className="w-full min-h-[44px] justify-start craft-button-outline bg-card" asChild>
            <Link href="/">
              <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" />
              View Public Site
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={handleLogout}
            className="w-full min-h-[44px] justify-start text-muted-foreground hover:text-destructive rounded-organic-sm"
          >
            <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-border bg-card/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open admin navigation"
                  className="lg:hidden min-h-[44px] min-w-[44px]"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(85vw,300px)] bg-sidebar khadi-ruled p-5 flex flex-col justify-between border-r border-border-strong">
                <div>
                  <SheetHeader className="text-left pb-5 mb-5 border-b border-dashed border-border-strong/70">
                    <SheetTitle className="font-serif text-lg">Social Justice Admin</SheetTitle>
                  </SheetHeader>
                  {sidebarNavContent}
                </div>
                <div className="pt-5 border-t border-dashed border-border-strong/70 space-y-2">
                  <Button variant="outline" className="w-full min-h-[44px] justify-start craft-button-outline bg-card" asChild>
                    <Link href="/">
                      <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" />
                      View Public Site
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleLogout}
                    className="w-full min-h-[44px] justify-start text-muted-foreground hover:text-destructive rounded-organic-sm"
                  >
                    <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                    Sign Out
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted-foreground hidden sm:inline">Admin</span>
              <span className="text-border hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-serif text-lg sm:text-xl font-semibold text-foreground truncate">
                {activeNavMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Sign out"
              onClick={handleLogout}
              className="lg:hidden min-h-[44px] min-w-[44px] text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <div key={activeTab} className="page-transition-enter">
            {activeTab === "overview" && (
              <OverviewPanel
                eventsCount={events.length}
                galleryCount={galleryItems.length}
                careersCount={careers.length}
                messages={messages}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "gallery" && (
              <GalleryPanel items={galleryItems} onChange={setGalleryItems} />
            )}

            {activeTab === "events" && (
              <EventsPanel events={events} onChange={setEvents} />
            )}

            {activeTab === "careers" && (
              <CareersPanel careers={careers} onChange={setCareers} />
            )}

            {activeTab === "statistics" && (
              <StatisticsPanel statistics={statistics} onChange={setStatistics} />
            )}

            {activeTab === "messages" && (
              <MessagesPanel messages={messages} onChange={setMessages} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
