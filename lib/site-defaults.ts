// Default content used to seed the persistent store and as the initial
// client-side fallback before live content is loaded.
import { eventsData } from "@/lib/events-data"
import { galleryData } from "@/lib/gallery-data"
import type { SiteCareer, SiteEvent, SiteGalleryItem, SiteStatistic } from "@/lib/site-types"

export const defaultEvents: SiteEvent[] = eventsData.map((event) => ({
  id: String(event.id),
  title: event.title,
  date: event.date,
  time: event.time,
  location: event.location,
  image: event.image.startsWith("/placeholder") ? "/images/gallery-1.jpg" : event.image,
  description: event.description,
  details: event.details,
}))

export const defaultGalleryItems: SiteGalleryItem[] = galleryData.map((item) => ({
  id: String(item.id),
  title: item.title,
  date: item.date,
  location: item.location,
  image: item.image.split("?")[0],
  description: item.description,
}))

export const defaultCareers: SiteCareer[] = [
  {
    id: "career-1",
    title: "Legal Associate",
    type: "job",
    location: "Tirupati, Andhra Pradesh, India",
    department: "Legal",
    postedDate: "May 15, 2025",
    description:
      "We are seeking a Legal Associate to join our team. The ideal candidate will have experience in civil rights law and a passion for social justice.",
    responsibilities: [
      "Provide legal assistance to clients",
      "Conduct legal research and analysis",
      "Draft legal documents and correspondence",
      "Represent clients in court proceedings",
      "Collaborate with other team members on cases",
    ],
    requirements: [
      "Law degree (LL.B. or J.D.)",
      "Active bar council enrollment",
      "1 to 3 years of experience in civil or consumer rights law",
      "Strong research and writing skills",
      "Commitment to social justice",
    ],
  },
  {
    id: "career-2",
    title: "Community Legal Clinic Volunteer",
    type: "volunteer",
    location: "Tirupati & Yerravari Palle, Andhra Pradesh",
    department: "Legal Aid & Outreach",
    postedDate: "May 20, 2025",
    description:
      "Support our community legal clinics and awareness drives by assisting with resident intake, documentation, and local workshop coordination.",
    responsibilities: [
      "Assist with resident intake during outreach camps",
      "Coordinate educational workshop materials and logistics",
      "Support students during academic kit distributions",
      "Maintain accurate attendance and feedback records",
    ],
    requirements: [
      "Passion for civic rights and community service",
      "Strong communication skills in Telugu or English",
      "Ability to maintain strict confidentiality",
      "Commitment of at least 4 hours per week",
    ],
  },
]

export const defaultStatistics: SiteStatistic[] = [
  { id: "stat-cases", value: 5000, label: "Cases Handled", suffix: "+" },
  { id: "stat-volunteers", value: 200, label: "Volunteers", suffix: "+" },
  { id: "stat-partners", value: 50, label: "Community Partners", suffix: "" },
  { id: "stat-years", value: 12, label: "Years of Service", suffix: "" },
]
