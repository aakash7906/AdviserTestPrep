import { Star } from 'lucide-react'
import type { Testimonial } from '@/types'
import { Card, CardContent } from '@/components/ui/card'

interface TestimonialCardProps {
  item: Testimonial
}

export function TestimonialCard({ item }: TestimonialCardProps) {
  const initials = item.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <Card className="flex flex-col justify-between h-full">
      <CardContent className="p-5 sm:p-6 flex flex-col justify-between h-full gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-1 text-warning" aria-label={`${item.rating} out of 5 stars`}>
            {Array.from({ length: item.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="text-sm sm:text-base text-foreground leading-relaxed">
            “{item.quote}”
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-border/60">
          {item.photoUrl ? (
            <img
              src={item.photoUrl}
              alt={item.name}
              className="h-11 w-11 rounded-full object-cover border border-border shrink-0"
              loading="lazy"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground font-heading text-sm font-bold shrink-0">
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-heading text-sm font-bold text-foreground truncate">
              {item.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {item.roleOrExam} • {item.location}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
