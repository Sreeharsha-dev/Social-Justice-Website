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

      if (editingCareer) {
        onChange((prev) =>
          prev.map((c) => (c.id === editingCareer.id ? { ...editingCareer, ...payloadBody } : c)),
        )
        toast({
          title: "Opportunity Updated",
          description: `"${payloadBody.title}" has been updated.`,
        })
      } else {
        const response = await fetch("/api/admin/careers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payloadBody),
        })

        const payload = await response.json()
        if (!response.ok) {
          throw new Error(payload.error || "Failed to create opportunity")
        }

        const created: AdminCareerItem = {
          id: String(payload.data?.id ?? Date.now()),
          ...payloadBody,
        }
        onChange((prev) => [created, ...prev])
        toast({
          title: "Opportunity Published",
          description: `"${created.title}" has been added to Careers.`,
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

  const confirmDelete = () => {
    if (!deleteTarget) return
    onChange((prev) => prev.filter((c) => c.id !== deleteTarget.id))
    toast({
      title: "Opportunity Removed",
      description: `"${deleteTarget.title}" was deleted.`,
    })
    setDeleteTarget(null)
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-card">
      <div className="p-5 sm:p-6 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            Careers Management
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage open employment postings and volunteer roles.
          </p>
        </div>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:flex lg:items-center gap-2 w-full lg:w-auto">
          <Button
            type="button"
            variant="outline"
            onClick={() => openCreateDialog("volunteer")}
            className="min-h-[42px] border-border-strong whitespace-nowrap"
          >
            <Users className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
            Add Volunteer Role
          </Button>
          <Button
            type="button"
            onClick={() => openCreateDialog("job")}
            className="min-h-[42px] bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap"
          >
            <Plus className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
            Add Job Posting
          </Button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {careers.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-lg font-medium text-foreground mb-1">No career listings yet</p>
            <p className="text-sm text-muted-foreground mb-5">
              Post an employment or volunteer opportunity to begin receiving applications.
            </p>
            <Button type="button" variant="outline" onClick={() => openCreateDialog("job")} className="min-h-[42px]">
              Add First Opportunity
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {careers.map((career) => (
              <article
                key={career.id}
                className="rounded-lg border border-border bg-background p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className={`px-2 py-0.5 rounded-sm font-semibold ${
                        career.type === "job"
                          ? "bg-highlight text-highlight-foreground"
                          : "bg-surface-subtle text-primary border border-border"
                      }`}
                    >
                      {career.type === "job" ? "Employment" : "Volunteer"}
                    </span>
                    <span>{career.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>Posted {career.postedDate}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{career.title}</h3>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{career.location}</span>
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{career.description}</p>
                </div>

                <div className="grid grid-cols-2 md:flex md:items-center gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-border">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEditDialog(career)}
                    className="h-9 px-3.5"
                  >
                    <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteTarget(career)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[580px] rounded-lg max-h-[90vh] overflow-y-auto bg-card border-border">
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
                  className="min-h-[42px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="career-type">Role Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value) => setForm((prev) => ({ ...prev, type: value as "job" | "volunteer" }))}
                >
                  <SelectTrigger id="career-type" className="min-h-[42px]">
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
                  className="min-h-[42px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="career-location">Location</Label>
                <Input
                  id="career-location"
                  value={form.location}
                  onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Tirupati, Andhra Pradesh"
                  className="min-h-[42px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="career-description">Description</Label>
              <Textarea
                id="career-description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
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
                rows={4}
                required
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
                {isSaving ? "Saving..." : editingCareer ? "Save Changes" : "Publish Opportunity"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="w-[calc(100vw-2rem)] rounded-lg bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif">Delete Opportunity?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove &ldquo;{deleteTarget?.title}&rdquo; from Careers.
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
