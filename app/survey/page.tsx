'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type FormData = {
  teamSize: string
  currentTools: string[]
  topDislikes: string[]
  primaryChannel: string
  smsCriticality: string
  smsFailureFreq: string
  replyToAck: string
  mustHaves: string[]
  monitoringTools: string[]
  fairPrice: string
  billingModel: string
  betaInterest: string
  name: string
  workEmail: string
  whatsappPhone: string
}

const initialFormData: FormData = {
  teamSize: '',
  currentTools: [],
  topDislikes: [],
  primaryChannel: '',
  smsCriticality: '',
  smsFailureFreq: '',
  replyToAck: '',
  mustHaves: [],
  monitoringTools: [],
  fairPrice: '',
  billingModel: '',
  betaInterest: '',
  name: '',
  workEmail: '',
  whatsappPhone: '',
}

const stepLabels = ['Intro', 'About Your Team', 'SMS Alerting', 'Features & Pricing']

function QuestionBadge({ num }: { num: string }) {
  return (
    <div className="bg-secondary px-3 py-1 text-white w-fit font-body font-bold text-xs uppercase mb-4 tracking-wider">
      Question {num}
    </div>
  )
}

function BentoCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white neo-border neo-shadow p-6 ${className}`}>
      {children}
    </div>
  )
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:col-span-12 bg-primary-container neo-border neo-shadow p-6 mb-2">
      <h2 className="font-headline text-2xl font-bold uppercase tracking-tight">{children}</h2>
    </div>
  )
}

function CheckboxCard({ label, checked, onChange }: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label
      className={`flex items-center gap-3 p-3 neo-border cursor-pointer transition-colors font-body font-bold text-sm
        ${checked ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}
      `}
    >
      <input
        type="checkbox"
        className="w-4 h-4 neo-border border-2 text-primary accent-primary rounded-none"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  )
}

function RadioCard({ name, label, checked, onChange }: {
  name: string
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label
      className={`flex items-center gap-3 p-3 neo-border cursor-pointer transition-colors font-body font-bold text-sm
        ${checked ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}
      `}
    >
      <input
        type="radio"
        name={name}
        className="w-4 h-4 neo-border border-2 text-primary accent-primary rounded-none"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  )
}

function RadioCardHidden({ label, checked, onChange }: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label
      className={`flex items-center justify-center p-6 neo-border cursor-pointer transition-all font-body font-bold text-lg text-center
        ${checked ? 'bg-primary-container' : 'bg-white hover:bg-primary-container'}
      `}
    >
      <input
        type="radio"
        className="hidden"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  )
}

export default function SurveyPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FormData>(initialFormData)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function toggleArr(key: 'currentTools' | 'topDislikes' | 'mustHaves' | 'monitoringTools', value: string) {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }))
  }

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? 'Submission failed')
      }
      router.push('/survey/success')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const totalSteps = 4
  const wantsEarlyAccess = data.betaInterest === 'YES — I WANT EARLY ACCESS'
  const progress = ((step + 1) / totalSteps) * 100

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-8 py-4 bg-background neo-border border-t-0 border-x-0">
        <div className="flex items-center gap-2">
          <span className="font-headline text-2xl font-black tracking-tighter uppercase">alertkeep</span>
          <div className="hidden md:block h-6 w-0.5 bg-on-surface" />
          <span className="hidden md:block font-body font-bold text-sm uppercase tracking-wide">
            SMS-Native Incident Management — 5-min Survey
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold uppercase">Progress</span>
            <div className="w-32 h-4 neo-border bg-white overflow-hidden">
              <div
                className="h-full bg-primary-container transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12">
        {error && (
          <div className="mb-6 p-4 neo-border bg-red-100 text-red-800 text-sm font-bold">
            {error}
          </div>
        )}

        {/* Step 0: Intro */}
        {step === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bg-white neo-border neo-shadow p-8 flex flex-col justify-center">
              <h1 className="font-headline text-4xl md:text-5xl font-extrabold uppercase leading-tight mb-6">
                Built for{' '}
                <span className="bg-primary-container px-2">Kenyan</span>{' '}
                Engineering Teams.
              </h1>
              <p className="font-body text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
                We&apos;re building a PagerDuty alternative designed for Kenyan teams. SMS-first, KES pricing,
                works on any phone. Your input will shape the product.
              </p>
              <button
                onClick={() => setStep(1)}
                className="w-fit bg-primary-container px-8 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold text-lg uppercase transition-all"
              >
                Start Survey
              </button>
            </div>
            <div className="md:col-span-4 bg-secondary-container neo-border neo-shadow flex items-center justify-center p-8 text-white relative overflow-hidden">
              <div className="relative z-10 text-center">
                <span className="text-7xl block mb-4">📱</span>
                <h2 className="font-headline text-2xl font-bold uppercase">SMS First</h2>
                <p className="font-body mt-2">Reliable alerts where it matters most.</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: About Your Team */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <SectionHeader>Section 1: About Your Team</SectionHeader>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="01" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">What is your engineering team size?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['1-2', '3-5', '6-10', '11-25'].map((opt) => (
                    <label key={opt} className={`flex items-center gap-3 p-3 neo-border cursor-pointer transition-colors font-body font-bold text-sm ${data.teamSize === opt ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}`}>
                      <input
                        type="radio"
                        name="teamSize"
                        className="w-5 h-5 neo-border border-2 text-primary accent-primary rounded-none"
                        checked={data.teamSize === opt}
                        onChange={() => update('teamSize', opt)}
                      />
                      {opt}
                    </label>
                  ))}
                  <label className={`flex items-center gap-3 p-3 neo-border cursor-pointer transition-colors font-body font-bold text-sm col-span-2 ${data.teamSize === '25+' ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}`}>
                    <input
                      type="radio"
                      name="teamSize"
                      className="w-5 h-5 neo-border border-2 text-primary accent-primary rounded-none"
                      checked={data.teamSize === '25+'}
                      onChange={() => update('teamSize', '25+')}
                    />
                    25+
                  </label>
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="02" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">Current tools for incident management?</h3>
                <div className="flex flex-col gap-2">
                  {['PagerDuty', 'Opsgenie (migrating before April 2027)', 'Grafana OnCall', 'Better Stack / Uptime Robot / similar', 'In-house alerting script', 'WhatsApp Groups'].map((opt) => (
                    <CheckboxCard
                      key={opt}
                      label={opt}
                      checked={data.currentTools.includes(opt)}
                      onChange={() => toggleArr('currentTools', opt)}
                    />
                  ))}
                  <div className="flex items-center gap-2 p-2 neo-border font-body font-bold text-sm">
                    <span>Other:</span>
                    <input
                      className="flex-1 bg-transparent border-b-2 border-on-surface focus:outline-none px-1"
                      placeholder="Specify here..."
                      type="text"
                    />
                  </div>
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-7">
              <BentoCard>
                <QuestionBadge num="03" />
                <h3 className="font-headline text-xl font-bold uppercase mb-1">Top 3 dislikes about current solutions?</h3>
                <p className="text-xs font-bold mb-4 uppercase opacity-70">(Select top 3)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    'USD pricing — FX risk makes budgeting hard',
                    'Unreliable SMS delivery in Kenya',
                    'Too complex/over-engineered',
                    'Poor mobile / offline experience',
                    'No local support / KES payment options',
                    'High per-user seat cost',
                  ].map((opt) => (
                    <CheckboxCard
                      key={opt}
                      label={opt}
                      checked={data.topDislikes.includes(opt)}
                      onChange={() => {
                        if (data.topDislikes.includes(opt)) {
                          update('topDislikes', data.topDislikes.filter((v) => v !== opt))
                        } else if (data.topDislikes.length < 3) {
                          update('topDislikes', [...data.topDislikes, opt])
                        }
                      }}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-5">
              <BentoCard>
                <QuestionBadge num="04" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">Primary alert channel used today?</h3>
                <div className="grid grid-cols-1 gap-3">
                  {['SMS', 'WhatsApp', 'Slack/Teams', 'Mobile Push App'].map((opt) => (
                    <RadioCard
                      key={opt}
                      name="channel"
                      label={opt}
                      checked={data.primaryChannel === opt}
                      onChange={() => update('primaryChannel', opt)}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-12 flex justify-between mt-4">
              <button
                onClick={() => setStep(0)}
                className="bg-white px-8 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold uppercase"
              >
                Back
              </button>
              <button
                onClick={() => setStep(2)}
                className="bg-primary-container px-10 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold uppercase"
              >
                Next: SMS Alerting
              </button>
            </div>
          </div>
        )}

        {/* Step 2: SMS Alerting */}
        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <SectionHeader>Section 2: SMS Alerting</SectionHeader>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="05" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">How critical is SMS alerting for your team?</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { value: 'Critical (Must Have)', label: 'Critical (Must Have)' },
                    { value: 'Secondary (Backup)', label: 'Secondary (Backup)' },
                    { value: 'Not Important', label: 'Not Important' },
                  ].map((opt) => (
                    <label key={opt.value} className={`flex items-center gap-4 p-4 neo-border cursor-pointer transition-colors font-body font-bold
                      ${data.smsCriticality === opt.value ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}
                    `}>
                      <input
                        type="radio"
                        name="smsCriticality"
                        className="w-6 h-6 neo-border border-2 text-primary accent-primary rounded-none"
                        checked={data.smsCriticality === opt.value}
                        onChange={() => update('smsCriticality', opt.value)}
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="06" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">How often do you experience SMS failures?</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { value: 'Frequently (Daily/Weekly)', label: 'Frequently (Daily/Weekly)' },
                    { value: 'Occasionally', label: 'Occasionally' },
                    { value: 'Rarely / Never', label: 'Rarely / Never' },
                  ].map((opt) => (
                    <label key={opt.value} className={`flex items-center gap-4 p-3 neo-border cursor-pointer font-body font-bold
                      ${data.smsFailureFreq === opt.value ? 'bg-primary-container' : 'bg-white hover:bg-surface-container-low'}
                    `}>
                      <input
                        type="radio"
                        name="smsFailureFreq"
                        className="w-6 h-6 neo-border border-2 text-primary accent-primary rounded-none"
                        checked={data.smsFailureFreq === opt.value}
                        onChange={() => update('smsFailureFreq', opt.value)}
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-12">
              <BentoCard>
                <QuestionBadge num="07" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6 text-center">Would you find &ldquo;Reply to ACK/Resolve&rdquo; via SMS useful?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['Essential', 'Nice to have', 'Not needed'].map((opt) => (
                    <RadioCardHidden
                      key={opt}
                      label={opt}
                      checked={data.replyToAck === opt}
                      onChange={() => update('replyToAck', opt)}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-12 flex justify-between mt-4">
              <button
                onClick={() => setStep(1)}
                className="bg-white px-8 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold uppercase"
              >
                Previous
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-primary-container px-10 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold uppercase"
              >
                Next: Features &amp; Pricing
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Features & Pricing */}
        {step === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <SectionHeader>Section 3: Features &amp; Pricing</SectionHeader>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="08" />
                <h3 className="font-headline text-xl font-bold uppercase mb-2">Pick your Top 2 Must-haves</h3>
                <div className="flex flex-col gap-2">
                  {[
                    'Advanced Scheduling & On-call Rotations',
                    'Escalation Chains',
                    'Performance Analytics & Post-mortems',
                    'Flexible Webhooks / API',
                  ].map((opt) => (
                    <CheckboxCard
                      key={opt}
                      label={opt}
                      checked={data.mustHaves.includes(opt)}
                      onChange={() => {
                        if (data.mustHaves.includes(opt)) {
                          update('mustHaves', data.mustHaves.filter((v) => v !== opt))
                        } else if (data.mustHaves.length < 2) {
                          update('mustHaves', [...data.mustHaves, opt])
                        }
                      }}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-6">
              <BentoCard>
                <QuestionBadge num="09" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">Which monitoring tools do you use?</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['Grafana', 'Prometheus', 'Zabbix', 'Sentry', 'Datadog', 'AWS CloudWatch'].map((opt) => (
                    <CheckboxCard
                      key={opt}
                      label={opt}
                      checked={data.monitoringTools.includes(opt)}
                      onChange={() => toggleArr('monitoringTools', opt)}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-8">
              <BentoCard>
                <QuestionBadge num="10" />
                <h3 className="font-headline text-xl font-bold uppercase mb-4">Fair monthly price for a team of 10?</h3>
                <p className="font-body italic mb-6 border-l-4 border-primary-container pl-4 text-sm">
                  Compare: PagerDuty for 5 users = KES ~15,750/mo
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { value: 'KES 5,000 - 10,000', label: 'KES 5,000 - 10,000' },
                    { value: 'KES 10,000 - 20,000', label: 'KES 10,000 - 20,000' },
                    { value: 'KES 20,000 - 30,000', label: 'KES 20,000 - 30,000' },
                    { value: 'Usage-based (KES/alert)', label: 'Usage-based (KES/alert)' },
                  ].map((opt) => (
                    <RadioCardHidden
                      key={opt.value}
                      label={opt.label}
                      checked={data.fairPrice === opt.value}
                      onChange={() => update('fairPrice', opt.value)}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-4">
              <BentoCard>
                <QuestionBadge num="11" />
                <h3 className="font-headline text-xl font-bold uppercase mb-6">Preferred billing model?</h3>
                <div className="flex flex-col gap-4">
                  {['Flat Monthly Fee', 'Per-User Pricing'].map((opt) => (
                    <RadioCardHidden
                      key={opt}
                      label={opt}
                      checked={data.billingModel === opt}
                      onChange={() => update('billingModel', opt)}
                    />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="md:col-span-12">
              <BentoCard className="p-8">
                <QuestionBadge num="12" />
                <h3 className="font-headline text-2xl font-bold uppercase mb-8 text-center">
                  Interested in joining our closed beta?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {['YES — I WANT EARLY ACCESS', 'MAYBE — SEND MORE INFO', 'NO'].map((opt) => (
                    <RadioCardHidden
                      key={opt}
                      label={opt}
                      checked={data.betaInterest === opt}
                      onChange={() => update('betaInterest', opt)}
                    />
                  ))}
                </div>
                {wantsEarlyAccess && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t-2 border-on-surface pt-8">
                    <div className="flex flex-col gap-2">
                      <label className="font-body font-bold uppercase text-xs">Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full neo-border p-4 bg-white text-on-surface font-body font-bold focus:ring-0"
                        placeholder="Jane Doe"
                        value={data.name}
                        onChange={(e) => update('name', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-body font-bold uppercase text-xs">Work Email *</label>
                      <input
                        type="email"
                        required
                        className="w-full neo-border p-4 bg-white text-on-surface font-body font-bold focus:ring-0"
                        placeholder="jane@company.ke"
                        value={data.workEmail}
                        onChange={(e) => update('workEmail', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-body font-bold uppercase text-xs">WhatsApp/Phone (for SMS pilot setup)</label>
                      <input
                        type="tel"
                        className="w-full neo-border p-4 bg-white text-on-surface font-body font-bold focus:ring-0"
                        placeholder="+254 7..."
                        value={data.whatsappPhone}
                        onChange={(e) => update('whatsappPhone', e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </BentoCard>
            </div>

            <div className="md:col-span-12 flex justify-between mt-4">
              <button
                onClick={() => setStep(2)}
                className="bg-white px-8 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold uppercase"
              >
                Previous
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="bg-primary-container px-16 py-4 neo-border neo-shadow neo-shadow-hover neo-shadow-active font-body font-bold text-xl uppercase transition-all disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-inverse-surface text-inverse-on-surface border-t-4 border-on-surface">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-headline text-xl font-black text-inverse-on-surface uppercase">alertkeep</span>
          <span className="font-body text-sm text-inverse-on-surface/70">© 2024 ALERTKEEP. RIGID GEOMETRY FOREVER.</span>
        </div>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Discord', 'Github'].map((item) => (
            <span key={item} className="font-body font-bold text-sm text-inverse-on-surface/70 hover:text-primary-container-dim transition-colors uppercase cursor-pointer">
              {item}
            </span>
          ))}
        </div>
      </footer>
    </div>
  )
}
