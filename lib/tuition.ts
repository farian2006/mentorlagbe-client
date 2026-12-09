export type TuitionMode = "online" | "offline"

export const CLASS_LEVELS = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "O-Level",
  "A-Level",
  "Undergraduate",
  "Postgraduate",
  "Other",
] as const

export type ClassLevel = (typeof CLASS_LEVELS)[number]

export const MODES: ReadonlyArray<{ value: TuitionMode; label: string }> = [
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
] as const

export interface TuitionFormData {
  title: string
  subject: string
  classLevel: ClassLevel
  mode: TuitionMode
  location: string
  monthlyFee: string
  daysPerWeek: string
  tutorName: string
  tutorEmail: string
  description: string
  banner: File | null
}

export interface TuitionPost {
  _id?:string
  title: string
  subject: string
  classLevel: ClassLevel
  mode: TuitionMode
  location: string
  monthlyFee: string
  daysPerWeek: string
  tutorName: string
  tutorEmail: string
  description: string
  banner?: string
  approvalStatus: "pending"
  postId: string
  isActive: boolean
}

export const initialTuitionFormData: TuitionFormData = {
  title: "",
  subject: "",
  classLevel: CLASS_LEVELS[0],
  mode: "online",
  location: "",
  monthlyFee: "",
  daysPerWeek: "",
  tutorName: "",
  tutorEmail: "",
  description: "",
  banner: null,
}

export type MyApplication = {
  _id: string
  userId: string
  tutionId: string
  tutionTitle: string
  subject?: string
  monthlyFee?: string | number
  tutorEmail?: string
  preferredSchedule: string
  studentNote?: string
  status?: "pending" | "approved" | "rejected"
}