import { useState } from 'react'
import { CheckCircle2, Mail, PhoneCall } from 'lucide-react'
import { BRAND } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/input'

const INTEREST_OPTIONS = [
  'SIE',
  'Series 6',
  'Series 7',
  'Series 26',
  'Series 63',
  'Series 65',
  'Series 66',
  'LIVE Classes',
  'Group Discounts',
  'Technical / Billing',
]

export function ContactPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [interests, setInterests] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Please enter your name and email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
      <section className="space-y-2">
        <Badge variant="accent">Contact Us</Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          How Can We Help?
        </h1>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href={`tel:${BRAND.phonePrimary}`}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Call Coaching Desk</div>
            <div className="font-heading text-base font-bold text-primary">
              {BRAND.phonePrimary}
            </div>
          </div>
        </a>

        <a
          href={`mailto:${BRAND.emailCoach}`}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Mail className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-muted-foreground">Email Support</div>
            <div className="font-heading text-sm sm:text-base font-bold text-primary truncate">
              {BRAND.emailCoach}
            </div>
          </div>
        </a>
      </div>

      <Card>
        <CardHeader className="p-4 sm:p-5 pb-2">
          <CardTitle className="text-base sm:text-lg">Send a Message</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-2">
          {submitted ? (
            <div className="py-5 text-center space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-success-soft text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">
                Message Sent!
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Thanks, {firstName}. We’ll reply to <strong>{email}</strong> shortly.
              </p>
              <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                Send Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="ct-first">First Name *</Label>
                  <Input
                    id="ct-first"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="ct-last">Last Name *</Label>
                  <Input
                    id="ct-last"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="ct-email">Email *</Label>
                <Input
                  id="ct-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Topics (Optional)</Label>
                <div className="flex flex-wrap gap-1.5">
                  {INTEREST_OPTIONS.map((opt) => {
                    const selected = interests.includes(opt)
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleInterest(opt)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:bg-secondary'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="ct-msg">Message</Label>
                <Textarea
                  id="ct-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                />
              </div>

              {error && <p className="text-xs font-medium text-destructive">{error}</p>}

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Submit
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
