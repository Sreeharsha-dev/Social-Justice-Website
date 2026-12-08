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
import { eventsData } from "@/lib/events-data"
import { galleryData } from "@/lib/gallery-data"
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

const initialGallery: AdminGalleryItem[] = galleryData.map((item) => ({
  id: String(item.id),
  title: item.title,
  date: item.date,
  location: item.location,
  image: item.image,
  description: item.description,
}))

const initialEvents: AdminEventItem[] = eventsData.map((event) => ({
  id: String(event.id),
  title: event.title,
  date: event.date,
  time: event.time,
  location: event.location,
  image: event.image.startsWith("/placeholder") ? "/images/gallery-1.jpg" : event.image,
  description: event.description,
  details: event.details,
}))

const initialCareers: AdminCareerItem[] = [
  {
    id: "career-1",
    title: "Legal Associate",
    type: "job",
    location: "Tirupati, Andhra Pradesh, India",
    department: "Legal",
    postedDate: "May 15, 2025",
    description:
      "Provide legal assistance, conduct research, and represent underserved clients in civil and consumer rights matters.",
    responsibilities: [
      "Provide legal assistance to clients",
      "Conduct legal research and analysis",
      "Draft legal documents and correspondence",
    ],
    requirements: [
      "Law degree (LL.B. or J.D.)",
      "Active bar council enrollment",
      "1 to 3 years of experience in civil rights law",
    ],
  },
  {
    id: "career-2",
    title: "Community Legal Clinic Volunteer",
    type: "volunteer",
    location: "Tirupati & Yerravari Palle, Andhra Pradesh",
    department: "Outreach",
    postedDate: "May 20, 2025",
    description:
      "Assist with resident intake, educational material distribution, and logistics during community awareness clinics.",
    responsibilities: [
      "Assist with resident intake during outreach camps",
      "Coordinate educational workshop materials",
    ],
    requirements: [
      "Interest in legal rights and social justice",
      "Strong communication skills in Telugu or English",
    ],
  },
]

const initialStatistics: AdminStatisticItem[] = [
  { id: "stat-cases", value: 5000, label: "Cases Handled", suffix: "+" },
  { id: "stat-volunteers", value: 200, label: "Volunteers", suffix: "+" },
  { id: "stat-partners", value: 50, label: "Community Partners", suffix: "" },
  { id: "stat-years", value: 12, label: "Years of Service", suffix: "" },
]

const initialMessages: AdminMessageItem[] = [
  {
    id: "msg-1",
    name: "Ramesh Naidu",
    email: "ramesh.naidu@example.com",
    phone: "+91 98480 12345",
    subject: "Volunteer Application: Community Legal Clinic",
    message:
      "I am a final-year law student in Tirupati interested in volunteering for upcoming weekend legal awareness camps.",
    createdAt: "May 18, 2025",
    read: false,
  },
  {
    id: "msg-2",
    name: "Lakshmi Devi",
    email: "lakshmi.d@example.com",
    phone: "+91 94401 67890",
    subject: "Consumer Rights Consultation Inquiry",
    message:
      "Seeking guidance on filing a consumer protection complaint regarding unfair billing by a local service provider.",
    createdAt: "May 16, 2025",
    read: false,
  },
  {
    id: "msg-3",
    name: "Kiran Kumar",
    email: "kiran.kumar@example.com",
    subject: "Workshop Request for Government School",
    message:
      "We would like to request a legal literacy and student guidance session at our high school next month.",
    createdAt: "May 12, 2025",
    read: true,
  },
]

export default function AdminDashboard() {
  const router = useRouter()
  const { toast } = useToast()

  const [session, setSession] = useState<AdminSession | null>(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [activeTab, setActiveTab] = useState<string>("overview")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const [galleryItems, setGalleryItems] = useState<AdminGalleryItem[]>(initialGallery)
  const [events, setEvents] = useState<AdminEventItem[]>(initialEvents)
  const [careers, setCareers] = useState<AdminCareerItem[]>(initialCareers)
  const [statistics, setStatistics] = useState<AdminStatisticItem[]>(initialStatistics)
  const [messages, setMessages] = useState<AdminMessageItem[]>(initialMessages)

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
        fetch("/api/admin/gallery").then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/events").then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/careers").then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/statistics").then((r) => (r.ok ? r.json() : null)),
        fetch("/api/admin/messages").then((r) => (r.ok ? r.json() : null)),
      ])

      if (!isMounted) return

      if (gRes.status === "fulfilled" && Array.isArray(gRes.value?.galleryItems) && gRes.value.galleryItems.length > 0) {
        setGalleryItems(gRes.value.galleryItems)
      }
      if (eRes.status === "fulfilled" && Array.isArray(eRes.value?.events) && eRes.value.events.length > 0) {
        setEvents(eRes.value.events)
      }
      if (cRes.status === "fulfilled" && Array.isArray(cRes.value?.careers) && cRes.value.careers.length > 0) {
        setCareers(cRes.value.careers)
      }
      if (sRes.status === "fulfilled" && Array.isArray(sRes.value?.statistics) && sRes.value.statistics.length > 0) {
        setStatistics(sRes.value.statistics)
      }
      if (mRes.status === "fulfilled" && Array.isArray(mRes.value?.submissions) && mRes.value.submissions.length > 0) {
        setMessages(
          mRes.value.submissions.map((item: AdminMessageItem) => ({
            ...item,
            createdAt: item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN") : "",
          })),
        )
      }
    }

    hydrateFromApi()
    return () => {
      isMounted = false
    }
  }, [authChecked])

  const handleLogout = () => {
    clearAdminSession()
    toast({
      title: "Signed Out",
      description: "Your admin session has been closed.",
    })
    router.push("/naresh")
  }

  const unreadCount = messages.filter((m) => !m.read).length

  const tabCounts: Record<string, number | undefined> = {
    gallery: galleryItems.length,
    events: events.length,
    careers: careers.length,
    statistics: statistics.length,
    messages: unreadCount > 0 ? unreadCount : undefined,
  }

  const activeNavMeta = navItems.find((item) => item.id === activeTab) ?? navItems[0]

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background p-6 md:p-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
    <nav aria-label="Admin sections" className="flex flex-col gap-1.5">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = activeTab === item.id
        const count = tabCounts[item.id]
        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              setActiveTab(item.id)
              setMobileNavOpen(false)
            }}
            className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-organic-sm px-3 text-sm font-medium transition-colors duration-fast ${
              isActive
                ? "bg-highlight text-highlight-foreground font-semibold border border-dashed border-cta/50"
                : "text-sidebar-foreground hover:bg-sidebar-accent/70 border border-transparent"
            }`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </span>
            {typeof count === "number" && (
              <span
                className={`text-xs font-mono tabular-figures px-1.5 py-0.5 rounded-sm ${
                  isActive
                    ? "bg-card/70 text-highlight-foreground"
                    : "bg-card text-muted-foreground border border-border"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )

  const sidebarFooterContent = (
    <div className="pt-4 border-t border-dashed border-border-strong/70 space-y-2.5">
      <div className="rounded-organic-sm border border-border bg-card px-3 py-2.5 text-xs">
        <p className="font-semibold text-card-foreground truncate">{session?.user.name}</p>
        <p className="text-muted-foreground truncate mt-0.5">{session?.user.email}</p>
      </div>
      <div className="grid grid-cols-1 gap-2">
        <Button variant="outline" className="w-full min-h-[40px] justify-start craft-button-outline bg-card" asChild>
          <Link href="/">
            <ExternalLink className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
            View Public Site
          </Link>
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={handleLogout}
          className="w-full min-h-[40px] justify-start text-muted-foreground hover:text-destructive rounded-organic-sm"
        >
          <LogOut className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
          Sign Out
        </Button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-border-strong bg-sidebar p-5 sticky top-0 h-screen overflow-y-auto">
        <div>
          <div className="pb-4 mb-4 border-b border-dashed border-border-strong/70">
            <p className="type-hand text-cta-text text-base">Administration</p>
            <p className="font-serif text-lg font-semibold text-sidebar-foreground mt-0.5 leading-snug">
              Social Justice Forum
            </p>
          </div>
          {sidebarNavContent}
        </div>

        {sidebarFooterContent}
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-border bg-card px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Open admin navigation"
                  className="lg:hidden h-10 w-10 shrink-0 rounded-organic-sm border-border-strong bg-background"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[min(85vw,300px)] bg-sidebar border-r border-border-strong p-5 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <SheetHeader className="text-left pb-4 mb-4 border-b border-dashed border-border-strong/70">
                    <p className="type-hand text-cta-text text-base">Administration</p>
                    <SheetTitle className="font-serif text-lg font-semibold text-sidebar-foreground">
                      Social Justice Forum
                    </SheetTitle>
                  </SheetHeader>
                  {sidebarNavContent}
                </div>
                {sidebarFooterContent}
              </SheetContent>
            </Sheet>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted-foreground hidden sm:inline">Admin</span>
              <span className="text-border-strong hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-serif text-lg sm:text-xl font-semibold text-foreground truncate">
                {activeNavMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex lg:hidden h-9 px-3 rounded-organic-sm border-border-strong bg-background text-xs"
              asChild
            >
              <Link href="/">
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Public Site
              </Link>
            </Button>
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Sign out"
              onClick={handleLogout}
              className="lg:hidden h-10 w-10 text-muted-foreground hover:text-destructive rounded-organic-sm"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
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
        </main>
      </div>
    </div>
  )
}
