"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Calendar, Image as ImageIcon, Mail, Briefcase, MessageSquare, ArrowUpRight } from "lucide-react"
import type { AdminMessageItem } from "@/components/admin/admin-types"
import { Button } from "@/components/ui/button"

const monthlyActivityData = [
  { month: "Jul", visits: 1840 },
  { month: "Aug", visits: 2120 },
  { month: "Sep", visits: 1960 },
  { month: "Oct", visits: 2410 },
  { month: "Nov", visits: 2680 },
  { month: "Dec", visits: 2890 },
]

interface OverviewPanelProps {
  eventsCount: number
  galleryCount: number
  careersCount: number
  messages: AdminMessageItem[]
  onNavigateTab: (tab: string) => void
}

export function OverviewPanel({
  eventsCount,
  galleryCount,
  careersCount,
  messages,
  onNavigateTab,
}: OverviewPanelProps) {
  const unreadCount = messages.filter((m) => !m.read).length

  const summaryCards = [
    {
      label: "Upcoming Events",
      value: eventsCount,
      detail: "Published public programs",
      icon: Calendar,
      tab: "events",
    },
    {
      label: "Gallery Items",
      value: galleryCount,
      detail: "Archived field photographs",
      icon: ImageIcon,
      tab: "gallery",
    },
    {
      label: "Open Roles",
      value: careersCount,
      detail: "Jobs and volunteer tracks",
      icon: Briefcase,
      tab: "careers",
    },
    {
      label: "Unread Inquiries",
      value: unreadCount,
      detail: `${messages.length} total submissions`,
      icon: Mail,
      tab: "messages",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="group h-full flex flex-col justify-between text-left craft-card p-4 sm:p-5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between gap-2 w-full mb-2.5">
                <span className="text-xs font-medium text-muted-foreground truncate">{card.label}</span>
                <Icon className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono tabular-figures text-2xl sm:text-3xl font-semibold text-card-foreground">
                  {card.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center justify-between gap-1">
                  <span className="truncate">{card.detail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <div className="lg:col-span-7 min-w-0 rounded-lg border border-border bg-card p-5 sm:p-6 shadow-card flex flex-col justify-between">
          <div className="mb-5">
            <h2 className="font-serif text-lg font-semibold text-card-foreground">
              Monthly Portal Engagement
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Public page visits across the past 6 months
            </p>
          </div>

          <div className="h-[250px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyActivityData} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  width={38}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted) / 0.5)" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border-strong))",
                    borderRadius: "var(--radius-sm)",
                    color: "hsl(var(--card-foreground))",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 rounded-lg border border-border bg-card p-5 sm:p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-dashed border-border-strong/60">
              <div className="min-w-0">
                <h2 className="font-serif text-lg font-semibold text-card-foreground truncate">
                  Recent Messages
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  Latest public contact inquiries
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs shrink-0 rounded-organic-sm border-border-strong"
                onClick={() => onNavigateTab("messages")}
              >
                View All
              </Button>
            </div>

            {messages.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                No contact inquiries have been received yet.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {messages.slice(0, 4).map((msg) => (
                  <li key={msg.id} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onNavigateTab("messages")}
                      className="w-full text-left flex items-start gap-3 rounded-sm hover:opacity-85 transition-opacity"
                    >
                      <MessageSquare className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-card-foreground truncate">{msg.name}</p>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-sm shrink-0 ${
                              msg.read
                                ? "bg-surface-subtle text-muted-foreground"
                                : "bg-highlight text-highlight-foreground font-semibold"
                            }`}
                          >
                            {msg.read ? "Read" : "Unread"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">{msg.subject}</p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
