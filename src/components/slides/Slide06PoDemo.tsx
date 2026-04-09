import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RotateCcw, AlertCircle } from 'lucide-react'
import { useClaudeStream } from '../../hooks/useClaudeStream'
import { SAMPLE_BACKLOG, PO_SYSTEM_PROMPT } from '../../data/sampleBacklog'
import type { BacklogItem, Priority } from '../../types/po'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'

const PRIORITY_CONFIG = {
  must: { label: 'Must Have', color: 'emerald' as const, border: 'border-emerald-500/30', bg: 'bg-emerald-500/8' },
  should: { label: 'Should Have', color: 'cyan' as const, border: 'border-cyan-500/30', bg: 'bg-cyan-500/8' },
  could: { label: 'Could Have', color: 'amber' as const, border: 'border-amber-500/30', bg: 'bg-amber-500/8' },
  wont: { label: 'Won\'t Have', color: 'default' as const, border: 'border-white/12', bg: 'bg-white/3' },
}

interface PrioritizedItem extends BacklogItem {
  priority: Priority
  rationale: string
}

interface SprintPlanData {
  sprintGoal: string
  capacity: number
  selectedItemIds: string[]
  keyRisks: string[]
}

function parsePOResponse(text: string, backlog: BacklogItem[]): {
  items: PrioritizedItem[]
  sprintPlan: SprintPlanData | null
} {
  try {
    // Find JSON in the response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return { items: [], sprintPlan: null }

    const parsed = JSON.parse(jsonMatch[0])
    const priorityMap = new Map(
      (parsed.prioritizedItems || []).map((p: { id: string; priority: Priority; rationale: string }) => [p.id, p])
    )

    const items: PrioritizedItem[] = backlog.map(item => {
      const pData = priorityMap.get(item.id) as { priority: Priority; rationale: string } | undefined
      return {
        ...item,
        priority: pData?.priority ?? 'could',
        rationale: pData?.rationale ?? '',
      }
    })

    return {
      items,
      sprintPlan: parsed.sprintPlan ?? null,
    }
  } catch {
    return { items: [], sprintPlan: null }
  }
}

export function Slide06PoDemo() {
  const [hasRun, setHasRun] = useState(false)
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const { text, isStreaming, usedMock, stream, reset } = useClaudeStream()

  const handlePrioritize = async () => {
    if (isStreaming) return
    setHasRun(true)
    const backlogText = SAMPLE_BACKLOG.map(
      item => `[${item.id}] ${item.title} (${item.estimatedPoints} pts): ${item.description} Tags: ${item.tags.join(', ')}`
    ).join('\n')
    await stream(PO_SYSTEM_PROMPT, `Product Backlog:\n${backlogText}`, 'po')
  }

  const handleReset = () => {
    reset()
    setHasRun(false)
    setActiveItem(null)
  }

  const { items: prioritizedItems, sprintPlan } = hasRun && text
    ? parsePOResponse(text, SAMPLE_BACKLOG)
    : { items: [], sprintPlan: null }

  const groupedItems: Record<Priority, PrioritizedItem[]> = {
    must: prioritizedItems.filter(i => i.priority === 'must'),
    should: prioritizedItems.filter(i => i.priority === 'should'),
    could: prioritizedItems.filter(i => i.priority === 'could'),
    wont: prioritizedItems.filter(i => i.priority === 'wont'),
  }

  const sprintItems = sprintPlan
    ? prioritizedItems.filter(i => sprintPlan.selectedItemIds.includes(i.id))
    : []
  const totalSprintPoints = sprintItems.reduce((sum, i) => sum + i.estimatedPoints, 0)

  return (
    <div className="min-h-full flex flex-col p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-8 bg-emerald-500/50" />
            <span className="text-xs text-emerald-400 font-medium tracking-widest uppercase">Live Demo</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">PO Transformation</h2>
          <p className="text-slate-400 text-sm">AI-driven backlog prioritization and sprint planning</p>
        </div>
        <div className="flex items-center gap-2">
          {hasRun && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw size={13} /> Reset
            </Button>
          )}
          <Button
            data-testid="po-prioritize-btn"
            variant="primary"
            onClick={handlePrioritize}
            disabled={isStreaming}
          >
            <Sparkles size={14} />
            {isStreaming ? 'Prioritizing...' : hasRun ? 'Re-run AI' : 'Prioritize with AI'}
          </Button>
        </div>
      </div>

      {!hasRun ? (
        /* Backlog preview */
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-3">
              Product Backlog ({SAMPLE_BACKLOG.length} items)
            </div>
            <div className="space-y-2">
              {SAMPLE_BACKLOG.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-white/8 bg-white/2"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-slate-300 truncate">{item.title}</div>
                    <div className="flex gap-1 mt-1">
                      {item.tags.slice(0, 2).map(t => (
                        <Tag key={t} size="xs">{t}</Tag>
                      ))}
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 font-mono shrink-0">{item.estimatedPoints}pt</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Sparkles size={24} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-base font-display font-semibold text-white mb-2">
                AI Backlog Prioritization
              </p>
              <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
                Click <strong className="text-white">Prioritize with AI</strong> to instantly
                apply MoSCoW prioritization and generate an optimized sprint plan
              </p>
            </div>
            {usedMock && (
              <p className="text-[10px] text-slate-600">Demo mode (no API key)</p>
            )}
          </div>
        </div>
      ) : (
        /* Results layout */
        <div className="flex-1 grid grid-cols-3 gap-4 min-h-0">
          {/* MoSCoW lanes */}
          <div className="col-span-2 grid grid-cols-2 gap-3">
            {(Object.keys(PRIORITY_CONFIG) as Priority[]).map((priority) => {
              const config = PRIORITY_CONFIG[priority]
              const items = groupedItems[priority] || []
              return (
                <div
                  key={priority}
                  data-testid={`moscow-lane-${priority}`}
                  className={`rounded-xl border ${config.border} ${config.bg} flex flex-col`}
                >
                  <div className="flex items-center justify-between px-3 py-2 border-b border-white/6">
                    <span className="text-xs font-display font-semibold text-white">{config.label}</span>
                    <Tag color={config.color} size="xs">{items.length}</Tag>
                  </div>
                  <div className="flex-1 p-2 space-y-1.5 overflow-y-auto no-scrollbar">
                    {isStreaming && items.length === 0 && (
                      <div className="space-y-1.5">
                        {[1,2].map(i => (
                          <div key={i} className="h-10 rounded-lg bg-white/4 animate-pulse" />
                        ))}
                      </div>
                    )}
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.button
                          key={item.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          onClick={() => setActiveItem(activeItem === item.id ? null : item.id)}
                          className={`
                            w-full text-left p-2.5 rounded-lg border transition-all duration-150
                            ${activeItem === item.id
                              ? 'border-white/20 bg-white/8'
                              : 'border-white/6 bg-white/3 hover:border-white/12 hover:bg-white/6'
                            }
                          `}
                        >
                          <div className="text-xs font-medium text-slate-300 leading-tight">{item.title}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[9px] text-slate-600 font-mono">{item.estimatedPoints}pt</span>
                            {sprintPlan?.selectedItemIds.includes(item.id) && (
                              <span className="text-[9px] text-emerald-500">★ Sprint</span>
                            )}
                          </div>
                          <AnimatePresence>
                            {activeItem === item.id && item.rationale && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="text-[10px] text-slate-500 mt-1.5 leading-relaxed overflow-hidden"
                              >
                                {item.rationale}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Sprint plan */}
          <div className="flex flex-col gap-3">
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              Generated Sprint Plan
            </div>

            {!sprintPlan && isStreaming && (
              <div className="flex-1 rounded-xl border border-white/8 bg-white/2 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center gap-1 justify-center mb-2">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                        style={{ animationDelay: `${i * 150}ms` }} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600">Planning sprint...</p>
                </div>
              </div>
            )}

            {sprintPlan && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col gap-3"
              >
                {/* Sprint goal */}
                <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/8">
                  <div className="text-[10px] text-emerald-500 font-medium uppercase tracking-wide mb-2">Sprint Goal</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{sprintPlan.sprintGoal}</p>
                </div>

                {/* Capacity */}
                <div className="p-3 rounded-xl border border-white/8 bg-white/3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">Capacity Usage</span>
                    <span className="text-xs text-white font-mono">{totalSprintPoints}/{sprintPlan.capacity} pts</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (totalSprintPoints / sprintPlan.capacity) * 100)}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                {/* Sprint items */}
                <div>
                  <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wide mb-1.5">In Sprint</div>
                  <div className="space-y-1">
                    {sprintItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 truncate">{item.title}</span>
                        <span className="text-slate-600 font-mono ml-2 shrink-0">{item.estimatedPoints}pt</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risks */}
                {sprintPlan.keyRisks?.length > 0 && (
                  <div className="p-3 rounded-xl border border-amber-500/20 bg-amber-500/6">
                    <div className="flex items-center gap-1.5 mb-2">
                      <AlertCircle size={11} className="text-amber-400" />
                      <span className="text-[10px] text-amber-400 font-medium uppercase tracking-wide">Key Risks</span>
                    </div>
                    {sprintPlan.keyRisks.map((risk, i) => (
                      <p key={i} className="text-[10px] text-slate-500 leading-relaxed mb-1">{risk}</p>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      )}

      {usedMock && hasRun && (
        <p className="text-[10px] text-slate-700 text-right mt-2">
          Demo mode — configure API key for live Claude
        </p>
      )}
    </div>
  )
}
