export interface UserStory {
  id: string
  role: string
  goal: string
  benefit: string
  acceptanceCriteria: string[]
  priority: 'must' | 'should' | 'could'
  storyPoints: number
}

export interface AnalysisResult {
  ambiguities: string[]
  assumptions: string[]
  clarifyingQuestions: string[]
  userStories: UserStory[]
  nonFunctionalRequirements: string[]
  riskFlags: string[]
}

export interface BAStreamState {
  phase: 'idle' | 'analyzing' | 'generating' | 'complete' | 'error'
  analysisText: string
  stories: UserStory[]
  nfrs: string[]
  error?: string
}
