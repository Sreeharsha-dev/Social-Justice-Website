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
    <div className="rounded-lg border border-border bg-card shadow-card">
      <div className="p-5 sm:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Contact Form Submissions
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Review, reply to, and triage inquiries sent through the public contact form.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-md bg-surface-subtle border border-border w-full sm:w-auto">
          {(["all", "unread", "read"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`h-9 px-3 rounded text-xs font-medium capitalize transition-colors ${
                filter === tab
                  ? "bg-card text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {filteredMessages.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-lg font-medium text-foreground mb-1">No messages in this view</p>
            <p className="text-sm text-muted-foreground">
              Switch filters or check back once new contact submissions arrive.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((msg) => (
              <article
                key={msg.id}
                className="rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-foreground truncate">{msg.name}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-sm shrink-0 ${
                        msg.read
                          ? "bg-surface-subtle text-muted-foreground"
                          : "bg-highlight text-highlight-foreground font-semibold"
                      }`}
                    >
                      {msg.read ? "Read" : "Unread"}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground tabular-figures shrink-0">{msg.createdAt}</span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 break-words min-w-0">
                    <Mail className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{msg.email}</span>
                  </span>
                  {msg.phone && (
                    <span className="inline-flex items-center gap-1.5 tabular-figures shrink-0">
                      <Phone className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{msg.phone}</span>
                    </span>
                  )}
                </div>

                <div className="pt-3 border-t border-border">
                  <p className="text-sm font-semibold text-foreground mb-1">{msg.subject}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{msg.message}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border">
                  <div className="flex flex-wrap items-center gap-2">
                    {!msg.read && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busyId === msg.id}
                        onClick={() => handleMarkAsRead(msg)}
                        className="h-9 px-3.5"
                      >
                        <Check className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                        Mark as Read
                      </Button>
                    )}
                    <Button type="button" variant="outline" size="sm" className="h-9 px-3.5" asChild>
                      <a
                        href={`mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                      >
                        <Reply className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                        Reply
                      </a>
                    </Button>
                  </div>

                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={busyId === msg.id}
                    onClick={() => setDeleteTarget(msg)}
                    className="h-9 px-3.5"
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
        <AlertDialogContent className="w-[calc(100vw-2rem)] rounded-lg bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Contact Message?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the inquiry from {deleteTarget?.name}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-[42px]">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="min-h-[42px] bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
