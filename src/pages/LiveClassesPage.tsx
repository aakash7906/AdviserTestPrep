import { useState } from 'react'
import { Calendar, CheckCircle2 } from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'

export function LiveClassesPage() {
  const [selectedExam, setSelectedExam] = useState('SIE')
  const [teamSize, setTeamSize] = useState('6–15')
  const [cityState, setCityState] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'form' | 'review' | 'confirmed'>('form')
  const [error, setError] = useState('')

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactName.trim()) setContactName('Agency Coordinator')
    if (!email.trim()) setEmail('team@advisertestprep.com')
    if (!cityState.trim()) setCityState('Denver, CO')
    setError('')
    setStep('review')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-8">
      <section className="space-y-2 max-w-2xl">
        <Badge variant="accent">Live Classroom Training</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          On-Site & City Live Classes
        </h1>
        <p className="text-sm text-muted-foreground">
          8:30 AM – 5:30 PM weekdays (weekends available). Schedule 3–7 days before
          exam day.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Compact Schedule Grid */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-base">Class Durations</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 grid grid-cols-2 gap-2">
              {EXAM_COURSES.map((course) => (
                <div
                  key={course.slug}
                  className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs"
                >
                  <span className="font-bold text-foreground">{course.code}</span>
                  <Badge variant="accent">{course.liveClassDays}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="rounded-xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground space-y-1">
            <div className="font-bold text-foreground">Open City Classes</div>
            <p>
              Email{' '}
              <a
                href={`mailto:${BRAND.emailRegister}`}
                className="font-semibold text-primary hover:underline"
              >
                {BRAND.emailRegister}
              </a>{' '}
              or call {BRAND.phonePrimary}.
            </p>
          </div>
        </div>

        {/* Quote Request Form */}
        <div className="lg:col-span-7">
          <Card className="border-primary/25 shadow-sm">
            <CardHeader className="border-b border-border/70 bg-secondary/40 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <CardTitle className="text-base sm:text-lg">
                  Request Custom Quote
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6">
              {step === 'form' && (
                <form noValidate onSubmit={handleReview} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Exam</Label>
                    <div className="flex flex-wrap gap-1.5">
                      {EXAM_COURSES.map((c) => (
                        <button
                          key={c.slug}
                          type="button"
                          onClick={() => setSelectedExam(c.code)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                            selectedExam === c.code
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-foreground hover:bg-secondary'
                          }`}
                        >
                          {c.code}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Candidates</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {['1–5', '6–15', '16+'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setTeamSize(size)}
                          className={`rounded-lg border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            teamSize === size
                              ? 'border-primary bg-accent text-accent-foreground'
                              : 'border-border bg-background text-foreground hover:bg-secondary'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label htmlFor="lc-city">City & State *</Label>
                      <Input
                        id="lc-city"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="Denver, CO"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lc-date">Target Date</Label>
                      <Input
                        id="lc-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label htmlFor="lc-name">Your Name *</Label>
                      <Input
                        id="lc-name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Manager / Coordinator"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lc-email">Work Email *</Label>
                      <Input
                        id="lc-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="manager@agency.com"
                      />
                    </div>
                  </div>

                  {error && <p className="text-xs font-medium text-destructive">{error}</p>}

                  <Button type="submit" size="lg" className="w-full">
                    Review Quote Request
                  </Button>
                </form>
              )}

              {step === 'review' && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Exam:</span>
                      <span className="font-semibold text-foreground">{selectedExam}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Candidates:</span>
                      <span className="font-semibold text-foreground">{teamSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-semibold text-foreground">{cityState}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact:</span>
                      <span className="font-semibold text-foreground">{contactName}</span>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Button variant="outline" onClick={() => setStep('form')} className="flex-1">
                      Edit
                    </Button>
                    <Button onClick={() => setStep('confirmed')} className="flex-1">
                      Submit
                    </Button>
                  </div>
                </div>
              )}

              {step === 'confirmed' && (
                <div className="py-4 text-center space-y-3">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success-soft text-success">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Quote Requested!
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Logged for <strong>{selectedExam}</strong> in{' '}
                    <strong>{cityState}</strong>. Call {BRAND.phonePrimary} for urgent
                    dates.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setStep('form')}>
                    New Request
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
