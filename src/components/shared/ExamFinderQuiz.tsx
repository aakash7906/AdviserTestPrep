import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, ArrowRight, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type GoalOption = 'starter' | 'mutual-funds' | 'all-securities' | 'adviser' | 'principal'

const RECOMMENDATIONS: Record<
  GoalOption,
  { label: string; exams: { code: string; slug: string }[]; note: string }
> = {
  starter: {
    label: 'No sponsor yet',
    exams: [{ code: 'SIE', slug: 'sie' }],
    note: 'Start with SIE — no firm sponsorship required.',
  },
  'mutual-funds': {
    label: 'Mutual funds & annuities',
    exams: [
      { code: 'SIE', slug: 'sie' },
      { code: 'Series 6', slug: 'series-6' },
      { code: 'Series 63', slug: 'series-63' },
    ],
    note: 'Typical path: SIE + Series 6 + Series 63.',
  },
  'all-securities': {
    label: 'Stocks, options & bonds',
    exams: [
      { code: 'SIE', slug: 'sie' },
      { code: 'Series 7', slug: 'series-7' },
      { code: 'Series 66', slug: 'series-66' },
    ],
    note: 'Full licensing: SIE + Series 7 (+ Series 66 for IAR).',
  },
  adviser: {
    label: 'Investment Adviser (IAR)',
    exams: [
      { code: 'Series 65', slug: 'series-65' },
      { code: 'Series 66', slug: 'series-66' },
    ],
    note: 'Series 6 → take 65. Series 7 → take 66.',
  },
  principal: {
    label: 'Branch Principal',
    exams: [{ code: 'Series 26', slug: 'series-26' }],
    note: 'Supervisory license for mutual fund & annuity teams.',
  },
}

export function ExamFinderQuiz() {
  const [selected, setSelected] = useState<GoalOption | null>(null)

  return (
    <Card className="border-primary/20 bg-secondary/50">
      <CardHeader className="p-4 pb-2.5 sm:p-5 sm:pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm sm:text-base">
              Quick Exam Finder
            </CardTitle>
          </div>
          {selected && (
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 sm:p-5 sm:pt-0">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(RECOMMENDATIONS) as GoalOption[]).map((key) => {
            const active = selected === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary/40'
                }`}
              >
                {RECOMMENDATIONS[key].label}
              </button>
            )
          })}
        </div>

        {selected && (
          <div className="mt-3 rounded-xl border border-primary/25 bg-card p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {RECOMMENDATIONS[selected].exams.map((ex) => (
                  <Link key={ex.slug} to={`/courses/${ex.slug}`}>
                    <Badge variant="accent">{ex.code} →</Badge>
                  </Link>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {RECOMMENDATIONS[selected].note}
              </p>
            </div>
            <Link to={`/courses/${RECOMMENDATIONS[selected].exams[0].slug}`}>
              <Button size="sm" className="w-full sm:w-auto">
                Start {RECOMMENDATIONS[selected].exams[0].code}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
