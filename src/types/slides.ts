export type SlideId =
  | 'context'
  | 'vision'
  | 'capability'
  | 'client-focus'
  | 'ba-demo'
  | 'po-demo'
  | 'operating-model'
  | 'impact'
  | 'scalability'
  | 'closing'

export interface SlideConfig {
  id: SlideId
  index: number
  title: string
  subtitle: string
  hasLiveDemo: boolean
  accentColor: 'cyan' | 'amber' | 'emerald' | 'violet'
}

export type NavDirection = 'forward' | 'backward'
