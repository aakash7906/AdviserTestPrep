import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Menu,
  X,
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

const BOTTOM_TABS = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Courses', to: '/courses', icon: BookOpen, end: false },
  { label: 'Coaching', to: '/coaching', icon: Users, end: false },
  { label: 'Live Class', to: '/live-classes', icon: Calendar, end: false },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-3 focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={BRAND.squareLogoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-full object-cover border border-border shadow-2xs"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-sm font-extrabold tracking-tight text-foreground sm:text-base">
                Adviser Test Prep
              </span>
              <span className="text-[11px] font-medium text-muted-foreground">
                FINRA & NASAA Prep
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
                    'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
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
              <Button size="sm" className="rounded-full">
                Choose Exam
              </Button>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted lg:hidden cursor-pointer transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer (only items NOT in bottom bar) */}
        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
              {DRAWER_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center rounded-2xl border px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border-primary bg-lavender-soft text-foreground font-semibold'
                        : 'border-border bg-card text-foreground hover:bg-muted',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link to="/resources" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full rounded-full" size="sm">
                  <PlayCircle className="h-4 w-4" />
                  Test Secrets
                </Button>
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-full" size="sm">
                  <MessageSquare className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Floating Pill Bottom Navigation (Inspired by Reference UI) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 lg:hidden"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-border/80 bg-background/90 backdrop-blur-lg p-1.5 shadow-lg">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                aria-label={tab.label}
                className={({ isActive }) =>
                  cn(
                    'flex h-11 w-11 items-center justify-center rounded-full transition-all duration-150',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm scale-105'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                <Icon className="h-5 w-5" />
              </NavLink>
            )
          })}
        </div>
      </nav>
    </>
  )
}
