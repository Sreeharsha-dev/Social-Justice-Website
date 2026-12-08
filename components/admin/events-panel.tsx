"use client"

import type React from "react"
import { useState } from "react"
import { Plus, Pencil, Trash2, Calendar, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import type { AdminEventItem } from "@/components/admin/admin-types"

interface EventsPanelProps {
  events: AdminEventItem[]
  onChange: React.Dispatch<React.SetStateAction<AdminEventItem[]>>
}

const emptyEventForm = {
  title: "",
  date: "",
  time: "10:00 AM to 12:00 PM",
  location: "",
  image: "/images/gallery-1.jpg",
  description: "",
  details: "",
}

export function EventsPanel({ events, onChange }: EventsPanelProps) {
  const { toast } = useToast()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<AdminEventItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminEventItem | null>(null)
  const [form, setForm] = useState(emptyEventForm)
  const [isSaving, setIsSaving] = useState(false)

  const openCreateDialog = () => {
    setEditingEvent(null)
    setForm(emptyEventForm)
    setDialogOpen(true)
  }

  const openEditDialog = (event: AdminEventItem) => {
    setEditingEvent(event)
    setForm({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      image: event.image,
      description: event.description,
      details: event.details,
    })
    setDialogOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.date.trim() || !form.location.trim() || !form.description.trim()) {
      toast({
        title: "Missing Required Fields",
        description: "Title, date, location, and description are required.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)
    try {
      if (editingEvent) {
        onChange((prev) =>
          prev.map((ev) => (ev.id === editingEvent.id ? { ...editingEvent, ...form } : ev)),
        )
        toast({
          title: "Event Updated",
          description: `"${form.title}" has been updated.`,
        })
      } else {
        const response = await fetch("/api/admin/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: form.title.trim(),
            date: form.date.trim(),
            time: form.time.trim(),
            location: form.location.trim(),
            image: form.image.trim() || "/images/gallery-1.jpg",
            description: form.description.trim(),
            details: form.details.trim(),
          }),
        })

        const payload = await response.json()
        if (!response.ok) {
          throw new Error(payload.error || "Failed to create event")
        }

        const created: AdminEventItem = {
          id: String(payload.data?.id ?? Date.now()),
          title: form.title.trim(),
          date: form.date.trim(),
          time: form.time.trim(),
          location: form.location.trim(),
          image: form.image.trim() || "/images/gallery-1.jpg",
          description: form.description.trim(),
          details: form.details.trim(),
        }
        onChange((prev) => [created, ...prev])
        toast({
          title: "Event Created",
          description: `"${created.title}" has been added to the schedule.`,
        })
      }
      setDialogOpen(false)
    } catch (error) {
      toast({
        title: "Save Failed",
        description: error instanceof Error ? error.message : "Could not save event.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    onChange((prev) => prev.filter((ev) => ev.id !== deleteTarget.id))
    toast({
      title: "Event Deleted",
      description: `"${deleteTarget.title}" was removed.`,
    })
    setDeleteTarget(null)
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-card">
      <div className="p-5 sm:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Events Management
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Schedule, update, or archive workshops and legal aid clinics.
          </p>
        </div>
        <Button
          type="button"
          onClick={openCreateDialog}
          className="w-full sm:w-auto min-h-[42px] bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap"
        >
          <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
          Add New Event
        </Button>
      </div>

      <div className="p-4 sm:p-6">
        {events.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-lg font-medium text-foreground mb-1">No events scheduled</p>
            <p className="text-sm text-muted-foreground mb-5">
              Create your first workshop or clinic to display on the public events page.
            </p>
            <Button type="button" variant="outline" onClick={openCreateDialog} className="min-h-[42px]">
              Create First Event
            </Button>
          </div>
        ) : (
          <>
            {/* Mobile Card Layout */}
            <div className="md:hidden space-y-3">
              {events.map((event) => (
                <article
                  key={event.id}
                  className="rounded-lg border border-border bg-background p-4 space-y-3"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base font-semibold text-foreground">{event.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                        <Calendar className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                        {event.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                        {event.time}
                      </span>
                    </div>
                    <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{event.location}</span>
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2 pt-1 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openEditDialog(event)}
                      className="h-9 px-3"
                    >
                      <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => setDeleteTarget(event)}
                      className="h-9 px-3"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Delete
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Table Layout */}
            <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle text-xs font-medium text-muted-foreground">
                    <th className="py-3 px-4 w-[36%]">Event</th>
                    <th className="py-3 px-4 w-[22%]">Date &amp; Time</th>
                    <th className="py-3 px-4 w-[24%]">Location</th>
                    <th className="py-3 px-4 w-[18%] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm bg-background">
                  {events.map((event) => (
                    <tr key={event.id} className="hover:bg-surface-subtle/60 transition-colors">
                      <td className="py-4 px-4 align-top">
                        <p className="font-serif font-semibold text-foreground">{event.title}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                          {event.description}
                        </p>
                      </td>
                      <td className="py-4 px-4 align-top whitespace-nowrap text-muted-foreground">
                        <p className="inline-flex items-center gap-1.5 text-foreground font-medium">
                          <Calendar className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                          {event.date}
                        </p>
                        <p className="flex items-center gap-1.5 text-xs mt-1">
                          <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                          {event.time}
                        </p>
                      </td>
                      <td className="py-4 px-4 align-top text-muted-foreground">
                        <p className="inline-flex items-start gap-1.5 text-xs sm:text-sm">
                          <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-1" aria-hidden="true" />
                          <span>{event.location}</span>
                        </p>
                      </td>
                      <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(event)}
                            className="h-9 px-3"
                          >
                            <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                            Edit
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeleteTarget(event)}
                            className="h-9 px-3"
                          >
                            <Trash2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[580px] rounded-lg max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {editingEvent ? "Edit Event" : "Add New Event"}
            </DialogTitle>
            <DialogDescription>
              Enter event schedule, location, and registration details.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Event Title</Label>
              <Input
                id="event-title"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Legal Rights Awareness Clinic"
                className="min-h-[42px]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-date">Date</Label>
                <Input
                  id="event-date"
                  value={form.date}
                  onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                  placeholder="July 15, 2025"
                  className="min-h-[42px]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-time">Time</Label>
                <Input
                  id="event-time"
                  value={form.time}
                  onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                  placeholder="10:00 AM to 1:00 PM"
                  className="min-h-[42px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-location">Location</Label>
                <Input
                  id="event-location"
                  value={form.location}
                  onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Tirupati Community Hall"
                  className="min-h-[42px]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-image">Image Path</Label>
                <Input
                  id="event-image"
                  value={form.image}
                  onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="/images/gallery-1.jpg"
                  className="min-h-[42px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-description">Summary Description</Label>
              <Textarea
                id="event-description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-details">Additional Details</Label>
              <Textarea
                id="event-details"
                value={form.details}
                onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
                rows={3}
              />
            </div>

            <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} className="min-h-[42px]">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="min-h-[42px] bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSaving ? "Saving..." : editingEvent ? "Save Changes" : "Create Event"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="w-[calc(100vw-2rem)] rounded-lg bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Event?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove &ldquo;{deleteTarget?.title}&rdquo; from the schedule.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-[42px]">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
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
