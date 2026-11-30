import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND.squareLogoUrl}
              alt={BRAND.name}
              className="h-8 w-8 rounded-lg object-cover border border-border"
            />
            <div>
              <span className="font-heading text-sm font-extrabold text-foreground block">
                {BRAND.name}
              </span>
              <span className="text-xs text-muted-foreground">
                FINRA & NASAA Exam Prep
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground">
            {EXAM_COURSES.map((c) => (
              <Link
                key={c.slug}
                to={`/courses/${c.slug}`}
                className="hover:text-primary transition-colors"
              >
                {c.code}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={`tel:${BRAND.phonePrimary}`}
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              {BRAND.phonePrimary}
            </a>
            <a
              href={`mailto:${BRAND.emailCoach}`}
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 text-primary" />
              {BRAND.emailCoach}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
