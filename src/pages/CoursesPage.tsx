import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, PhoneCall, Mail } from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CourseCard } from '@/components/shared/CourseCard'
import { ExamFinderQuiz } from '@/components/shared/ExamFinderQuiz'

const CATEGORY_FILTERS = ['All', 'FINRA', 'NASAA', 'No Sponsor'] as const
type CategoryFilter = (typeof CATEGORY_FILTERS)[number]

export function CoursesPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All')

  const filtered = useMemo(() => {
    return EXAM_COURSES.filter((c) => {
      const matchesCat =
        category === 'All'
          ? true
          : category === 'No Sponsor'
            ? !c.sponsorRequired
            : c.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, category])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
      <section className="space-y-2">
        <Badge variant="accent">7 Licensing Exams</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Choose Your Exam
        </h1>
        <p className="text-sm text-muted-foreground">
          24/7 mobile video courses + free 1-hour Custom Coaching included.
        </p>
      </section>

      <ExamFinderQuiz />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SIE, 6, 7, 63, 65..."
              className="pl-9"
              aria-label="Search exam courses"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-border bg-secondary/40 p-8 text-center space-y-2">
            <p className="font-heading text-base font-bold text-foreground">
              No matching exam
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
            >
              Reset
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl border border-border bg-secondary/50 p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-sm sm:text-base font-bold text-foreground">
            Need a Broker-Dealer or Agency referral?
          </h2>
          <p className="text-xs text-muted-foreground">
            We can connect you with a firm in your area.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <a href={`tel:${BRAND.phonePrimary}`}>
            <Button variant="outline" size="sm">
              <PhoneCall className="h-3.5 w-3.5 text-primary" />
              {BRAND.phonePrimary}
            </Button>
          </a>
          <Link to="/contact">
            <Button size="sm">
              <Mail className="h-3.5 w-3.5" />
              Ask Coach
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
