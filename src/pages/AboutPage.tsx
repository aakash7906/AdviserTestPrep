import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Eye, ShieldCheck, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BRAND } from '@/data/adviserData'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      <section className="max-w-2xl space-y-3">
        <Badge variant="accent">About Us</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Built by Practitioners. No Talking Heads.
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          We replaced boring narrated outlines with illustrated, story-based lessons
          built directly from FINRA and NASAA exam guides.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-base font-bold text-foreground">
              Industry Pros
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Instructors with decades of field experience who simplify complex rules.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-base font-bold text-foreground">
              24/7 Visual Learning
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Colorful charts, stories, and mobile access on any device.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-base font-bold text-foreground">
              Test-Writer Secrets
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Written by former national exam writers so you can spot question traps.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-2xl border border-primary/25 bg-secondary/60 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-success">
            <ShieldCheck className="h-4 w-4" />
            <span>The Adviser Test Prep Guarantee</span>
          </div>
          <p className="text-sm font-medium text-foreground">
            {BRAND.guaranteeSummary}
          </p>
        </div>
        <div className="flex gap-2.5 shrink-0">
          <Link to="/courses">
            <Button size="sm">
              Courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
          <Link to="/coaching">
            <Button variant="outline" size="sm">
              Coaching
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
