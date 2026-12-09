export interface SiteEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  image: string
  description: string
  details: string
}

export interface SiteGalleryItem {
  id: string
  title: string
  date: string
  location: string
  image: string
  description: string
}

export interface SiteCareer {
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

export interface SiteStatistic {
  id: string
  value: number
  label: string
  suffix: string
}

export interface SiteMessage {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  createdAt: string
  read: boolean
}
