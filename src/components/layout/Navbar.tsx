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
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/shared/BrandLogo'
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
            <BrandLogo className="h-10 w-10 shrink-0" />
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
      </header>

      {/* Top Slide-Down Hamburger Overlay (z-50) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-inverted/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile Navigation"
            className="fixed inset-x-0 top-0 z-50 flex max-h-[85svh] flex-col overflow-y-auto rounded-b-3xl border-b border-border bg-background p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-9 w-9 shrink-0" />
                <span className="font-heading text-base font-extrabold text-foreground">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-2">
              {DRAWER_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center rounded-2xl border px-4 py-3 text-sm font-medium transition-colors',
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

            <div className="mt-4 flex flex-col gap-2">
              <Link to="/resources" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full rounded-full">
                  <PlayCircle className="h-4 w-4" />
                  Test Secrets
                </Button>
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-full">
                  <MessageSquare className="h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Floating Pill Bottom Navigation (Inspired by Reference UI) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[356px] lg:hidden"
      >
        <div className="grid grid-cols-4 items-center gap-1 rounded-full border border-border/80 bg-background/95 backdrop-blur-lg p-1.5 shadow-lg">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10px] font-semibold transition-all duration-150',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </>
  )
}
