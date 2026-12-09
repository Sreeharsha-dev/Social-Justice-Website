"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Plus, Pencil, Trash2, MapPin, Calendar } from "lucide-react"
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
import type { AdminGalleryItem } from "@/components/admin/admin-types"

interface GalleryPanelProps {
  items: AdminGalleryItem[]
  onChange: React.Dispatch<React.SetStateAction<AdminGalleryItem[]>>
}

const emptyForm = {
  title: "",
  date: "",
  location: "",
  image: "/images/gallery-1.jpg",
  description: "",
}

export function GalleryPanel({ items, onChange }: GalleryPanelProps) {
  const { toast } = useToast()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<AdminGalleryItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminGalleryItem | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const openCreateDialog = () => {
    setEditingItem(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  const openEditDialog = (item: AdminGalleryItem) => {
    setEditingItem(item)
    setForm({
      title: item.title,
      date: item.date,
      location: item.location,
      image: item.image,
      description: item.description,
    })
    setDialogOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.image.trim() || !form.description.trim()) {
      toast({
        title: "Missing Required Fields",
        description: "Title, image path, and description are required.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)
    try {
      const payloadBody = {
        title: form.title.trim(),
        date: form.date.trim() || new Date().toLocaleDateString("en-IN"),
        location: form.location.trim() || "Tirupati",
        image: form.image.trim(),
        description: form.description.trim(),
      }

      const response = await fetch("/api/admin/gallery", {
        method: editingItem ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingItem ? { id: editingItem.id, ...payloadBody } : payloadBody,
        ),
      })

      const payload = await response.json().catch(() => ({}))
      if (!response.ok || !payload?.data) {
        throw new Error(payload.error || "Failed to save gallery item")
      }

      const saved = payload.data as AdminGalleryItem

      if (editingItem) {
        onChange((prev) => prev.map((item) => (item.id === editingItem.id ? saved : item)))
        toast({
          title: "Gallery Item Updated",
          description: `"${saved.title}" has been updated.`,
        })
      } else {
        onChange((prev) => [saved, ...prev])
        toast({
          title: "Gallery Item Added",
          description: `"${saved.title}" has been published to the gallery.`,
        })
      }
      setDialogOpen(false)
    } catch (error) {
      toast({
        title: "Save Failed",
        description: error instanceof Error ? error.message : "Could not save gallery item.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    const target = deleteTarget
    setIsDeleting(true)

    try {
      const response = await fetch(`/api/admin/gallery?id=${encodeURIComponent(target.id)}`, {
        method: "DELETE",
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(payload.error || "Failed to delete gallery item")
      }

      onChange((prev) => prev.filter((item) => item.id !== target.id))
      toast({
        title: "Gallery Item Removed",
        description: `"${target.title}" was deleted.`,
      })
      setDeleteTarget(null)
    } catch (error) {
      toast({
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "Could not delete gallery item.",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="craft-card overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-dashed border-border-strong/70 bg-surface-subtle khadi-ruled flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="type-hand text-cta-text text-base mb-0.5">Visual Archive Ledger</p>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Gallery Management
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Add, edit, or remove photographs featured in the public gallery.
          </p>
        </div>
        <Button
          type="button"
          onClick={openCreateDialog}
          className="min-h-[44px] craft-button bg-primary text-primary-foreground hover:bg-primary-hover whitespace-nowrap"
        >
          <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
          Add New Image
        </Button>
      </div>

      <div className="p-5 sm:p-6">
        {items.length === 0 ? (
          <div className="craft-note py-10 px-6 text-center max-w-md mx-auto">
            <p className="font-serif text-lg font-medium mb-1">No gallery images yet</p>
            <p className="text-sm opacity-90 mb-5">
              Add your first photograph to populate the public gallery archive.
            </p>
            <Button type="button" variant="outline" onClick={openCreateDialog} className="min-h-[44px] craft-button-outline bg-card text-foreground">
              Add First Image
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden craft-card bg-background p-2 pb-0"
              >
                <div className="relative aspect-[4/3] w-full bg-surface-placeholder photo-veil rounded-organic-sm overflow-hidden">
                  <Image
                    src={item.image || "/images/gallery-1.jpg"}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover photo-grade"
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="mt-1.5 space-y-1 text-xs text-muted-foreground tabular-figures">
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.date}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.location}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-dashed border-border-strong/60">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openEditDialog(item)}
                      className="flex-1 min-h-[44px] craft-button-outline bg-card"
                    >
                      <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => setDeleteTarget(item)}
                      className="flex-1 min-h-[44px] rounded-organic-sm"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Delete
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {editingItem ? "Edit Gallery Image" : "Add Gallery Image"}
            </DialogTitle>
            <DialogDescription>
              Provide title, image path, event metadata, and caption.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gallery-title">Title</Label>
              <Input
                id="gallery-title"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Books Distribution Program"
                className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gallery-date">Date</Label>
                <Input
                  id="gallery-date"
                  value={form.date}
                  onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                  placeholder="June 10, 2025"
                  className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gallery-location">Location</Label>
                <Input
                  id="gallery-location"
                  value={form.location}
                  onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Tirupati"
                  className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gallery-image">Image Path</Label>
              <Input
                id="gallery-image"
                value={form.image}
                onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="/images/gallery-1.jpg"
                className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gallery-description">Description</Label>
              <Textarea
                id="gallery-description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the program captured in this photograph..."
                className="bg-background border-border-strong rounded-organic-sm"
                rows={4}
                required
              />
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="min-h-[44px] craft-button-outline bg-background"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="min-h-[44px] craft-button bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {isSaving ? "Saving..." : editingItem ? "Save Changes" : "Publish Image"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Gallery Item?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove &ldquo;{deleteTarget?.title}&rdquo; from the gallery list. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-[44px] craft-button-outline bg-background">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isDeleting}
              className="min-h-[44px] rounded-organic-sm bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
