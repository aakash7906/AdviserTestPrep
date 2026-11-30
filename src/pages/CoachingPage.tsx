import { useState } from 'react'
import { CalendarClock, CheckCircle2, PhoneCall } from 'lucide-react'
import { BRAND, EXAM_COURSES } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/input'

const SESSION_TYPES = [
  { id: 'free-consult', title: 'Free 20-Min Consult', desc: 'Quick exam Q&A call' },
  { id: 'guarantee-1hr', title: '1-Hr Guarantee Coaching', desc: 'Included with course' },
  { id: 'team-coaching', title: 'Team Coaching Call', desc: 'Agency group webinar' },
] as const

export function CoachingPage() {
  const [sessionType, setSessionType] = useState<string>('free-consult')
  const [examCode, setExamCode] = useState<string>('SIE')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [bestTime, setBestTime] = useState('')
  const [notes, setNotes] = useState('')
  const [step, setStep] = useState<'form' | 'review' | 'submitted'>('form')
  const [error, setError] = useState('')

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim()) setFirstName('Candidate')
    if (!lastName.trim()) setLastName('User')
    if (!email.trim()) setEmail('candidate@advisertestprep.com')
    setError('')
    setStep('review')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
      <section className="space-y-2">
        <Badge variant="accent">1-on-1 & Team Coaching</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Book a Coaching Session
        </h1>
        <p className="text-sm text-muted-foreground">
          Coaches respond within 24 hours. Direct line: {BRAND.phonePrimary}.
        </p>
      </section>

      <Card className="border-primary/25 shadow-sm">
        <CardHeader className="border-b border-border/70 bg-secondary/40 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-primary" />
            <CardTitle className="text-base sm:text-lg">
              Set a Success Appointment
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          {step === 'form' && (
            <form noValidate onSubmit={handleReview} className="space-y-4">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SESSION_TYPES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSessionType(st.id)}
                    className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      sessionType === st.id
                        ? 'border-primary bg-accent/60 ring-1 ring-primary'
                        : 'border-border bg-background hover:bg-secondary/50'
                    }`}
                  >
                    <div className="font-heading text-xs sm:text-sm font-bold text-foreground">
                      {st.title}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{st.desc}</div>
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <Label>Exam</Label>
                <div className="flex flex-wrap gap-1.5">
                  {[...EXAM_COURSES.map((c) => c.code), 'Other'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setExamCode(code)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        examCode === code
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:bg-secondary'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="c-first">First Name *</Label>
                  <Input
                    id="c-first"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="c-last">Last Name *</Label>
                  <Input
                    id="c-last"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="c-email">Email *</Label>
                  <Input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="c-time">Best Time & Time Zone</Label>
                  <Input
                    id="c-time"
                    value={bestTime}
                    onChange={(e) => setBestTime(e.target.value)}
                    placeholder="e.g. 2 PM MT"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="c-notes">Test Date & Topics *</Label>
                <Textarea
                  id="c-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Target test date and concepts you want to cover..."
                />
              </div>

              {error && <p className="text-xs font-medium text-destructive">{error}</p>}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <PhoneCall className="h-3.5 w-3.5 text-primary" />
                  {BRAND.phonePrimary}
                </span>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Review Request
                </Button>
              </div>
            </form>
          )}

          {step === 'review' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Session:</span>
                  <span className="font-semibold text-foreground">
                    {SESSION_TYPES.find((s) => s.id === sessionType)?.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Exam:</span>
                  <span className="font-semibold text-foreground">{examCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-semibold text-foreground">
                    {firstName} {lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-semibold text-foreground">{email}</span>
                </div>
              </div>
              <div className="flex gap-2.5">
                <Button variant="outline" onClick={() => setStep('form')} className="flex-1">
                  Edit
                </Button>
                <Button onClick={() => setStep('submitted')} className="flex-1">
                  Confirm
                </Button>
              </div>
            </div>
          )}

          {step === 'submitted' && (
            <div className="py-4 text-center space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success-soft text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">
                Request Received!
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                We’ll contact <strong>{email}</strong> within 24 hours for your{' '}
                <strong>{examCode}</strong> session.
              </p>
              <Button variant="outline" size="sm" onClick={() => setStep('form')}>
                Book Another
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
