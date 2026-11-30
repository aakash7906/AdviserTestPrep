import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BrandLogo } from '@/components/shared/BrandLogo'
import { Button } from '@/components/ui/button'
import { BRAND } from '@/data/adviserData'

const SLIDES = [
  {
    title: 'Story-Based Exam Prep',
    badge: '7 Licensing Exams',
    imageUrl:
      'https://advisertestprep.com/wp-content/uploads/2018/12/ATP-SIE-PRODUCT-SNIP-e1555111127546.jpg',
    imageAlt: 'Adviser Test Prep SIE Illustrated Course',
  },
  {
    title: 'Test-Writer X-Ray Vision',
    badge: 'Test Secrets',
    imageUrl:
      'https://advisertestprep.com/wp-content/uploads/2019/07/1557695299_ATP20S6520PRODUCT20SNIP.png',
    imageAlt: 'Adviser Test Prep Series 65 Course Preview',
  },
  {
    title: '1-Hr Coaching Included',
    badge: 'ATP Guarantee',
    imageUrl:
      'https://advisertestprep.com/wp-content/uploads/2022/06/INSTRUCTOR-SNIP.jpg',
    imageAlt: 'Adviser Test Prep Live Instructor & Coaching',
  },
]

export function SplashOnboarding() {
  const [phase, setPhase] = useState<'splash' | 'onboarding' | 'done'>('splash')
  const [slideIdx, setSlideIdx] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    if (phase !== 'splash') return
    const timer = window.setTimeout(() => {
      setPhase('onboarding')
    }, 1400)
    return () => window.clearTimeout(timer)
  }, [phase])

  const completeOnboarding = () => {
    setPhase('done')
    navigate('/', { replace: true })
  }

  if (phase === 'done') return null

  if (phase === 'splash') {
    return (
      <div
        onClick={() => setPhase('onboarding')}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6 text-center cursor-pointer"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full p-2 bg-secondary shadow-sm">
            <BrandLogo className="h-20 w-20" />
          </div>
          <div className="space-y-1">
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
              {BRAND.name}
            </h1>
            <p className="text-xs font-semibold text-primary">{BRAND.badge}</p>
          </div>
          <div className="mt-4 h-1 w-28 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
          </div>
        </div>
      </div>
    )
  }

  const current = SLIDES[slideIdx]
  const isLast = slideIdx === SLIDES.length - 1

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-6 py-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrandLogo className="h-8 w-8" />
          <span className="font-heading text-sm font-bold text-foreground">
            {BRAND.name}
          </span>
        </div>
        <button
          type="button"
          onClick={completeOnboarding}
          className="text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer px-2 py-1"
        >
          Skip
        </button>
      </div>

      {/* Center Slide Visual with Real Client Website Image */}
      <div className="my-auto flex flex-col items-center text-center space-y-5">
        <div className="h-[220px] w-full max-w-[320px] overflow-hidden rounded-2xl">
          <img
            src={current.imageUrl}
            alt={current.imageAlt}
            className="h-full w-full object-cover object-top scale-[1.03]"
          />
        </div>

        <div className="space-y-2 max-w-xs">
          <span className="inline-block rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-foreground">
            {current.badge}
          </span>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
            {current.title}
          </h2>
        </div>
      </div>

      {/* Bottom Dots & CTA */}
      <div className="space-y-5">
        <div className="flex items-center justify-center gap-1.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === slideIdx ? 'w-6 bg-primary' : 'w-2 bg-border'
              }`}
            />
          ))}
        </div>

        <Button
          size="lg"
          className="w-full rounded-full"
          onClick={() => {
            if (isLast) {
              completeOnboarding()
            } else {
              setSlideIdx((prev) => prev + 1)
            }
          }}
        >
          {isLast ? 'Get Started' : 'Next'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
