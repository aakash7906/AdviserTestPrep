import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  UserCheck,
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
        <p className="text-sm text-muted-foreground">
          We could not find that licensing exam course.
        </p>
        <Link to="/courses">
          <Button>Back to All Courses</Button>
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
      setFormError('Please enter your first name, last name, and email address.')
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <div>
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          All Securities Courses
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Course Overview, Exam Specs, X-Ray Sample */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{course.category} Exam</Badge>
              <Badge variant={course.sponsorRequired ? 'outline' : 'success'}>
                {course.sponsorRequired ? 'FINRA Sponsor Required' : 'No Sponsor Needed'}
              </Badge>
            </div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {course.title}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Exam Specs Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-secondary/50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <FileCheck2 className="h-3.5 w-3.5 text-primary" />
                Questions
              </div>
              <div className="mt-1 font-heading text-lg font-bold text-foreground">
                {course.questionCount} (+{course.pretestCount})
              </div>
            </div>
            <div className="rounded-xl border border-border bg-secondary/50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                Passing Score
              </div>
              <div className="mt-1 font-heading text-lg font-bold text-foreground">
                {course.passingScorePercent}% ({course.passingCorrectCount})
              </div>
            </div>
            <div className="rounded-xl border border-border bg-secondary/50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                Study Plan
              </div>
              <div className="mt-1 font-heading text-lg font-bold text-foreground">
                {course.recommendedStudyHours}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-secondary/50 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <UserCheck className="h-3.5 w-3.5 text-primary" />
                Live Class
              </div>
              <div className="mt-1 font-heading text-lg font-bold text-foreground">
                {course.liveClassDays}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <h2 className="font-heading text-lg font-bold text-foreground">
              What Is Included
            </h2>
            <p className="text-xs text-muted-foreground">
              Prerequisite note: {course.prerequisiteNote}
            </p>
            <ul className="space-y-2.5 pt-1">
              {course.includedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive X-Ray Question Preview */}
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Sample {course.code} “X-Ray” Question
                </span>
              </div>
              <CardTitle className="text-base sm:text-lg pt-1">
                {course.xraySample.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {course.xraySample.options.map((opt, idx) => {
                  const chosen = selectedXrayAnswer === idx
                  const correct = idx === course.xraySample.correctIndex
                  const revealed = selectedXrayAnswer !== null

                  let cls =
                    'border-border bg-background hover:border-primary/50 hover:bg-secondary'
                  if (revealed) {
                    if (correct) cls = 'border-success bg-success-soft text-success-foreground font-semibold'
                    else if (chosen) cls = 'border-destructive bg-destructive/10 text-destructive font-semibold'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedXrayAnswer(idx)}
                      className={`rounded-lg border p-3 text-left text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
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
                <div className="rounded-lg bg-accent/70 p-3.5 text-xs sm:text-sm text-foreground leading-relaxed">
                  {course.xraySample.xrayInsight}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Interactive Enrollment Workflow */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <Card className="border-primary/30 shadow-md">
            <CardHeader className="border-b border-border/70 bg-secondary/40">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {step === 'confirmed'
                    ? 'Enrollment Confirmed'
                    : `Enroll in ${course.code}`}
                </CardTitle>
                <Badge variant="accent">Instant 24/7 Access</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Includes 1-hour Custom Coaching Session ($100 value)
              </p>
            </CardHeader>

            <CardContent className="p-5 sm:p-6">
              {step === 'select' && (
                <div className="space-y-5">
                  <div className="space-y-2.5">
                    <Label>1. Choose Your Package</Label>
                    {course.packages.map((pkg) => {
                      const active = pkg.id === activePkg.id
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPkgId(pkg.id)}
                          className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-primary bg-accent/50 ring-1 ring-primary'
                              : 'border-border bg-background hover:bg-secondary/50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-heading text-sm font-bold text-foreground">
                                  {pkg.name}
                                </span>
                                {pkg.popular && (
                                  <Badge variant="default" className="text-[10px]">
                                    Most Popular
                                  </Badge>
                                )}
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {pkg.subtitle}
                              </p>
                            </div>
                            <span className="font-heading text-lg font-extrabold text-foreground">
                              ${pkg.price}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Optional Add-on */}
                  <label className="flex items-start gap-3 rounded-xl border border-border p-3.5 cursor-pointer hover:bg-secondary/40 transition-colors">
                    <input
                      type="checkbox"
                      checked={addPrintedWorkbook}
                      onChange={(e) => setAddPrintedWorkbook(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between font-semibold text-foreground">
                        <span>Add Printed Outline & Workbook (Shipped)</span>
                        <span>+$29</span>
                      </div>
                      <p className="text-muted-foreground mt-0.5">
                        Print-at-home PDF is already included free.
                      </p>
                    </div>
                  </label>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <span className="text-sm font-medium text-muted-foreground">
                      Total
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-foreground">
                      ${total}
                    </span>
                  </div>

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => setStep('details')}
                  >
                    Continue to Candidate Details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleContinueToReview} className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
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
                    <div className="space-y-1.5">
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

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone (Optional)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="targetDate">Target Exam Date</Label>
                      <Input
                        id="targetDate"
                        type="date"
                        value={form.targetDate}
                        onChange={(e) =>
                          setForm({ ...form, targetDate: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-destructive">{formError}</p>
                  )}

                  <div className="flex gap-2.5 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('select')}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button type="submit" className="flex-1">
                      Review Order
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}

              {step === 'review' && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Course:</span>
                      <span className="font-semibold text-foreground">{course.code}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Package:</span>
                      <span className="font-semibold text-foreground">
                        {activePkg.name}
                      </span>
                    </div>
                    {addPrintedWorkbook && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Printed Workbook:</span>
                        <span className="font-semibold text-foreground">$29</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Candidate:</span>
                      <span className="font-semibold text-foreground">
                        {form.firstName} {form.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-semibold text-foreground">{form.email}</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2 font-heading text-base font-extrabold text-foreground">
                      <span>Total Due:</span>
                      <span>${total}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Prototype Preview: No real payment is processed in this frontend
                    demonstration.
                  </p>

                  <div className="flex gap-2.5">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('details')}
                      className="flex-1"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setStep('confirmed')}
                      className="flex-1"
                    >
                      Complete Enrollment
                    </Button>
                  </div>
                </div>
              )}

              {step === 'confirmed' && (
                <div className="space-y-4 text-center py-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      You’re Ready to Study, {form.firstName}!
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Your simulated enrollment for{' '}
                      <strong>{activePkg.name}</strong> has been confirmed for{' '}
                      <strong>{form.email}</strong>.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/50 p-3.5 text-left text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-foreground">
                      <ShieldCheck className="h-4 w-4 text-success" />
                      Next Step: Claim Your Free 1-Hour Coaching
                    </div>
                    <p>
                      Schedule your complimentary 1-hour Custom Coaching Session before
                      your exam date.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link to="/coaching">
                      <Button className="w-full">Schedule Free Coaching</Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setStep('select')}
                    >
                      Start Another Enrollment
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Questions? Call {BRAND.phonePrimary} or email {BRAND.emailCoach}
          </p>
        </div>
      </div>
    </div>
  )
}
