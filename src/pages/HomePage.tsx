import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Eye,
  Palette,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Users,
  Video,
} from 'lucide-react'
import {
  BRAND,
  DIFFERENTIATORS,
  EXAM_COURSES,
  KEY_METRICS,
  STUDY_ROADMAP,
  TESTIMONIALS,
} from '@/data/adviserData'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CourseCard } from '@/components/shared/CourseCard'
import { TestimonialCard } from '@/components/shared/TestimonialCard'
import { VideoModal } from '@/components/shared/VideoModal'
import { ExamFinderQuiz } from '@/components/shared/ExamFinderQuiz'

const DIFF_ICONS = [Palette, Eye, Briefcase, Smartphone]

const CORE_SERVICES = [
  {
    title: 'Illustrated Video Courses',
    desc: 'Story-based 24/7 lessons for SIE & Series 6, 7, 26, 63, 65, 66.',
    to: '/courses',
    icon: Video,
  },
  {
    title: '1-on-1 & Team Coaching',
    desc: 'Free 1-hour custom coaching included with every course.',
    to: '/coaching',
    icon: Users,
  },
  {
    title: 'Live On-Site Classes',
    desc: 'Instructor-led classroom prep for agencies and firms.',
    to: '/live-classes',
    icon: Calendar,
  },
]

export function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <div>
      {/* 1. Hero: What This Platform Is */}
      <section className="border-b border-border bg-gradient-to-b from-secondary/70 via-background to-background">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-12 space-y-5">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-7">
              <Badge variant="accent">
                <Award className="h-3.5 w-3.5" />
                {BRAND.badge}
              </Badge>

              <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                Pass Your FINRA & NASAA Exam{' '}
                <span className="text-primary">First Time</span>
              </h1>

              <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                We turn dry securities manuals into illustrated, story-based video
                courses and 1-on-1 coaching so concepts stick on exam day.
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center pt-1">
                <Link to="/courses" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Explore 7 Exams
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setVideoOpen(true)}
                  className="w-full sm:w-auto"
                >
                  <PlayCircle className="h-4 w-4 text-primary" />
                  Watch Free Test Secrets
                </Button>
              </div>
            </div>

            {/* Free Test Secrets Preview Card */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-primary/20 shadow-sm">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="w-full bg-inverted p-4 text-left text-inverted-foreground flex items-center gap-3.5 hover:bg-inverted/95 transition-colors cursor-pointer"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <PlayCircle className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      Start Here • Free Video
                    </span>
                    <div className="font-heading text-sm sm:text-base font-bold">
                      How Exam Writers Build Traps
                    </div>
                  </div>
                </button>
                <CardContent className="p-3.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-success shrink-0" />
                  <span>{BRAND.guaranteeSummary}</span>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-card p-3 text-center"
              >
                <div className="font-heading text-xl font-extrabold text-primary">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-foreground">
                  {metric.label}
                </div>
                <div className="text-[11px] text-muted-foreground">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. What We Do */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
        <div className="space-y-1">
          <Badge variant="secondary">What We Do</Badge>
          <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
            Complete Securities Licensing Prep
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CORE_SERVICES.map((svc) => {
            const Icon = svc.icon
            return (
              <Link key={svc.title} to={svc.to} className="group">
                <Card className="h-full transition-colors group-hover:border-primary/40">
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {svc.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 3. How It Helps You (4-Step Path) */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
          <div className="space-y-1">
            <Badge variant="accent">How It Helps You</Badge>
            <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
              Your 4-Step Path to Passing
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDY_ROADMAP.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading text-xs font-bold">
                  {item.step}
                </span>
                <div className="space-y-0.5">
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why It's Beneficial */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
        <div className="space-y-1">
          <Badge variant="secondary">Why It’s Beneficial</Badge>
          <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
            Built for Retention, Not Memorization
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFF_ICONS[idx]
            return (
              <Card key={item.id}>
                <CardContent className="p-3.5 sm:p-4 space-y-2">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* 5. Find Your Exam & Courses */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
              Popular Courses
            </h2>
            <Link to="/courses">
              <Button variant="ghost" size="sm">
                All 7 Exams
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <ExamFinderQuiz />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXAM_COURSES.slice(0, 3).map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Candidate Results */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
            Candidate Results
          </h2>
          <Link to="/results">
            <Button variant="ghost" size="sm">
              More Stories
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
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
