import { Link } from 'react-router-dom'
import { Play, Clock, FileCheck2 } from 'lucide-react'
import type { ExamCourse } from '@/types'
import { cn } from '@/lib/utils'

interface CourseCardProps {
  course: ExamCourse
  tone?: 'butter' | 'lavender' | 'lavender-soft' | 'sky'
}

const TONE_CLASSES: Record<NonNullable<CourseCardProps['tone']>, string> = {
  butter: 'bg-butter text-butter-foreground',
  lavender: 'bg-lavender text-lavender-foreground',
  'lavender-soft': 'bg-lavender-soft text-lavender-foreground',
  sky: 'bg-sky-soft text-foreground',
}

export function CourseCard({ course, tone = 'butter' }: CourseCardProps) {
  const startingPrice = Math.min(...course.packages.map((p) => p.price))

  return (
    <div
      className={cn(
        'group rounded-3xl p-5 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 shadow-2xs',
        TONE_CLASSES[tone],
      )}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-background/80 px-2.5 py-0.5 text-[11px] font-bold text-foreground">
            {course.category}
          </span>
          <span className="rounded-full bg-background/80 px-2.5 py-0.5 text-[11px] font-semibold text-foreground">
            ${startingPrice}
          </span>
        </div>

        <h3 className="font-heading text-xl font-extrabold leading-tight text-foreground">
          {course.code}
          <span className="block text-sm font-semibold opacity-80 mt-0.5">
            {course.shortTitle.replace(`${course.code} `, '')}
          </span>
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-foreground/80">
          <span className="inline-flex items-center gap-1 rounded-full bg-background/60 px-2.5 py-1">
            <FileCheck2 className="h-3.5 w-3.5" />
            {course.questionCount} Qs • {course.passingScorePercent}%
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-background/60 px-2.5 py-1">
            <Clock className="h-3.5 w-3.5" />
            Live: {course.liveClassDays}
          </span>
        </div>
      </div>

      {/* Signature White Pill CTA with Black Circle Play Button */}
      <Link
        to={`/courses/${course.slug}`}
        className="flex items-center justify-between rounded-full bg-background px-4 py-2 text-xs font-bold text-foreground shadow-2xs transition-all group-hover:shadow-sm"
      >
        <span>Start Learning</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Play className="h-3 w-3 fill-current ml-0.5" />
        </span>
      </Link>
    </div>
  )
}
