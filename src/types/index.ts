export type ExamCategory = 'FINRA' | 'NASAA'

export interface CoursePackageOption {
  id: string
  name: string
  subtitle: string
  price: number
  popular?: boolean
  features: string[]
}

export interface XRaySampleQuestion {
  question: string
  options: string[]
  correctIndex: number
  xrayInsight: string
}

export interface ExamCourse {
  slug: string
  code: string
  title: string
  shortTitle: string
  category: ExamCategory
  tagline: string
  description: string
  sponsorRequired: boolean
  prerequisiteNote: string
  questionCount: number
  pretestCount: number
  passingScorePercent: number
  passingCorrectCount: number
  durationMinutes?: number
  videoSessions?: number
  liveClassDays: string
  recommendedStudyHours: string
  includedFeatures: string[]
  packages: CoursePackageOption[]
  xraySample: XRaySampleQuestion
}

export interface Testimonial {
  id: string
  name: string
  location: string
  roleOrExam: string
  quote: string
  rating: number
  photoUrl?: string
}

export interface ExamUpdateItem {
  id: string
  examCode: string
  title: string
  dateLabel: string
  summary: string
  tag: 'Exam Emphasis' | 'Study Strategy' | 'Whitepaper'
}

export interface StudyRoadmapStep {
  step: number
  title: string
  detail: string
}
