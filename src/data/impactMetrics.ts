export interface ImpactMetric {
  label: string
  value: number
  unit: string
  prefix?: string
  description: string
  color: 'cyan' | 'amber' | 'emerald' | 'violet'
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    label: 'Cost Reduction',
    value: 40,
    unit: '%',
    description: 'Reduction in BA/PO labor costs through AI automation of repetitive documentation and analysis',
    color: 'amber',
  },
  {
    label: 'Faster Delivery',
    value: 3,
    unit: 'x',
    description: 'Requirement cycle time reduced from days to hours with AI-accelerated elicitation and documentation',
    color: 'cyan',
  },
  {
    label: 'Defect Reduction',
    value: 60,
    unit: '%',
    description: 'Fewer defects from ambiguous requirements detected early by AI analysis before development begins',
    color: 'emerald',
  },
  {
    label: 'Sprint Predictability',
    value: 85,
    unit: '%',
    description: 'Sprint commitment accuracy improvement with AI-driven story point estimation and capacity planning',
    color: 'violet',
  },
]

export const PRODUCTIVITY_DATA = [
  { phase: 'Requirements', human: 100, aiAssisted: 35, label: 'Req. Gathering' },
  { phase: 'Analysis', human: 100, aiAssisted: 25, label: 'Analysis & Docs' },
  { phase: 'Estimation', human: 100, aiAssisted: 40, label: 'Story Estimation' },
  { phase: 'Planning', human: 100, aiAssisted: 30, label: 'Sprint Planning' },
  { phase: 'Review', human: 100, aiAssisted: 50, label: 'Review & Sign-off' },
]

export const QUALITY_DATA = [
  { month: 'Before AI', ambiguities: 42, rework: 38, defects: 29 },
  { month: 'Month 1', ambiguities: 30, rework: 28, defects: 22 },
  { month: 'Month 2', ambiguities: 18, rework: 18, defects: 16 },
  { month: 'Month 3', ambiguities: 10, rework: 12, defects: 11 },
  { month: 'Month 4+', ambiguities: 6, rework: 8, defects: 8 },
]
