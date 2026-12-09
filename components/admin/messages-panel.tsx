"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, Check, Trash2, Reply } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import type { AdminMessageItem } from "@/components/admin/admin-types"

interface MessagesPanelProps {
  messages: AdminMessageItem[]
  onChange: React.Dispatch<React.SetStateAction<AdminMessageItem[]>>
}

export function MessagesPanel({ messages, onChange }: MessagesPanelProps) {
  const { toast } = useToast()
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all")
  const [deleteTarget, setDeleteTarget] = useState<AdminMessageItem | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const filteredMessages = messages.filter((msg) => {
    if (filter === "unread") return !msg.read
    if (filter === "read") return msg.read
    return true
  })

  const handleMarkAsRead = async (msg: AdminMessageItem) => {
    setBusyId(msg.id)
    try {
      const response = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg.id }),
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.error || "Failed to update message status")
      }

      onChange((prev) =>
        prev.map((item) => (item.id === msg.id ? { ...item, read: true } : item)),
      )
      toast({
        title: "Marked as Read",
        description: `Inquiry from ${msg.name} marked as read.`,
      })
    } catch (error) {
      toast({
        title: "Action Failed",
        description: error instanceof Error ? error.message : "Could not update message.",
        variant: "destructive",
      })
    } finally {
      setBusyId(null)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    const target = deleteTarget
    setBusyId(target.id)
    try {
      const response = await fetch(`/api/admin/messages?id=${encodeURIComponent(target.id)}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.error || "Failed to delete message")
      }

      onChange((prev) => prev.filter((item) => item.id !== target.id))
      toast({
        title: "Message Deleted",
        description: `Inquiry from ${target.name} has been deleted.`,
      })
    } catch (error) {
      toast({
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "Could not delete message.",
        variant: "destructive",
      })
    } finally {
      setBusyId(null)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="craft-card overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-dashed border-border-strong/70 bg-surface-subtle khadi-ruled flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="type-hand text-cta-text text-base mb-0.5">Public Correspondence</p>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Contact Form Submissions
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Review, reply to, and triage inquiries sent through the public contact form.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-organic-sm bg-background border border-border-strong self-start sm:self-auto">
          {(["all", "unread", "read"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`min-h-[36px] px-3 rounded-organic-sm text-xs font-semibold capitalize transition-colors ${
                filter === tab
                  ? "bg-highlight text-highlight-foreground border border-dashed border-highlight-stroke/60"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {filteredMessages.length === 0 ? (
          <div className="craft-note py-10 px-6 text-center max-w-md mx-auto">
            <p className="font-serif text-lg font-medium mb-1">No messages in this view</p>
            <p className="text-sm opacity-90">
              Switch filters or check back once new contact submissions arrive.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((msg) => (
              <article
                key={msg.id}
                className="craft-card bg-background p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground mb-1 tabular-figures">
                      <span className={msg.read ? "text-muted-foreground" : "font-semibold text-cta-text"}>
                        {msg.read ? "Read" : "Unread"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{msg.createdAt}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{msg.name}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mt-1">
                      <span className="inline-flex items-center gap-1 break-all">
                        <Mail className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                        {msg.email}
                      </span>
                      {msg.phone && (
                        <span className="inline-flex items-center gap-1 tabular-figures">
                          <Phone className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                          {msg.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed border-border-strong/60">
                  <p className="text-sm font-semibold text-foreground mb-1">Subject: {msg.subject}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{msg.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {!msg.read && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={busyId === msg.id}
                      onClick={() => handleMarkAsRead(msg)}
                      className="min-h-[44px] px-3.5 craft-button-outline bg-card"
                    >
                      <Check className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Mark as Read
                    </Button>
                  )}
                  <Button type="button" variant="outline" size="sm" className="min-h-[44px] px-3.5 craft-button-outline bg-card" asChild>
                    <a
                      href={`mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                    >
                      <Reply className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Reply
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={busyId === msg.id}
                    onClick={() => setDeleteTarget(msg)}
                    className="min-h-[44px] px-3.5 rounded-organic-sm"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Contact Message?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the inquiry from {deleteTarget?.name}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-[44px] craft-button-outline bg-background">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="min-h-[44px] rounded-organic-sm bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
