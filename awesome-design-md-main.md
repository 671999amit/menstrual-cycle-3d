# EverCycle — Product Design Direction

## Product goal
EverCycle is a premium 3D menstrual-cycle education, tracking, and partner-support platform designed around one principle: the cycle engine is authoritative, and the UI simply reflects it.

The app is not a static landing page. It is a real product experience with:
- cycle tracking
- phase-aware health guidance
- partner sharing with consent
- educational 3D world exploration
- privacy by default

## Core user journey
1. Landing page
2. Choose one of:
   - Track my cycle
   - I’m a partner
   - Explore the cycle
3. Authentication
4. Onboarding
5. Enter real cycle data
6. Cycle engine calculates current state
7. Dashboard shows current phase and predictions
8. 3D world visualizes the phase
9. Daily tracking and symptom logging
10. Partner connection and consented sharing
11. Education and support tools

## Product architecture

### 1. Database model
- profiles
- cycles
- period_entries
- daily_logs
- symptoms
- partner_connections
- sharing_preferences
- notifications

### 2. Service layer
The app should interact through services rather than direct data manipulation:
- cycleService
- partnerService
- sharingService
- profileService
- notificationService

### 3. Business logic
The cycle engine computes:
- currentCycleDay
- currentPhase
- estimatedNextPeriod
- estimatedOvulation
- estimatedFertileWindow

These values must be calculated centrally and fed into the UI, 3D world, and partner dashboard. No feature should decide phase independently.

## Four phases
- Menstrual
- Follicular
- Ovulation
- Luteal

Everything is driven by actual dates, not static assumptions.

## Phase-based guidance

### Menstrual
Food focus:
- iron-rich spinach
- lentils
- berries
- oatmeal
- salmon
- warm soups

Behavioral shifts:
- rest more deeply than usual
- keep caffeine moderate
- use a heating pad or warm bath
- hydrate consistently

If agitated:
- reduce overstimulation
- keep routines calm
- prioritize gentle nourishment

### Follicular
Food focus:
- Greek yogurt
- avocado
- quinoa
- eggs
- lean protein
- fresh fruit

Behavioral shifts:
- start new routines
- increase movement gently
- keep planning realistic
- prioritize protein and hydration

If agitated:
- lower decision fatigue
- break large tasks into smaller steps
- reduce overscheduling

### Ovulation
Food focus:
- leafy greens
- nuts
- seeds
- citrus fruit
- whole grains
- balanced meals

Behavioral shifts:
- remain flexible with plans
- respect social energy shifts
- keep check-ins calm and explicit
- avoid overscheduling

If agitated:
- slow down
- lower stimulation
- rely on predictable routines

### Luteal
Food focus:
- complex carbs
- sweet potato
- chickpeas
- dark chocolate
- cruciferous vegetables
- magnesium-rich foods

Behavioral shifts:
- plan recovery time
- reduce intense late-night stimulation
- prioritize sleep and stable meals
- use grounding rituals

If agitated:
- avoid overloading calendar
- eat regular meals
- keep evenings calmer and lower-stimulation

## Partner support design
The app should explicitly separate:
- tracker experience
- partner experience
- sharing preferences

The partner must only see what was intentionally shared.

Core rules:
- private notes are never shared
- everything is off by default
- consent is required
- support language must be respectful and non-stereotyped

Good partner language:
- Ask what kind of support feels helpful.
- Check in about pace and sensory comfort.
- Respect that experiences vary.

Avoid stereotyping language:
- no “she will be emotional”
- no “this means she is moody”
- no assumptions based on mood or personality

## UX and visual direction
- premium typography
- strong hierarchy
- warm natural palette
- soft shadows
- generous spacing
- subtle motion
- clean, grounded product aesthetic
- not neon or over-glossed
- not AI template look

## 3D world concept
The 3D environment communicates biology, not random decoration.
Each object should reinforce:
- uterus
- ovaries
- follicles
- egg
- endometrium
- cycle flow
- phase transitions

The same core 3D assets should be reused across:
- landing page
- dashboard
- education

## Accessibility and product quality
- HTML text alongside 3D scene
- keyboard-friendly controls
- readable contrast
- reduced motion support
- responsive layouts for desktop/tablet/mobile
- no critical information dependent only on 3D visual treatment

## Success criteria
The product feels like a premium 2026 health/wellness startup when:
- cycle predictions feel real and data-driven
- the 3D scenes communicate biological truth
- partner sharing is respectful and explicit
- daily tracking is fast
- the guidance is useful without being judgmental
- the application feels coherent end-to-end

## Implementation posture
This project should evolve through:
- real state management
- data services
- domain logic
- UI and 3D rendering
- privacy and consent-aware partner flows

The cycle engine remains the brain of the application.
