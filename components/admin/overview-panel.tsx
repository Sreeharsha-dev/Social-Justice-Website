"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Calendar, Image as ImageIcon, Mail, Briefcase, MessageSquare } from "lucide-react"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="text-left craft-card p-5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-secondary-brand" aria-hidden="true" />
              </div>
              <div className="font-serif tabular-figures text-3xl font-semibold text-card-foreground">
                {card.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{card.detail}</p>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 craft-card p-5 sm:p-6">
          <div className="mb-6 pb-4 border-b border-dashed border-border-strong/60">
            <p className="type-hand text-cta-text text-base mb-0.5">Portal Activity</p>
            <h2 className="font-serif text-lg font-semibold text-card-foreground">
              Monthly Portal Engagement
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Public page visits across the past 6 months
            </p>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyActivityData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border-strong))" strokeOpacity={0.5} vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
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
                    borderRadius: "10px",
                    color: "hsl(var(--card-foreground))",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="visits" fill="hsl(var(--secondary-brand))" radius={[6, 6, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 craft-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-dashed border-border-strong/60">
              <div>
                <p className="type-hand text-cta-text text-base mb-0.5">Correspondence Desk</p>
                <h2 className="font-serif text-lg font-semibold text-card-foreground">
                  Recent Messages
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Latest public contact inquiries
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-[38px] text-xs craft-button-outline bg-background"
                onClick={() => onNavigateTab("messages")}
              >
                View All
              </Button>
            </div>

            {messages.length === 0 ? (
              <p className="craft-note px-4 py-6 text-sm text-center">
                No contact inquiries have been received yet.
              </p>
            ) : (
              <ul className="divide-y divide-dashed divide-border-strong/50">
                {messages.slice(0, 4).map((msg) => (
                  <li key={msg.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                    <MessageSquare className="h-4 w-4 text-secondary-brand shrink-0 mt-1" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-card-foreground truncate">{msg.name}</p>
                        <span
                          className={`text-xs shrink-0 ${
                            msg.read ? "text-muted-foreground" : "font-semibold text-cta-text"
                          }`}
                        >
                          {msg.read ? "Read" : "Unread"}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{msg.subject}</p>
                    </div>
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
