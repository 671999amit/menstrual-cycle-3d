import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Heart, Shield, Sparkles, UserRound, Users } from 'lucide-react'

import type { DailyLog } from '../types'

import { phaseContent } from '../data/phaseContent'
import { cycleData } from '../features/cycle/cycleSeed'
import { useCycleStore } from '../features/cycle/cycleStore'
import { useAuthStore } from '../features/auth/authStore'
import { calculateCyclePrediction } from '../features/cycle/cycleCalculator'
import { type CyclePhase } from '../types'
import { CycleWorld } from '../components/3d/CycleWorld'

function LandingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const highlights = [
    { title: '4 phases', subtitle: 'biological model' },
    { title: 'estimated', subtitle: 'prediction engine' },
    { title: 'shared', subtitle: 'with consent' },
  ]

  const featureCards = [
    { title: 'Body literacy', text: 'Learn the pattern behind energy shifts, mood swings, and recovery windows.' },
    { title: 'Shared support', text: 'Share only what you choose, with intentional partner visibility.' },
    { title: 'Personal insight', text: 'Track symptoms and patterns without turning wellness into a spreadsheet.' },
  ]

  const labels = ['Cycle-aware', 'Private by default', 'Partner-aware']

  return (
    <div className="page-shell landing-shell">
      <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="hero-scene-wrap">
        <div className="scene-badge-row">
          {labels.map((label) => (
            <span key={label} className="scene-badge">{label}</span>
          ))}
        </div>
        <CycleWorld phase="FOLLICULAR" compact />
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} className="hero-copy">
        <div className="eyebrow">biological rhythm intelligence</div>
        <h1>Understand the cycle. Track it. Support each other.</h1>
        <p className="hero-summary">
          EverCycle turns the hormonal rhythm into a lived, understandable story—so your energy,
          symptoms, and support choices feel more informed, more intentional, and less reactive.
        </p>

        <div className="cta-row">
          <button className="primary-button" onClick={() => onNavigate('/onboarding')}>
            Track my cycle
            <ArrowRight size={16} />
          </button>
          <button className="secondary-button" onClick={() => onNavigate('/learn')}>
            Explore the cycle
          </button>
          <button className="ghost-button" onClick={() => onNavigate('/role')}>
            I&apos;m a partner
          </button>
        </div>

        <div className="brand-story-panel panel">
          <div>
            <span className="eyebrow">why it matters</span>
            <h3>From biology to everyday rhythm.</h3>
          </div>
          <p>
            See your phase pattern, understand what your body is asking for, and bring more clarity
            into how you care for yourself and the people you trust.
          </p>
        </div>

        <div className="trust-row">
          {highlights.map((item) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </motion.div>
          ))}
        </div>

        <div className="feature-grid">
          {featureCards.map((card) => (
            <motion.div key={card.title} className="feature-card panel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <span className="eyebrow">{card.title}</span>
              <p>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function RoleSelectionPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div className="page-shell auth-shell">
      <div className="panel form-panel large-panel">
        <div className="panel-header">
          <span className="eyebrow">choose your path</span>
          <h2>How do you want to use EverCycle?</h2>
        </div>

        <div className="choice-grid stacked-choice-grid">
          <button className="choice-card role-card" onClick={() => onNavigate('/signup')}>
            <div className="role-icon"><Heart size={18} /></div>
            <div>
              <strong>Track my cycle</strong>
              <span>Monitor symptoms, predictions, and supportive routines.</span>
            </div>
          </button>

          <button className="choice-card role-card" onClick={() => onNavigate('/partner')}>
            <div className="role-icon"><Users size={18} /></div>
            <div>
              <strong>I&apos;m a partner</strong>
              <span>Learn what is shared with consent and support respectfully.</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

function LoginPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const { setSession } = useAuthStore()
  const [email, setEmail] = useState('hello@evercycle.com')
  const [password, setPassword] = useState('password123')

  const handleLogin = () => {
    setSession({ userId: 'demo-user', email, isAuthenticated: true })
    onNavigate('/dashboard')
  }

  return (
    <div className="page-shell auth-shell">
      <div className="panel form-panel large-panel">
        <div className="panel-header">
          <span className="eyebrow">access</span>
          <h2>Welcome back</h2>
        </div>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <button className="primary-button" onClick={handleLogin}>
          Log in
        </button>
        <p className="muted-link">
          Need an account? <button onClick={() => onNavigate('/signup')}>Create one</button>
        </p>
      </div>
    </div>
  )
}

function SignupPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const { setSession } = useAuthStore()

  const handleCreate = () => {
    setSession({ userId: 'demo-user', email: 'hello@evercycle.com', isAuthenticated: true })
    onNavigate('/onboarding')
  }

  return (
    <div className="page-shell auth-shell">
      <div className="panel form-panel large-panel">
        <span className="eyebrow">join</span>
        <h2>Create your account</h2>
        <label>
          Full name
          <input defaultValue="Avery Rivers" />
        </label>
        <label>
          Email
          <input defaultValue="hello@evercycle.com" />
        </label>
        <label>
          Password
          <input type="password" defaultValue="password123" />
        </label>
        <button className="primary-button" onClick={handleCreate}>
          Create account
        </button>
      </div>
    </div>
  )
}

function OnboardingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const { setCycle } = useCycleStore()
  const { setSession } = useAuthStore()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    lastPeriodStart: '2026-08-10',
    averageCycleLength: 29,
    periodLength: 5,
    trackSymptoms: true,
    connectPartner: true,
  })

  const stepCopy = [
    'When was the first day of your last period?',
    'How long is your typical cycle?',
    'How long does your period usually last?',
    'Would you like to track symptoms?',
    'Would you like to connect a partner?',
  ]

  const handleNext = () => {
    if (step < stepCopy.length) {
      setStep(step + 1)
      return
    }

    const prediction = calculateCyclePrediction({
      lastPeriodStart: form.lastPeriodStart,
      averageCycleLength: form.averageCycleLength,
      periodLength: form.periodLength,
    })

    setCycle({
      userId: 'demo-user',
      lastPeriodStart: form.lastPeriodStart,
      averageCycleLength: form.averageCycleLength,
      periodLength: form.periodLength,
      prediction,
      lastUpdated: new Date().toISOString(),
    })

    setSession({ userId: 'demo-user', email: 'hello@evercycle.com', isAuthenticated: true })
    onNavigate('/dashboard')
  }

  return (
    <div className="page-shell onboarding-shell">
      <div className="panel form-panel wide-panel">
        <div className="panel-header stack-header">
          <span className="eyebrow">setup</span>
          <h2>Tell us about your cycle</h2>
          <div className="progress-bar">
            <span style={{ width: `${(step / stepCopy.length) * 100}%` }} />
          </div>
        </div>

        <div className="onboarding-step">
          <p className="step-label">Step {step} of {stepCopy.length}</p>
          <h3>{stepCopy[step - 1]}</h3>

          {step === 1 && (
            <label>
              Start date
              <input
                type="date"
                value={form.lastPeriodStart}
                onChange={(event) => setForm({ ...form, lastPeriodStart: event.target.value })}
              />
            </label>
          )}

          {step === 2 && (
            <label>
              Typical cycle length (days)
              <input
                type="number"
                min={21}
                max={40}
                value={form.averageCycleLength}
                onChange={(event) => setForm({ ...form, averageCycleLength: Number(event.target.value) })}
              />
            </label>
          )}

          {step === 3 && (
            <label>
              Period length (days)
              <input
                type="number"
                min={2}
                max={10}
                value={form.periodLength}
                onChange={(event) => setForm({ ...form, periodLength: Number(event.target.value) })}
              />
            </label>
          )}

          {step === 4 && (
            <div className="choice-grid">
              <button
                className={form.trackSymptoms ? 'choice-card selected' : 'choice-card'}
                onClick={() => setForm({ ...form, trackSymptoms: true })}
              >
                <Sparkles size={18} />
                Yes, track symptoms
              </button>
              <button
                className={!form.trackSymptoms ? 'choice-card selected' : 'choice-card'}
                onClick={() => setForm({ ...form, trackSymptoms: false })}
              >
                <Shield size={18} />
                Not right now
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="choice-grid">
              <button
                className={form.connectPartner ? 'choice-card selected' : 'choice-card'}
                onClick={() => setForm({ ...form, connectPartner: true })}
              >
                <Users size={18} />
                Connect a partner
              </button>
              <button
                className={!form.connectPartner ? 'choice-card selected' : 'choice-card'}
                onClick={() => setForm({ ...form, connectPartner: false })}
              >
                <UserRound size={18} />
                Keep it private for now
              </button>
            </div>
          )}

          <div className="form-actions">
            <button className="secondary-button" onClick={() => setStep(Math.max(1, step - 1))}>
              Back
            </button>
            <button className="primary-button" onClick={handleNext}>
              {step === stepCopy.length ? 'Finish setup' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const { cycle } = useCycleStore()
  const data = cycle ?? cycleData
  const prediction = data.prediction
  const phaseDetails = phaseContent[prediction.currentPhase as CyclePhase]
  const [logs, setLogs] = useState<DailyLog[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const raw = window.localStorage.getItem('evercycle-daily-logs')
      const parsed = raw ? (JSON.parse(raw) as DailyLog[]) : []
      setLogs(parsed)
    } catch {
      setLogs([])
    }
  }, [])

  const average = (values: Array<number | null | undefined>) => {
    const valid = values.filter((value): value is number => typeof value === 'number' && Number.isFinite(value))
    if (!valid.length) return 0
    return valid.reduce((total, value) => total + value, 0) / valid.length
  }

  const analytics = {
    avgMood: average(logs.map((log) => log.mood)),
    avgEnergy: average(logs.map((log) => log.energy)),
    avgSleep: average(logs.map((log) => log.sleep)),
    symptomCount: logs.reduce((total, log) => total + (log.symptoms?.length ?? 0), 0),
  }

  const highlightCards = [
    { label: 'Cycle day', value: String(prediction.currentCycleDay) },
    { label: 'Estimated next period', value: prediction.estimatedNextPeriod },
    { label: 'Estimated ovulation', value: prediction.estimatedOvulation },
    { label: 'Shared fertility window', value: `${prediction.estimatedFertileWindow.start} → ${prediction.estimatedFertileWindow.end}` },
  ]

  const analyticsBars = [
    { label: 'Mood', value: clamp(Math.round((analytics.avgMood / 5) * 100), 0, 100) },
    { label: 'Energy', value: clamp(Math.round((analytics.avgEnergy / 5) * 100), 0, 100) },
    { label: 'Sleep', value: clamp(Math.round((analytics.avgSleep / 10) * 100), 0, 100) },
  ]

  const phaseHeatmap = Array.from({ length: 28 }, (_, index) => {
    const day = index + 1
    let phase: CyclePhase = 'MENSTRUAL'

    if (day > 5 && day <= 13) phase = 'FOLLICULAR'
    else if (day > 13 && day <= 17) phase = 'OVULATION'
    else if (day > 17) phase = 'LUTEAL'

    return { day, phase }
  })

  const timelineEntries = logs.slice(0, 6).map((entry) => {
    const symptomList = entry.symptoms?.filter(Boolean) ?? []
    const summaryText = entry.notes?.trim() || (symptomList.length ? symptomList[0] : 'Daily check-in')
    const detailLabel = entry.notes ? 'Private note' : symptomList.length ? 'Symptom pattern' : 'Daily log'

    return {
      ...entry,
      summaryText,
      detailLabel,
      signalCount: symptomList.length,
    }
  })

  return (
    <div className="page-shell dashboard-shell">
      <div className="dashboard-topbar panel">
        <div>
          <span className="eyebrow">current phase</span>
          <h2>{phaseDetails.title}</h2>
        </div>
        <button className="secondary-button" onClick={() => onNavigate('/track')}>
          Log today
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="panel dashboard-scene">
          <CycleWorld phase={prediction.currentPhase as CyclePhase} />
        </div>

        <div className="info-stack">
          {highlightCards.map((item) => (
            <div key={item.label} className="panel mini-panel">
              <span className="eyebrow">{item.label}</span>
              <h3>{item.value}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="panel analytics-panel">
        <div className="panel-header compact-header">
          <span className="eyebrow">symptom analytics</span>
          <h3>Recent patterns</h3>
        </div>

        <div className="analytics-kpis">
          <div className="kpi-card">
            <span>Avg mood</span>
            <strong>{analytics.avgMood ? analytics.avgMood.toFixed(1) : '—'}</strong>
          </div>
          <div className="kpi-card">
            <span>Avg energy</span>
            <strong>{analytics.avgEnergy ? analytics.avgEnergy.toFixed(1) : '—'}</strong>
          </div>
          <div className="kpi-card">
            <span>Avg sleep</span>
            <strong>{analytics.avgSleep ? analytics.avgSleep.toFixed(1) : '—'}</strong>
          </div>
          <div className="kpi-card">
            <span>Symptoms logged</span>
            <strong>{analytics.symptomCount}</strong>
          </div>
        </div>

        <div className="analytics-bars">
          {analyticsBars.map((item) => (
            <div key={item.label} className="bar-row">
              <span>{item.label}</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${item.value}%` }} />
              </div>
              <strong>{item.value}%</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="panel heatmap-panel">
        <div className="panel-header compact-header">
          <span className="eyebrow">phase heatmap</span>
          <h3>Current cycle rhythm</h3>
        </div>

        <div className="heatmap-grid" aria-label="cycle phase heatmap">
          {phaseHeatmap.map((cell) => (
            <div key={cell.day} className={`heatmap-tile ${cell.phase.toLowerCase()}`} title={`${cell.phase} • Day ${cell.day}`}>
              {cell.day}
            </div>
          ))}
        </div>
      </div>

      <div className="panel insights-panel">
        <div>
          <span className="eyebrow">biology</span>
          <h3>{phaseDetails.summary}</h3>
        </div>
        <div>
          <span className="eyebrow">support</span>
          <p>{phaseDetails.support}</p>
        </div>
      </div>

      <div className="panel history-panel">
        <div className="panel-header compact-header">
          <span className="eyebrow">history</span>
          <h3>Recent notes & symptoms</h3>
        </div>

        <div className="timeline-list">
          {timelineEntries.length ? (
            timelineEntries.map((entry) => (
              <div key={entry.id} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-topline">
                    <strong>{new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</strong>
                    <span>{entry.detailLabel}</span>
                  </div>
                  <p>{entry.summaryText}</p>
                  {entry.symptoms?.length ? (
                    <div className="timeline-meta">
                      <span>{entry.signalCount} signals</span>
                      <span>{entry.symptoms.join(', ')}</span>
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <div className="timeline-item empty-state">
              <div className="timeline-dot" />
              <div>
                <strong>No entries yet</strong>
                <p>Start tracking your symptoms to build a personal rhythm history.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="guidance-grid">
        <div className="panel guidance-card">
          <span className="eyebrow">food to focus on</span>
          <ul>
            {phaseDetails.nutrition.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="panel guidance-card">
          <span className="eyebrow">behavioral shifts</span>
          <ul>
            {phaseDetails.behaviors.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="panel guidance-card wide-card">
          <span className="eyebrow">if she feels agitated</span>
          <p>{phaseDetails.agitationNote}</p>
        </div>
      </div>
    </div>
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function TrackingPage() {
  const [form, setForm] = useState({
    flow: '',
    cramps: '',
    mood: '',
    energy: '',
    sleep: '',
    appetite: '',
    symptoms: 'bloating',
    notes: '',
  })

  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['bloating'])

  const handleSelectSymptom = (tag: string) => {
    setSelectedSymptoms((current) => {
      const next = current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
      setForm((previous) => ({ ...previous, symptoms: next.join(', ') }))
      return next
    })
  }

  const handleSave = () => {
    const payload: DailyLog = {
      id: `log-${Date.now()}`,
      userId: 'demo-user',
      date: new Date().toISOString(),
      flow: form.flow ? Number(form.flow) : null,
      cramps: form.cramps ? Number(form.cramps) : null,
      mood: form.mood ? Number(form.mood) : null,
      energy: form.energy ? Number(form.energy) : null,
      sleep: form.sleep ? Number(form.sleep) : null,
      appetite: form.appetite ? Number(form.appetite) : null,
      symptoms: selectedSymptoms,
      notes: form.notes || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const key = 'evercycle-daily-logs'
    const existing = typeof window !== 'undefined' ? JSON.parse(window.localStorage.getItem(key) ?? '[]') as DailyLog[] : []
    const next = [payload, ...existing].slice(0, 30)

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, JSON.stringify(next))
    }

    setForm((previous) => ({ ...previous, notes: '', symptoms: selectedSymptoms.join(', ') }))
  }

  return (
    <div className="page-shell tracking-shell">
      <div className="panel form-panel">
        <div className="panel-header">
          <span className="eyebrow">daily check-in</span>
          <h2>Log today</h2>
        </div>

        <div className="metrics-grid">
          {[
            ['flow', 'Flow'],
            ['cramps', 'Cramps'],
            ['mood', 'Mood'],
            ['energy', 'Energy'],
            ['sleep', 'Sleep'],
            ['appetite', 'Appetite'],
          ].map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                value={form[key as keyof typeof form]}
                onChange={(event) => setForm((previous) => ({ ...previous, [key]: event.target.value }))}
                placeholder="Optional"
              />
            </label>
          ))}
        </div>

        <label>
          Symptoms
          <input value={form.symptoms} onChange={(event) => setForm((previous) => ({ ...previous, symptoms: event.target.value }))} placeholder="Headache, bloating, breast tenderness" />
        </label>

        <div className="symptom-tags" aria-label="symptom quick list">
          {['fatigued', 'crampy', 'agitated', 'bloated', 'sleepy', 'focused'].map((tag) => (
            <button
              key={tag}
              type="button"
              className={selectedSymptoms.includes(tag) ? 'info-pill active' : 'info-pill'}
              onClick={() => handleSelectSymptom(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <label>
          Private notes
          <textarea value={form.notes} onChange={(event) => setForm((previous) => ({ ...previous, notes: event.target.value }))} placeholder="Private notes stay private by default." rows={4} />
        </label>
        <button className="primary-button" onClick={handleSave}>Save daily log</button>
      </div>
    </div>
  )
}

function PartnerPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div className="page-shell partner-shell">
      <div className="panel form-panel">
        <div className="panel-header">
          <span className="eyebrow">partner access</span>
          <h2>Share with a partner</h2>
        </div>
        <p className="info-copy">Generate a secure invite, share a pairing code, and approve a connection before any information is revealed.</p>
        <div className="pairing-box">
          <span>Pairing code</span>
          <strong>EVER-2047</strong>
        </div>
        <button className="primary-button" onClick={() => onNavigate('/partner/dashboard')}>
          Continue to partner dashboard
        </button>
      </div>
    </div>
  )
}

function PartnerDashboardPage() {
  const [preferences, setPreferences] = useState<Record<string, boolean>>({
    shareCurrentPhase: true,
    shareCycleDay: true,
    shareEstimatedPeriod: true,
    shareEstimatedFertileWindow: true,
    shareSymptoms: false,
    shareMood: false,
    shareSupportReminders: true,
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const raw = window.localStorage.getItem('evercycle-sharing-preferences')
    if (raw) {
      try {
        setPreferences(JSON.parse(raw) as Record<string, boolean>)
      } catch {
        // ignore malformed stored data
      }
    }
  }, [])

  const sharedItems = [
    { label: 'Current phase', enabled: preferences.shareCurrentPhase },
    { label: 'Cycle day', enabled: preferences.shareCycleDay },
    { label: 'Estimated fertile window', enabled: preferences.shareEstimatedFertileWindow },
    { label: 'Support reminders', enabled: preferences.shareSupportReminders },
  ]

  const restrictedItems = [
    { label: 'Private notes', enabled: false },
    { label: 'Full symptom journal', enabled: false },
    { label: 'Mood data', enabled: preferences.shareMood },
  ]

  return (
    <div className="page-shell">
      <div className="panel dashboard-panel">
        <div className="panel-header">
          <span className="eyebrow">shared information</span>
          <h2>Current shared phase</h2>
        </div>

        <div className="shared-phase-card">
          <div>
            <span>Phase</span>
            <strong>Luteal</strong>
          </div>
          <div>
            <span>Cycle day</span>
            <strong>23</strong>
          </div>
        </div>

        <div className="partner-notes">
          <h3>What this means</h3>
          <p>Experiences vary. Ask what kind of support your partner would prefer, and keep check-ins respectful and open.</p>
          <ul>
            <li>Offer rest or flexibility when useful.</li>
            <li>Ask before making assumptions.</li>
            <li>Notice changes without interpreting them as personal.</li>
          </ul>
        </div>

        <div className="consent-grid">
          <div className="panel guidance-card">
            <span className="eyebrow">currently shared</span>
            <ul>
              {sharedItems.map((item) => (
                <li key={item.label} className={item.enabled ? 'status-row enabled' : 'status-row muted'}>
                  <span>{item.label}</span>
                  <em>{item.enabled ? 'Shared' : 'Off'}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel guidance-card">
            <span className="eyebrow">not shared</span>
            <ul>
              {restrictedItems.map((item) => (
                <li key={item.label} className={item.enabled ? 'status-row enabled' : 'status-row muted'}>
                  <span>{item.label}</span>
                  <em>{item.enabled ? 'Visible' : 'Private'}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function LearnPage() {
  const phaseOrder: CyclePhase[] = ['MENSTRUAL', 'FOLLICULAR', 'OVULATION', 'LUTEAL']
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase>('OVULATION')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSelectedPhase((current) => {
        const currentIndex = phaseOrder.indexOf(current)
        return phaseOrder[(currentIndex + 1) % phaseOrder.length]
      })
    }, 3200)

    return () => window.clearInterval(timer)
  }, [phaseOrder])

  const topics: Array<{ title: string; text: string; phase: CyclePhase; narrative: string }> = [
    {
      title: 'Uterus',
      phase: 'FOLLICULAR',
      text: 'The endometrium thickens and sheds in a recurring cycle shaped by hormones.',
      narrative: 'The lining is rebuilding, and the body is gradually returning to a higher-energy state.',
    },
    {
      title: 'Ovaries',
      phase: 'OVULATION',
      text: 'Ovarian follicles mature and one becomes dominant during the cycle.',
      narrative: 'A dominant follicle produces the signal that opens the fertile window and leads to release.',
    },
    {
      title: 'Ovulation',
      phase: 'LUTEAL',
      text: 'A mature follicle releases an egg, creating the fertile window.',
      narrative: 'The release marks a biological transition from growth to preparation for the next cycle.',
    },
  ]

  const phaseStory = {
    MENSTRUAL: {
      headline: 'Reset and recovery',
      focus: 'Hormones ease off and the lining clears; the body leans toward rest and repair.',
      signals: ['Lower energy', 'More rest', 'Gentle movement'],
    },
    FOLLICULAR: {
      headline: 'Build-up and renewal',
      focus: 'The lining regrows while energy and curiosity return; this is a rebirth phase.',
      signals: ['Higher drive', 'Mental clarity', 'Creative momentum'],
    },
    OVULATION: {
      headline: 'Peak signal and release',
      focus: 'One follicle dominates and the fertility window opens, creating a distinct biological peak.',
      signals: ['Fertility window', 'Social energy', 'Peak hormonal signal'],
    },
    LUTEAL: {
      headline: 'Prepare and protect',
      focus: 'The body transitions into a more inward, stabilizing rhythm as it prepares for the next cycle.',
      signals: ['More introspection', 'Possible tension', 'Supportive routines'],
    },
  } as const

  const narrative = phaseStory[selectedPhase]

  const cycleNarrative = {
    MENSTRUAL: 'A quiet reset: tissue clears, energy drops, and the body asks for gentleness.',
    FOLLICULAR: 'Renewal begins: the lining rebuilds and momentum returns with a fresh sense of traction.',
    OVULATION: 'The peak arrives: one follicle dominates and the body opens its fertile window.',
    LUTEAL: 'The body prepares inward: focus shifts toward steadiness, protection, and connection.',
  }

  return (
    <div className="page-shell">
      <div className="panel learning-panel">
        <div className="panel-header">
          <span className="eyebrow">education</span>
          <h2>Explore the biological world</h2>
        </div>

        <div className="phase-switcher" aria-label="phase selector">
          {phaseOrder.map((phase) => (
            <button
              key={phase}
              type="button"
              className={selectedPhase === phase ? 'phase-pill active' : 'phase-pill'}
              onClick={() => setSelectedPhase(phase)}
            >
              {phase.toLowerCase()}
            </button>
          ))}
        </div>

        <div className="story-banner panel full-cycle-banner">
          <div>
            <span className="eyebrow">story arc</span>
            <h3>{phaseContent[selectedPhase].title}</h3>
          </div>
          <div className="story-banner-copy">
            <p>{phaseContent[selectedPhase].summary}</p>
            <strong>{narrative.headline}</strong>
          </div>
        </div>

        <div className="story-callouts">
          <div className="narrative-card panel">
            <span className="eyebrow">phase focus</span>
            <p>{narrative.focus}</p>
          </div>
          <div className="narrative-card panel">
            <span className="eyebrow">what to notice</span>
            <ul>
              {narrative.signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="narrative-overlay panel">
          <span className="eyebrow">cycle narrative</span>
          <p>{cycleNarrative[selectedPhase]}</p>
        </div>

        <CycleWorld phase={selectedPhase} educational />

        <div className="story-arc">
          {['signal', 'growth', 'release', 'reset'].map((step, index) => (
            <div key={step} className={selectedPhase === ['MENSTRUAL', 'FOLLICULAR', 'OVULATION', 'LUTEAL'][index] ? 'story-step active' : 'story-step'}>
              <span>{index + 1}</span>
              <small>{step}</small>
            </div>
          ))}
        </div>

        <div className="learning-grid education-cards">
          {topics.map((item) => (
            <button key={item.title} type="button" className="panel guidance-card topic-card" onClick={() => setSelectedPhase(item.phase)}>
              <span className="eyebrow">{item.title}</span>
              <p>{item.text}</p>
              <small>{item.narrative}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function PrivacyPage() {
  const defaultPreferences = {
    shareCurrentPhase: true,
    shareCycleDay: true,
    shareEstimatedPeriod: true,
    shareEstimatedFertileWindow: true,
    shareSymptoms: false,
    shareMood: false,
    shareSupportReminders: true,
  }

  const [preferences, setPreferences] = useState<Record<string, boolean>>(defaultPreferences)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const raw = window.localStorage.getItem('evercycle-sharing-preferences')
    if (!raw) {
      window.localStorage.setItem('evercycle-sharing-preferences', JSON.stringify(defaultPreferences))
      return
    }

    try {
      setPreferences(JSON.parse(raw) as Record<string, boolean>)
    } catch {
      setPreferences(defaultPreferences)
    }
  }, [])

  const handleToggle = (key: string) => {
    const next = { ...preferences, [key]: !preferences[key] }
    setPreferences(next)

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('evercycle-sharing-preferences', JSON.stringify(next))
    }
  }

  const toggles = [
    ['shareCurrentPhase', 'Share current phase'],
    ['shareCycleDay', 'Share cycle day'],
    ['shareEstimatedPeriod', 'Share estimated period'],
    ['shareEstimatedFertileWindow', 'Share estimated fertile window'],
    ['shareSymptoms', 'Share symptoms'],
    ['shareMood', 'Share mood'],
    ['shareSupportReminders', 'Share support reminders'],
  ]

  return (
    <div className="page-shell">
      <div className="panel form-panel">
        <div className="panel-header">
          <span className="eyebrow">privacy</span>
          <h2>What you share</h2>
        </div>
        <div className="toggle-list">
          {toggles.map(([key, label]) => (
            <label key={key} className="toggle-row">
              <span>{label}</span>
              <input type="checkbox" checked={Boolean(preferences[key])} onChange={() => handleToggle(key)} />
            </label>
          ))}
        </div>
        <p className="privacy-note">Private notes are never shared. Everything is off by default unless you intentionally enable it.</p>
      </div>
    </div>
  )
}

function AppShell({
  path,
  onNavigate,
}: {
  path: string
  onNavigate: (route: string) => void
}) {
  const { session } = useAuthStore()
  const isAuthenticated = Boolean(session?.isAuthenticated)

  const navItems = useMemo(
    () => [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Track', path: '/track' },
      { label: 'Partner', path: '/partner' },
      { label: 'Learn', path: '/learn' },
      { label: 'Privacy', path: '/privacy' },
    ],
    [],
  )

  const renderRoute = () => {
    const protectedRoutes = ['/dashboard', '/track', '/partner', '/partner/dashboard', '/privacy']
    const requiresAuth = protectedRoutes.includes(path)

    if (requiresAuth && !isAuthenticated) {
      return <LoginPage onNavigate={onNavigate} />
    }

    if (path === '/') return <LandingPage onNavigate={onNavigate} />
    if (path === '/role') return <RoleSelectionPage onNavigate={onNavigate} />
    if (path === '/login') return <LoginPage onNavigate={onNavigate} />
    if (path === '/signup') return <SignupPage onNavigate={onNavigate} />
    if (path === '/onboarding') return <OnboardingPage onNavigate={onNavigate} />
    if (path === '/dashboard') return <DashboardPage onNavigate={onNavigate} />
    if (path === '/track') return <TrackingPage />
    if (path === '/partner') return <PartnerPage onNavigate={onNavigate} />
    if (path === '/partner/dashboard') return <PartnerDashboardPage />
    if (path === '/learn') return <LearnPage />
    if (path === '/privacy') return <PrivacyPage />
    return <LandingPage onNavigate={onNavigate} />
  }

  return (
    <div className="app-frame">
      <header className="topbar">
        <button className="brand" onClick={() => onNavigate('/')}>
          <Heart size={18} />
          EverCycle
        </button>

        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={path === item.path ? 'nav-item active' : 'nav-item'}
              onClick={() => onNavigate(item.path)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          {!isAuthenticated ? (
            <>
              <button className="nav-button" onClick={() => onNavigate('/login')}>
                Log in
              </button>
              <button className="primary-button" onClick={() => onNavigate('/signup')}>
                Sign up
              </button>
            </>
          ) : (
            <button
              className="nav-button"
              onClick={() => {
                const { setSession } = useAuthStore()
                setSession(null)
                onNavigate('/')
              }}
            >
              Log out
            </button>
          )}
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.main key={path} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
          {renderRoute()}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}

export function AppRouter() {
  const [path, setPath] = useState(window.location.pathname || '/')

  useEffect(() => {
    const onLocationChange = () => setPath(window.location.pathname || '/')
    window.addEventListener('popstate', onLocationChange)
    return () => window.removeEventListener('popstate', onLocationChange)
  }, [])

  const onNavigate = (nextPath: string) => {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  return <AppShell path={path} onNavigate={onNavigate} />
}
