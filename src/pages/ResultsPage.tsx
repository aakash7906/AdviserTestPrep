import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, ArrowRight } from 'lucide-react'
import { TESTIMONIALS } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TestimonialCard } from '@/components/shared/TestimonialCard'

const FILTERS = ['All', 'On-Site Training', 'Live Class', 'Online & Coaching'] as const
type FilterType = (typeof FILTERS)[number]

export function ResultsPage() {
  const [filter, setFilter] = useState<FilterType>('All')

  const filtered = TESTIMONIALS.filter((t) => {
    if (filter === 'All') return true
    if (filter === 'On-Site Training') return t.roleOrExam.includes('On-Site')
    if (filter === 'Live Class') return t.roleOrExam.includes('Live Class')
    return (
      !t.roleOrExam.includes('On-Site') && !t.roleOrExam.includes('Live Class')
    )
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Badge variant="success">
            <Award className="h-3.5 w-3.5" />
            Candidate Results
          </Badge>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            First-Time Pass Stories
          </h1>
        </div>
        <Link to="/courses">
          <Button size="sm">
            Choose Exam
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </section>

      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              filter === f
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
