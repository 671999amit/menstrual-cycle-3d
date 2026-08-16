import type { CyclePhase } from '../types'

export const phaseContent: Record<
  CyclePhase,
  {
    title: string
    summary: string
    support: string
    focus: string
    nutrition: string[]
    behaviors: string[]
    agitationNote: string
  }
> = {
  MENSTRUAL: {
    title: 'Menstrual phase',
    summary: 'The uterine lining is shedding, and the body is in a rest-and-renew cycle.',
    support: 'Rest and low-pressure days can help. Keep hydration and warm comfort nearby.',
    focus: 'Blood flow, recovery, and gentle support',
    nutrition: ['iron-rich spinach', 'lentils', 'berries', 'oatmeal', 'salmon', 'warm soups'],
    behaviors: ['Rest more deeply than usual', 'Keep caffeine moderate', 'Warm baths or heating pads', 'Hydrate consistently'],
    agitationNote: 'If you feel agitated, reduce overstimulation and prioritize calm routines, gentle movement, and iron-rich meals.',
  },
  FOLLICULAR: {
    title: 'Follicular phase',
    summary: 'Follicles develop and the body begins to build toward ovulation.',
    support: 'This phase often supports energy for planning, movement, and focused routines.',
    focus: 'Growth, optimism, and building strength',
    nutrition: ['Greek yogurt', 'avocado', 'quinoa', 'eggs', 'lean protein', 'fresh fruit'],
    behaviors: ['Increase movement gently', 'Focus on a fresh start routine', 'Try lighter social scheduling', 'Prioritize protein and hydration'],
    agitationNote: 'If anxiety or irritability rises, structure tasks into smaller blocks and reduce decision fatigue.',
  },
  OVULATION: {
    title: 'Ovulation',
    summary: 'A dominant follicle releases an egg during the fertile window.',
    support: 'Support can look like checking in about plans, preferences, and comfort.',
    focus: 'Fertility window and biological timing',
    nutrition: ['leafy greens', 'nuts', 'seeds', 'citrus fruit', 'whole grains', 'balanced meals'],
    behaviors: ['Keep plans realistic and flexible', 'Avoid overstretching your schedule', 'Check in with your partner about plans', 'Take breaks if social energy spikes'],
    agitationNote: 'If you feel more agitated or intense, slow down, reduce overstimulation, and lean into steadier routines.',
  },
  LUTEAL: {
    title: 'Luteal phase',
    summary: 'The body prepares for a possible pregnancy and shifts toward the next cycle.',
    support: 'Practices that feel grounding can be especially supportive during this phase.',
    focus: 'Support, stability, and preparation',
    nutrition: ['complex carbs', 'sweet potato', 'chickpeas', 'dark chocolate', 'cruciferous vegetables', 'magnesium-rich foods'],
    behaviors: ['Plan recovery time', 'Reduce intense late-night stimulation', 'Prioritize sleep and predictable meals', 'Use grounding rituals when stress builds'],
    agitationNote: 'If you feel more agitated, avoid overloading your calendar, keep meals stable, and choose lower-stimulation evenings.',
  },
}
