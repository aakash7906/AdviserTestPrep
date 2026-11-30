import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Play,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  BRAND,
  DIFFERENTIATORS,
  EXAM_COURSES,
  STUDY_ROADMAP,
  TESTIMONIALS,
} from '@/data/adviserData'
import { Card, CardContent } from '@/components/ui/card'
import { CourseCard } from '@/components/shared/CourseCard'
import { TestimonialCard } from '@/components/shared/TestimonialCard'
import { VideoModal } from '@/components/shared/VideoModal'
import { ExamFinderQuiz } from '@/components/shared/ExamFinderQuiz'

const FILTER_CHIPS = [
  { label: 'All Exams', count: 7, bg: 'bg-mint-soft', to: '/courses' },
  { label: 'FINRA', count: 4, bg: 'bg-blush-soft', to: '/courses' },
  { label: 'NASAA', count: 3, bg: 'bg-sky-soft', to: '/courses' },
  { label: 'No Sponsor', count: 4, bg: 'bg-lavender-soft', to: '/courses' },
]

const TONES = ['butter', 'lavender', 'sky'] as const

export function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/courses')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 space-y-6">
      {/* 1. App Greeting & Search Header (Inspired by Screen 1) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-muted-foreground">
            {BRAND.badge} • FINRA & NASAA
          </p>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Let’s Pass First Time!
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
            Illustrated, story-based securities exam courses & 1-on-1 coaching. No
            boring talking heads.
          </p>
        </div>

        {/* Rounded Pill Search */}
        <form onSubmit={handleSearch} className="relative max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SIE, Series 6, 7, 63, 65..."
            className="h-11 w-full rounded-full border border-border bg-muted/70 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </form>

        {/* Pastel Category Pills with Counts */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTER_CHIPS.map((chip) => (
            <Link
              key={chip.label}
              to={chip.to}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-foreground ${chip.bg} hover:opacity-90 transition-opacity`}
            >
              <span>{chip.label}</span>
              <span className="rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-bold">
                {chip.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Featured Pastel Cards: What We Do & Free Test Secrets */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Butter Yellow Featured Card */}
        <div className="rounded-3xl bg-butter p-5 flex flex-col justify-between gap-4 shadow-2xs">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-background/80 px-3 py-0.5 text-[11px] font-bold text-foreground">
              7 Licensing Exams
            </span>
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground">
              Securities Exam Prep
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80">
              24/7 illustrated video lessons + free 1-hr custom coaching included.
            </p>
          </div>
          <Link
            to="/courses"
            className="flex items-center justify-between rounded-full bg-background px-4 py-2.5 text-xs font-bold text-foreground shadow-2xs hover:shadow-sm transition-all"
          >
            <span>Explore All Courses</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Play className="h-3 w-3 fill-current ml-0.5" />
            </span>
          </Link>
        </div>

        {/* Lavender Featured Card: Free Test Secrets */}
        <div className="rounded-3xl bg-lavender p-5 flex flex-col justify-between gap-4 shadow-2xs">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-background/80 px-3 py-0.5 text-[11px] font-bold text-foreground">
              Watch Before You Study
            </span>
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground">
              Free Test Secrets
            </h2>
            <p className="text-xs sm:text-sm text-foreground/80">
              See how national exam writers build traps — so you spot them fast.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-background px-4 py-2.5 text-xs font-bold text-foreground shadow-2xs hover:shadow-sm transition-all cursor-pointer"
          >
            <span>Watch Free Video</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <PlayCircle className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* 3. How It Helps You (Clean Module Rows like Screen 2) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-extrabold text-foreground">
            How It Helps You Pass
          </h2>
          <Link
            to="/about"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            Learn more
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {STUDY_ROADMAP.map((item, idx) => {
            const bgClasses = [
              'bg-mint-soft',
              'bg-lavender-soft',
              'bg-butter',
              'bg-sky-soft',
            ]
            return (
              <div
                key={item.step}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-extrabold text-foreground ${bgClasses[idx % bgClasses.length]}`}
                  >
                    0{item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-sm font-bold text-foreground truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-bold text-success">
                  Step {item.step}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. What We Do & Benefits */}
      <section className="space-y-3">
        <h2 className="font-heading text-lg font-extrabold text-foreground">
          Why Adviser Test Prep
        </h2>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item) => (
            <Card key={item.id} className="rounded-2xl border-border/80">
              <CardContent className="p-3.5 space-y-1.5">
                <Sparkles className="h-4 w-4 text-foreground" />
                <h3 className="font-heading text-xs sm:text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Quick Exam Finder + Popular Courses */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-extrabold text-foreground">
            Popular Courses
          </h2>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:underline"
          >
            See all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ExamFinderQuiz />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {EXAM_COURSES.slice(0, 3).map((course, idx) => (
            <CourseCard
              key={course.slug}
              course={course}
              tone={TONES[idx % TONES.length]}
            />
          ))}
        </div>
      </section>

      {/* 6. Coaching & Live Class Quick Links */}
      <section className="grid grid-cols-2 gap-3">
        <Link
          to="/coaching"
          className="rounded-2xl border border-border bg-lavender-soft/60 p-4 space-y-1.5 hover:bg-lavender-soft transition-colors"
        >
          <Users className="h-5 w-5 text-foreground" />
          <div className="font-heading text-sm font-bold text-foreground">
            1-on-1 Coaching
          </div>
          <p className="text-[11px] text-muted-foreground">
            1-hr free with every course
          </p>
        </Link>
        <Link
          to="/live-classes"
          className="rounded-2xl border border-border bg-sky-soft/70 p-4 space-y-1.5 hover:bg-sky-soft transition-colors"
        >
          <Calendar className="h-5 w-5 text-foreground" />
          <div className="font-heading text-sm font-bold text-foreground">
            Live Classes
          </div>
          <p className="text-[11px] text-muted-foreground">
            On-site & city training
          </p>
        </Link>
      </section>

      {/* 7. Guarantee & Student Results */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-mint-soft p-3.5 text-xs text-foreground">
          <ShieldCheck className="h-4 w-4 text-success shrink-0" />
          <span>{BRAND.guaranteeSummary}</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <h2 className="font-heading text-lg font-extrabold text-foreground">
            Candidate Results
          </h2>
          <Link
            to="/results"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            See all
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <VideoModal open={videoOpen} onOpenChange={setVideoOpen} />
    </div>
  )
}
