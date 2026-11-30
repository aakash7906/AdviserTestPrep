import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, PlayCircle, Sparkles } from 'lucide-react'
import { EXAM_COURSES, EXAM_UPDATES } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { VideoModal } from '@/components/shared/VideoModal'

export function ResourcesPage() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [selectedExamSlug, setSelectedExamSlug] = useState(EXAM_COURSES[0].slug)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [whitepaperOpen, setWhitepaperOpen] = useState(false)

  const activeCourse =
    EXAM_COURSES.find((c) => c.slug === selectedExamSlug) ?? EXAM_COURSES[0]
  const sample = activeCourse.xraySample

  const handleSelectExam = (slug: string) => {
    setSelectedExamSlug(slug)
    setSelectedAnswer(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      <section className="space-y-4 max-w-2xl">
        <Badge variant="accent">Resources & Updates</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Free Test Secrets & X-Ray Practice
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Watch the free video before you study, then test your skills below.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Button onClick={() => setVideoOpen(true)}>
            <PlayCircle className="h-4 w-4" />
            Watch Free Test Secrets
          </Button>
          <Button
            variant="outline"
            onClick={() => setWhitepaperOpen((v) => !v)}
          >
            <FileText className="h-4 w-4 text-primary" />
            FINRA Fail-Prevention Whitepaper
          </Button>
        </div>
        {whitepaperOpen && (
          <div className="rounded-xl border border-success/30 bg-success-soft p-3.5 text-xs sm:text-sm text-success-foreground">
            <strong>Key Takeaway:</strong> Stop passive reading. Watch Test Secrets
            first and drill X-Rayed questions until you consistently score 80%+.
          </div>
        )}
      </section>

      {/* Interactive X-Ray Lab */}
      <section className="space-y-3">
        <h2 className="font-heading text-lg font-bold text-foreground sm:text-xl">
          Interactive X-Ray Question Lab
        </h2>

        <div className="flex flex-wrap gap-1.5">
          {EXAM_COURSES.map((course) => (
            <button
              key={course.slug}
              type="button"
              onClick={() => handleSelectExam(course.slug)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                course.slug === activeCourse.slug
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-secondary'
              }`}
            >
              {course.code}
            </button>
          ))}
        </div>

        <Card className="border-primary/20">
          <CardHeader className="p-4 pb-2 sm:p-5 sm:pb-3">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="accent">{activeCourse.code}</Badge>
              <Link
                to={`/courses/${activeCourse.slug}`}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Open Course →
              </Link>
            </div>
            <CardTitle className="text-sm sm:text-base pt-1">
              {sample.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2 sm:p-5 sm:pt-2 space-y-3">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {sample.options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx
                const isCorrect = idx === sample.correctIndex
                const showResult = selectedAnswer !== null

                let style =
                  'border-border bg-background text-foreground hover:border-primary/50 hover:bg-secondary'
                if (showResult) {
                  if (isCorrect) {
                    style =
                      'border-success bg-success-soft text-success-foreground font-semibold'
                  } else if (isSelected) {
                    style =
                      'border-destructive bg-destructive/10 text-destructive font-semibold'
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedAnswer(idx)}
                    className={`rounded-lg border p-3 text-left text-xs sm:text-sm transition-all cursor-pointer ${style}`}
                  >
                    <strong className="mr-1.5">
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {opt}
                  </button>
                )
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="rounded-lg bg-accent/70 p-3 text-xs sm:text-sm text-foreground flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{sample.xrayInsight}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Exam Updates */}
      <section className="space-y-3">
        <h2 className="font-heading text-lg font-bold text-foreground sm:text-xl">
          Exam Content Updates
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {EXAM_UPDATES.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{item.examCode}</Badge>
                  <span className="text-[11px] text-muted-foreground">
                    {item.dateLabel}
                  </span>
                </div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground">{item.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <VideoModal open={videoOpen} onOpenChange={setVideoOpen} />
    </div>
  )
}
