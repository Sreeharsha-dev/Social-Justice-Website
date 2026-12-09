"use client"

import type React from "react"
import { useState } from "react"
import { Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import type { AdminStatisticItem } from "@/components/admin/admin-types"

interface StatisticsPanelProps {
  statistics: AdminStatisticItem[]
  onChange: React.Dispatch<React.SetStateAction<AdminStatisticItem[]>>
}

export function StatisticsPanel({ statistics, onChange }: StatisticsPanelProps) {
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  const handleFieldChange = (id: string, field: "value" | "suffix" | "label", rawValue: string) => {
    onChange((prev) =>
      prev.map((stat) => {
        if (stat.id !== id) return stat
        if (field === "value") {
          const parsed = Number.parseInt(rawValue.replace(/[^0-9]/g, ""), 10)
          return { ...stat, value: Number.isFinite(parsed) ? parsed : 0 }
        }
        return { ...stat, [field]: rawValue }
      }),
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const response = await fetch("/api/admin/statistics", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statistics }),
      })

      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.error || "Failed to update statistics")
      }

      if (Array.isArray(payload?.data)) {
        onChange(payload.data as AdminStatisticItem[])
      }

      toast({
        title: "Statistics Updated",
        description: "Homepage impact metrics have been saved successfully.",
      })
    } catch (error) {
      toast({
        title: "Update Failed",
        description: error instanceof Error ? error.message : "Could not update statistics.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="craft-card overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-dashed border-border-strong/70 bg-surface-subtle khadi-ruled">
        <p className="type-hand text-cta-text text-base mb-0.5">Public Impact Ledger</p>
        <h2 className="font-serif text-xl font-semibold text-card-foreground">
          Statistics Management
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Update the impact metrics displayed on the homepage and About page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {statistics.map((stat) => (
            <div key={stat.id} className="craft-card bg-background p-4 sm:p-5 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor={`stat-label-${stat.id}`}>Metric Label</Label>
                <Input
                  id={`stat-label-${stat.id}`}
                  value={stat.label}
                  onChange={(e) => handleFieldChange(stat.id, "label", e.target.value)}
                  className="min-h-[44px] bg-card border-border-strong rounded-organic-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label htmlFor={`stat-value-${stat.id}`}>Numeric Value</Label>
                  <Input
                    id={`stat-value-${stat.id}`}
                    inputMode="numeric"
                    value={String(stat.value)}
                    onChange={(e) => handleFieldChange(stat.id, "value", e.target.value)}
                    className="min-h-[44px] bg-card border-border-strong rounded-organic-sm font-mono tabular-figures"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor={`stat-suffix-${stat.id}`}>Suffix</Label>
                  <Input
                    id={`stat-suffix-${stat.id}`}
                    value={stat.suffix}
                    onChange={(e) => handleFieldChange(stat.id, "suffix", e.target.value)}
                    placeholder="+"
                    className="min-h-[44px] bg-card border-border-strong rounded-organic-sm font-mono"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t border-dashed border-border-strong/70">
          <Button
            type="submit"
            disabled={isSaving}
            className="min-h-[44px] px-6 craft-button bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Save className="h-4 w-4 mr-2" aria-hidden="true" />
            {isSaving ? "Saving..." : "Update Statistics"}
          </Button>
        </div>
      </form>
    </div>
  )
}
