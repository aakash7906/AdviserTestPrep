import { Link } from 'react-router-dom'
import { ArrowRight, Clock, FileCheck2 } from 'lucide-react'
import type { ExamCourse } from '@/types'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface CourseCardProps {
  course: ExamCourse
}

export function CourseCard({ course }: CourseCardProps) {
  const startingPrice = Math.min(...course.packages.map((p) => p.price))

  return (
    <Card className="group flex flex-col justify-between transition-all duration-150 hover:border-primary/40 hover:shadow-md">
      <div>
        <CardHeader className="p-4 pb-2.5 sm:p-5 sm:pb-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <Badge variant={course.category === 'FINRA' ? 'accent' : 'secondary'}>
              {course.category}
            </Badge>
            <Badge variant={course.sponsorRequired ? 'outline' : 'success'}>
              {course.sponsorRequired ? 'Sponsor Req.' : 'No Sponsor'}
            </Badge>
          </div>
          <CardTitle className="text-base sm:text-lg group-hover:text-primary transition-colors">
            {course.code} — {course.shortTitle.replace(`${course.code} `, '')}
          </CardTitle>
          <p className="text-xs sm:text-sm text-muted-foreground pt-0.5 line-clamp-2">
            {course.tagline}
          </p>
        </CardHeader>

        <CardContent className="p-4 pt-0 pb-3 sm:p-5 sm:pt-0 sm:pb-4">
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-secondary/70 p-2.5 text-xs">
            <div className="flex items-center gap-1.5 text-foreground">
              <FileCheck2 className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                {course.questionCount} Qs • {course.passingScorePercent}%
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-foreground">
              <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>Live: {course.liveClassDays}</span>
            </div>
          </div>
        </CardContent>
      </div>

      <CardFooter className="flex items-center justify-between border-t border-border/60 p-4 pt-3 sm:px-5">
        <div className="flex items-baseline gap-1">
          <span className="text-xs text-muted-foreground">From</span>
          <span className="font-heading text-lg font-extrabold text-foreground">
            ${startingPrice}
          </span>
        </div>
        <Link to={`/courses/${course.slug}`}>
          <Button size="sm">
            Open
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
