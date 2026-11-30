import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, PhoneCall, Mail } from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CourseCard } from '@/components/shared/CourseCard'
import { ExamFinderQuiz } from '@/components/shared/ExamFinderQuiz'

const CATEGORY_FILTERS = ['All', 'FINRA', 'NASAA', 'No Sponsor'] as const
type CategoryFilter = (typeof CATEGORY_FILTERS)[number]
const TONES = ['butter', 'lavender', 'sky', 'lavender-soft'] as const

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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 space-y-5">
      <section className="space-y-1.5">
        <span className="inline-block rounded-full bg-lavender-soft px-3 py-0.5 text-xs font-bold text-foreground">
          7 Licensing Exams
        </span>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Choose Your Exam
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          24/7 illustrated courses + free 1-hr coaching included.
        </p>
      </section>

      <ExamFinderQuiz />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SIE, 6, 7, 63, 65..."
              className="pl-10 rounded-full bg-muted/60"
              aria-label="Search exam courses"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-lavender-soft'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-muted/50 p-8 text-center space-y-2">
            <p className="font-heading text-base font-bold text-foreground">
              No matching exam
            </p>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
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
            {filtered.map((course, idx) => (
              <CourseCard
                key={course.slug}
                course={course}
                tone={TONES[idx % TONES.length]}
              />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-lavender-soft/70 p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-sm sm:text-base font-bold text-foreground">
            Need a Broker-Dealer referral?
          </h2>
          <p className="text-xs text-foreground/75">
            We can connect you with a firm in your area.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <a href={`tel:${BRAND.phonePrimary}`}>
            <Button variant="outline" size="sm" className="rounded-full bg-background">
              <PhoneCall className="h-3.5 w-3.5" />
              {BRAND.phonePrimary}
            </Button>
          </a>
          <Link to="/contact">
            <Button size="sm" className="rounded-full">
              <Mail className="h-3.5 w-3.5" />
              Ask Coach
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
