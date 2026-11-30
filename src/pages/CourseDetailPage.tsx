import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'

type EnrollStep = 'select' | 'details' | 'review' | 'confirmed'

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const course = EXAM_COURSES.find((c) => c.slug === slug)

  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    course?.packages[0]?.id ?? '',
  )
  const [addPrintedWorkbook, setAddPrintedWorkbook] = useState(false)
  const [step, setStep] = useState<EnrollStep>('select')
  const [selectedXrayAnswer, setSelectedXrayAnswer] = useState<number | null>(null)

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    targetDate: '',
  })
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (course) {
      setSelectedPkgId(course.packages[0]?.id ?? '')
      setAddPrintedWorkbook(false)
      setStep('select')
      setSelectedXrayAnswer(null)
      setFormError('')
    }
  }, [course])

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Course Not Found
        </h1>
        <Link to="/courses">
          <Button className="rounded-full">Back to Courses</Button>
        </Link>
      </div>
    )
  }

  const activePkg =
    course.packages.find((p) => p.id === selectedPkgId) ?? course.packages[0]
  const total = activePkg.price + (addPrintedWorkbook ? 29 : 0)

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setFormError('Please enter your first name, last name, and email.')
      return
    }
    if (!form.email.includes('@')) {
      setFormError('Please enter a valid email address.')
      return
    }
    setFormError('')
    setStep('review')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 space-y-6">
      {/* Top Bar (Inspired by Screen 2) */}
      <div className="flex items-center justify-between">
        <Link
          to="/courses"
          aria-label="Back to courses"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant={course.sponsorRequired ? 'outline' : 'success'}>
            {course.sponsorRequired ? 'Sponsor Req.' : 'No Sponsor'}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-5">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {course.title}
          </h1>

          {/* Lavender Hero Card (Inspired by Screen 2) */}
          <div className="rounded-3xl bg-lavender p-5 text-lavender-foreground space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{course.code} Prep</span>
              <span>{course.passingScorePercent}% Passing Score</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">
              {course.description}
            </p>
          </div>

          {/* Two Side-by-Side Stat Pills (Screen 2 style) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-card p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <Clock className="h-4 w-4" />
              </span>
              <div className="text-xs">
                <div className="font-bold text-foreground">
                  {course.recommendedStudyHours}
                </div>
                <div className="text-muted-foreground">Study Plan</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-card p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <BookOpen className="h-4 w-4" />
              </span>
              <div className="text-xs">
                <div className="font-bold text-foreground">
                  {course.questionCount} Questions
                </div>
                <div className="text-muted-foreground">
                  Live: {course.liveClassDays}
                </div>
              </div>
            </div>
          </div>

          {/* Included Features List */}
          <div className="space-y-2.5">
            <h2 className="font-heading text-base font-extrabold text-foreground">
              Included in {course.code}
            </h2>
            <div className="space-y-2">
              {course.includedFeatures.map((feat, idx) => (
                <div
                  key={feat}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-bold text-xs ${
                        idx % 2 === 0 ? 'bg-mint-soft' : 'bg-lavender-soft'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-foreground">{feat}</span>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive X-Ray Question */}
          <Card className="rounded-3xl border-border">
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                <Sparkles className="h-4 w-4" />
                <span>Sample {course.code} X-Ray Question</span>
              </div>
              <CardTitle className="text-sm sm:text-base pt-1">
                {course.xraySample.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-2.5">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {course.xraySample.options.map((opt, idx) => {
                  const chosen = selectedXrayAnswer === idx
                  const correct = idx === course.xraySample.correctIndex
                  const revealed = selectedXrayAnswer !== null

                  let cls = 'border-border bg-muted/40 hover:bg-muted'
                  if (revealed) {
                    if (correct)
                      cls =
                        'border-success bg-success-soft text-success-foreground font-semibold'
                    else if (chosen)
                      cls =
                        'border-destructive bg-destructive/10 text-destructive font-semibold'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedXrayAnswer(idx)}
                      className={`rounded-xl border p-3 text-left text-xs transition-colors cursor-pointer ${cls}`}
                    >
                      <strong className="mr-1.5">
                        {String.fromCharCode(65 + idx)}.
                      </strong>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {selectedXrayAnswer !== null && (
                <div className="rounded-xl bg-lavender-soft p-3 text-xs text-foreground leading-relaxed">
                  {course.xraySample.xrayInsight}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Enrollment Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <Card className="rounded-3xl border-border shadow-sm overflow-hidden">
            <CardHeader className="bg-lavender-soft/70 border-b border-border/60 p-5">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  {step === 'confirmed' ? 'Enrolled!' : `Enroll in ${course.code}`}
                </CardTitle>
                <Badge variant="default">24/7 Access</Badge>
              </div>
              <p className="text-xs text-foreground/80">
                Includes 1-hr Custom Coaching ($100 value)
              </p>
            </CardHeader>

            <CardContent className="p-5">
              {step === 'select' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    {course.packages.map((pkg) => {
                      const active = pkg.id === activePkg.id
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPkgId(pkg.id)}
                          className={`w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-primary bg-butter/60 ring-1 ring-primary'
                              : 'border-border bg-background hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-heading text-sm font-bold text-foreground">
                                {pkg.name}
                              </span>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {pkg.subtitle}
                              </p>
                            </div>
                            <span className="font-heading text-base font-extrabold text-foreground">
                              ${pkg.price}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <label className="flex items-center justify-between rounded-2xl border border-border p-3 cursor-pointer hover:bg-muted/40">
                    <div className="flex items-center gap-2.5 text-xs">
                      <input
                        type="checkbox"
                        checked={addPrintedWorkbook}
                        onChange={(e) => setAddPrintedWorkbook(e.target.checked)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span className="font-semibold text-foreground">
                        Shipped Printed Workbook
                      </span>
                    </div>
                    <span className="text-xs font-bold text-foreground">+$29</span>
                  </label>

                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs font-medium text-muted-foreground">
                      Total
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-foreground">
                      ${total}
                    </span>
                  </div>

                  <Button
                    size="lg"
                    className="w-full rounded-full"
                    onClick={() => setStep('details')}
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleContinueToReview} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={form.firstName}
                        onChange={(e) =>
                          setForm({ ...form, firstName: e.target.value })
                        }
                        placeholder="Jane"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={form.lastName}
                        onChange={(e) =>
                          setForm({ ...form, lastName: e.target.value })
                        }
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-destructive">{formError}</p>
                  )}

                  <div className="flex gap-2 pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('select')}
                      className="flex-1 rounded-full"
                    >
                      Back
                    </Button>
                    <Button type="submit" className="flex-1 rounded-full">
                      Review
                    </Button>
                  </div>
                </form>
              )}

              {step === 'review' && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-muted/60 p-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Course:</span>
                      <span className="font-bold">{course.code}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Package:</span>
                      <span className="font-bold">{activePkg.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Candidate:</span>
                      <span className="font-bold">
                        {form.firstName} {form.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2 font-heading text-sm font-extrabold">
                      <span>Total:</span>
                      <span>${total}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('details')}
                      className="flex-1 rounded-full"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setStep('confirmed')}
                      className="flex-1 rounded-full"
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              )}

              {step === 'confirmed' && (
                <div className="space-y-3 text-center py-2">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-mint-soft text-success">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-foreground">
                    Ready to Study, {form.firstName}!
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Simulated enrollment confirmed for <strong>{form.email}</strong>.
                  </p>
                  <div className="rounded-xl bg-lavender-soft p-3 text-left text-xs flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-success shrink-0" />
                    <span>Your free 1-hr coaching session is unlocked.</span>
                  </div>
                  <Link to="/coaching" className="block">
                    <Button className="w-full rounded-full">Schedule Coaching</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Questions? {BRAND.phonePrimary} • {BRAND.emailCoach}
          </p>
        </div>
      </div>
    </div>
  )
}
