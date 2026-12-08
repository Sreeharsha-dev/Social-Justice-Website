export const ADMIN_SESSION_KEY = "sjf_naresh_session"

export interface AdminSession {
  token: string
  user: {
    id: string
    email: string
    name: string
  }
}

export interface AdminGalleryItem {
  id: string
  title: string
  date: string
  location: string
  image: string
  description: string
}

export interface AdminEventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  image: string
  description: string
  details: string
}

export interface AdminCareerItem {
  id: string
  title: string
  type: "job" | "volunteer"
  location: string
  department: string
  postedDate: string
  description: string
  responsibilities: string[]
  requirements: string[]
}

export interface AdminStatisticItem {
  id: string
  value: number
  label: string
  suffix: string
}

export interface AdminMessageItem {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  createdAt: string
  read: boolean
}

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AdminSession
    if (!parsed?.token || !parsed?.user?.email) return null
    return parsed
  } catch {
    return null
  }
}

export function setAdminSession(session: AdminSession): void {
  if (typeof window === "undefined") return
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
}
