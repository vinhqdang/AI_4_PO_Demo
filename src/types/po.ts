export type Priority = 'must' | 'should' | 'could' | 'wont'

export interface BacklogItem {
  id: string
  title: string
  description: string
  estimatedPoints: number
  currentPriority?: Priority
  aiRationale?: string
  tags: string[]
}

export interface SprintSlot {
  item: BacklogItem
  assignedPoints: number
}

export interface SprintPlan {
  sprintGoal: string
  capacity: number
  slots: SprintSlot[]
  totalPoints: number
  excludedItems: BacklogItem[]
  keyRisks: string[]
}

export interface POStreamState {
  phase: 'idle' | 'prioritizing' | 'planning' | 'complete' | 'error'
  prioritizedItems: BacklogItem[]
  sprintPlan: SprintPlan | null
  error?: string
}
