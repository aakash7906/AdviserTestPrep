import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Menu,
  X,
  Phone,
  PlayCircle,
  BookOpen,
  Calendar,
  Home,
  Users,
  MessageSquare,
} from 'lucide-react'
import { BRAND } from '@/data/adviserData'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Live Classes', to: '/live-classes' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'Results', to: '/results' },
  { label: 'Resources', to: '/resources' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const BOTTOM_NAV_PATHS = new Set(['/', '/courses', '/coaching', '/live-classes'])
const DRAWER_ITEMS = NAV_ITEMS.filter((item) => !BOTTOM_NAV_PATHS.has(item.to))

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
        {/* Top utility bar on tablet/desktop */}
        <div className="hidden sm:block bg-secondary border-b border-border/70">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-muted-foreground sm:px-6">
            <span>{BRAND.badge} • FINRA & NASAA Exam Prep</span>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${BRAND.phonePrimary}`}
                className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                {BRAND.phonePrimary}
              </a>
              <Link
                to="/resources"
                className="font-semibold text-primary hover:underline"
              >
                Watch Free Test Secrets →
              </Link>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={BRAND.squareLogoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-lg object-cover border border-border"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                Adviser Test Prep
              </span>
              <span className="text-[11px] font-medium text-muted-foreground hidden xs:block">
                Securities License Training
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-accent text-accent-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link to="/courses" className="hidden sm:inline-flex">
              <Button size="sm">Choose Exam</Button>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-secondary lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
              {DRAWER_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border-primary/30 bg-accent text-accent-foreground font-semibold'
                        : 'border-border bg-card text-foreground hover:bg-secondary',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link to="/resources" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full" size="sm">
                  <PlayCircle className="h-4 w-4 text-primary" />
                  Free Test Secrets
                </Button>
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                <Button className="w-full" size="sm">
                  <MessageSquare className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Quick-Action Bar */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-4 h-15">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground',
              )
            }
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground',
              )
            }
          >
            <BookOpen className="h-4 w-4" />
            <span>Courses</span>
          </NavLink>
          <NavLink
            to="/coaching"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground',
              )
            }
          >
            <Users className="h-4 w-4" />
            <span>Coaching</span>
          </NavLink>
          <NavLink
            to="/live-classes"
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium',
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground',
              )
            }
          >
            <Calendar className="h-4 w-4" />
            <span>Live Class</span>
          </NavLink>
        </div>
      </nav>
    </>
  )
}
