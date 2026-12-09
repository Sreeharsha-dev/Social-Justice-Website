"use client"

import type React from "react"
import { useState } from "react"
import { Plus, Pencil, Trash2, MapPin, Briefcase, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import type { AdminCareerItem } from "@/components/admin/admin-types"

interface CareersPanelProps {
  careers: AdminCareerItem[]
  onChange: React.Dispatch<React.SetStateAction<AdminCareerItem[]>>
}

interface CareerFormState {
  title: string
  type: "job" | "volunteer"
  location: string
  department: string
  postedDate: string
  description: string
  responsibilitiesText: string
  requirementsText: string
}

const createEmptyCareerForm = (type: "job" | "volunteer"): CareerFormState => ({
  title: "",
  type,
  location: "Tirupati, Andhra Pradesh, India",
  department: type === "job" ? "Legal" : "Community Outreach",
  postedDate: new Date().toLocaleDateString("en-IN", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }),
  description: "",
  responsibilitiesText: "",
  requirementsText: "",
})

export function CareersPanel({ careers, onChange }: CareersPanelProps) {
  const { toast } = useToast()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCareer, setEditingCareer] = useState<AdminCareerItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminCareerItem | null>(null)
  const [form, setForm] = useState<CareerFormState>(createEmptyCareerForm("job"))
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const openCreateDialog = (type: "job" | "volunteer") => {
    setEditingCareer(null)
    setForm(createEmptyCareerForm(type))
    setDialogOpen(true)
  }

  const openEditDialog = (career: AdminCareerItem) => {
    setEditingCareer(career)
    setForm({
      title: career.title,
      type: career.type,
      location: career.location,
      department: career.department,
      postedDate: career.postedDate,
      description: career.description,
      responsibilitiesText: career.responsibilities.join("\n"),
      requirementsText: career.requirements.join("\n"),
    })
    setDialogOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const responsibilities = form.responsibilitiesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
    const requirements = form.requirementsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      responsibilities.length === 0 ||
      requirements.length === 0
    ) {
      toast({
        title: "Missing Required Fields",
        description: "Title, description, and at least one responsibility and requirement are required.",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)
    try {
      const payloadBody = {
        title: form.title.trim(),
        type: form.type,
        location: form.location.trim(),
        department: form.department.trim(),
        postedDate: form.postedDate.trim(),
        description: form.description.trim(),
        responsibilities,
        requirements,
      }

      const response = await fetch("/api/admin/careers", {
        method: editingCareer ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingCareer ? { id: editingCareer.id, ...payloadBody } : payloadBody,
        ),
      })

      const payload = await response.json().catch(() => ({}))
      if (!response.ok || !payload?.data) {
        throw new Error(payload.error || "Failed to save opportunity")
      }

      const saved = payload.data as AdminCareerItem

      if (editingCareer) {
        onChange((prev) => prev.map((c) => (c.id === editingCareer.id ? saved : c)))
        toast({
          title: "Opportunity Updated",
          description: `"${saved.title}" has been updated.`,
        })
      } else {
        onChange((prev) => [saved, ...prev])
        toast({
          title: "Opportunity Published",
          description: `"${saved.title}" has been added to Careers.`,
        })
      }
      setDialogOpen(false)
    } catch (error) {
      toast({
        title: "Save Failed",
        description: error instanceof Error ? error.message : "Could not save opportunity.",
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
      const response = await fetch(`/api/admin/careers?id=${encodeURIComponent(target.id)}`, {
        method: "DELETE",
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(payload.error || "Failed to delete opportunity")
      }

      onChange((prev) => prev.filter((c) => c.id !== target.id))
      toast({
        title: "Opportunity Removed",
        description: `"${target.title}" was deleted.`,
      })
      setDeleteTarget(null)
    } catch (error) {
      toast({
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "Could not delete opportunity.",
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
          <p className="type-hand text-cta-text text-base mb-0.5">Opportunity Registry</p>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Careers Management
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage open employment postings and volunteer roles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => openCreateDialog("volunteer")}
            className="min-h-[44px] craft-button-outline bg-card whitespace-nowrap"
          >
            <Users className="h-4 w-4 mr-2" aria-hidden="true" />
            Add Volunteer Role
          </Button>
          <Button
            type="button"
            onClick={() => openCreateDialog("job")}
            className="min-h-[44px] craft-button bg-primary text-primary-foreground hover:bg-primary-hover whitespace-nowrap"
          >
            <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
            Add Job Posting
          </Button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {careers.length === 0 ? (
          <div className="craft-note py-10 px-6 text-center max-w-md mx-auto">
            <p className="font-serif text-lg font-medium mb-1">No career listings yet</p>
            <p className="text-sm opacity-90 mb-5">
              Post an employment or volunteer opportunity to begin receiving applications.
            </p>
            <Button type="button" variant="outline" onClick={() => openCreateDialog("job")} className="min-h-[44px] craft-button-outline bg-card text-foreground">
              Add First Opportunity
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {careers.map((career) => (
              <article
                key={career.id}
                className="craft-card bg-background p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground tabular-figures">
                    <span className="font-semibold text-cta-text">
                      {career.type === "job" ? "Employment" : "Volunteer"}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{career.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>Posted {career.postedDate}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{career.title}</h3>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-secondary-brand shrink-0" aria-hidden="true" />
                    <span>{career.location}</span>
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{career.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEditDialog(career)}
                    className="min-h-[44px] px-3.5 craft-button-outline bg-card"
                  >
                    <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteTarget(career)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[580px] max-h-[90vh] overflow-y-auto bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {editingCareer ? "Edit Opportunity" : "Add Opportunity"}
            </DialogTitle>
            <DialogDescription>
              Enter role metadata, summary, and line-separated responsibilities and requirements.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="career-title">Role Title</Label>
                <Input
                  id="career-title"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Legal Associate"
                  className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="career-type">Role Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value) => setForm((prev) => ({ ...prev, type: value as "job" | "volunteer" }))}
                >
                  <SelectTrigger id="career-type" className="min-h-[44px] bg-background border-border-strong rounded-organic-sm">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="job">Job</SelectItem>
                    <SelectItem value="volunteer">Volunteer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="career-department">Department</Label>
                <Input
                  id="career-department"
                  value={form.department}
                  onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
                  placeholder="Legal"
                  className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="career-location">Location</Label>
                <Input
                  id="career-location"
                  value={form.location}
                  onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Tirupati, Andhra Pradesh"
                  className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="career-description">Description</Label>
              <Textarea
                id="career-description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                className="bg-background border-border-strong rounded-organic-sm"
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="career-responsibilities">Responsibilities (one per line)</Label>
              <Textarea
                id="career-responsibilities"
                value={form.responsibilitiesText}
                onChange={(e) => setForm((prev) => ({ ...prev, responsibilitiesText: e.target.value }))}
                placeholder="Provide legal guidance to residents&#10;Coordinate awareness workshops"
                className="bg-background border-border-strong rounded-organic-sm"
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="career-requirements">Requirements (one per line)</Label>
              <Textarea
                id="career-requirements"
                value={form.requirementsText}
                onChange={(e) => setForm((prev) => ({ ...prev, requirementsText: e.target.value }))}
                placeholder="Strong communication skills&#10;Commitment to social justice"
                className="bg-background border-border-strong rounded-organic-sm"
                rows={4}
                required
              />
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} className="min-h-[44px] craft-button-outline bg-background">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="min-h-[44px] craft-button bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {isSaving ? "Saving..." : editingCareer ? "Save Changes" : "Publish Opportunity"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-2 border-border-strong rounded-organic-lg shadow-elevated">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Opportunity?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove &ldquo;{deleteTarget?.title}&rdquo; from Careers.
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
