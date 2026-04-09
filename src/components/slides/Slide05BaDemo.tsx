import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RotateCcw, ChevronRight, AlertCircle, HelpCircle, CheckSquare, ShieldAlert } from 'lucide-react'
import { useClaudeStream } from '../../hooks/useClaudeStream'
import { BA_SYSTEM_PROMPT, SAMPLE_PROMPTS } from '../../data/samplePrompts'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'

function parseBAResponse(text: string) {
  const sections: Record<string, string[]> = {
    ambiguities: [],
    assumptions: [],
    questions: [],
    stories: [],
    nfrs: [],
    risks: [],
  }

  const lines = text.split('\n')
  let currentSection = ''

  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.toLowerCase().includes('ambiguit')) currentSection = 'ambiguities'
    else if (trimmed.toLowerCase().includes('assumption')) currentSection = 'assumptions'
    else if (trimmed.toLowerCase().includes('clarif')) currentSection = 'questions'
    else if (trimmed.toLowerCase().includes('user stor')) currentSection = 'stories'
    else if (trimmed.toLowerCase().includes('non-functional') || trimmed.toLowerCase().includes('nfr')) currentSection = 'nfrs'
    else if (trimmed.toLowerCase().includes('risk')) currentSection = 'risks'
    else if (currentSection && (trimmed.startsWith('-') || trimmed.startsWith('*') || trimmed.startsWith('1') || trimmed.startsWith('2') || trimmed.startsWith('3') || trimmed.startsWith('4'))) {
      const content = trimmed.replace(/^[-*\d+.]+\s*/, '').replace(/^\*\*/, '').trim()
      if (content && content.length > 3) {
        sections[currentSection].push(content)
      }
    }
  }

  return sections
}

export function Slide05BaDemo() {
  const [input, setInput] = useState('')
  const [hasRun, setHasRun] = useState(false)
  const { text, isStreaming, usedMock, stream, reset } = useClaudeStream()
  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [text])

  const handleAnalyze = async () => {
    if (!input.trim() || isStreaming) return
    setHasRun(true)
    await stream(BA_SYSTEM_PROMPT, input, 'ba')
  }

  const handleReset = () => {
    reset()
    setInput('')
    setHasRun(false)
  }

  const parsed = hasRun && text ? parseBAResponse(text) : null

  return (
    <div className="min-h-full flex flex-col p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-8 bg-cyan-500/50" />
            <span className="text-xs text-cyan-400 font-medium tracking-widest uppercase">Live Demo</span>
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            BA Transformation
          </h2>
          <p className="text-slate-400 text-sm">Raw stakeholder input → structured requirements in seconds</p>
        </div>
        {hasRun && (
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </Button>
        )}
      </div>

      {/* Main layout */}
      <div className="flex-1 grid grid-cols-5 gap-4 min-h-0">
        {/* Input panel */}
        <div className="col-span-2 flex flex-col gap-3">
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
            Stakeholder Input
          </div>

          {/* Sample prompts */}
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt.label}
                onClick={() => setInput(prompt.text)}
                className="text-[10px] px-2.5 py-1 rounded-md border border-white/10 text-slate-500 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          <textarea
            data-testid="ba-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Paste or type raw stakeholder requirement here...&#10;&#10;Example: 'Users are complaining the checkout is too slow. We also had payment failures...'"
            className="flex-1 w-full px-4 py-3 rounded-xl bg-white/4 border border-white/10 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-cyan-500/40 focus:bg-white/6 transition-all leading-relaxed min-h-[200px]"
            disabled={isStreaming}
          />

          <Button
            data-testid="ba-analyze-btn"
            variant="primary"
            onClick={handleAnalyze}
            disabled={!input.trim() || isStreaming}
            className="w-full justify-center"
          >
            <Sparkles size={14} />
            {isStreaming ? 'Analyzing...' : 'Analyze with AI'}
          </Button>

          {usedMock && (
            <p className="text-[10px] text-slate-600 text-center">
              ↳ Demo mode (no API key configured)
            </p>
          )}
        </div>

        {/* Output panel */}
        <div className="col-span-3 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              AI Analysis Output
            </div>
            {isStreaming && (
              <div className="flex items-center gap-1.5 text-[10px] text-cyan-400">
                <div className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" />
                <div className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:150ms]" />
                <div className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:300ms]" />
                <span>Generating</span>
              </div>
            )}
          </div>

          <div
            ref={outputRef}
            className="flex-1 rounded-xl border border-white/8 bg-white/2 overflow-y-auto no-scrollbar p-4"
          >
            {!hasRun && (
              <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Sparkles size={20} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-400 mb-1">Ready to analyze</p>
                  <p className="text-xs text-slate-600 max-w-xs">
                    Select a sample prompt or type raw stakeholder requirements, then click Analyze
                  </p>
                </div>
              </div>
            )}

            {hasRun && !parsed && isStreaming && (
              <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
                {text}
                <span className="inline-block w-1 h-3 bg-cyan-400 animate-pulse ml-0.5" />
              </pre>
            )}

            {hasRun && parsed && (
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  {/* Ambiguities */}
                  {parsed.ambiguities.length > 0 && (
                    <Section title="Ambiguities Detected" icon={AlertCircle} color="amber" items={parsed.ambiguities} isStreaming={isStreaming} />
                  )}

                  {/* Questions */}
                  {parsed.questions.length > 0 && (
                    <Section title="Clarifying Questions" icon={HelpCircle} color="cyan" items={parsed.questions} isStreaming={isStreaming} />
                  )}

                  {/* Stories */}
                  {parsed.stories.length > 0 && (
                    <Section title="User Stories Generated" icon={CheckSquare} color="emerald" items={parsed.stories} isStreaming={isStreaming} />
                  )}

                  {/* Risks */}
                  {parsed.risks.length > 0 && (
                    <Section title="Risk Flags" icon={ShieldAlert} color="red" items={parsed.risks} isStreaming={isStreaming} />
                  )}

                  {isStreaming && (
                    <div className="flex items-center gap-2 text-xs text-cyan-400 py-2">
                      <div className="w-1 h-3 bg-cyan-400 animate-pulse" />
                      Generating more...
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Stats bar */}
          {parsed && !isStreaming && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 px-4 py-2.5 rounded-lg border border-white/8 bg-white/3"
            >
              <div className="flex items-center gap-1.5 text-xs">
                <Tag color="amber" size="xs">{parsed.ambiguities.length} ambiguities</Tag>
                <ChevronRight size={10} className="text-slate-600" />
                <Tag color="cyan" size="xs">{parsed.questions.length} questions</Tag>
                <ChevronRight size={10} className="text-slate-600" />
                <Tag color="emerald" size="xs">{parsed.stories.length} stories</Tag>
              </div>
              <div className="ml-auto text-[10px] text-slate-600">
                Analysis complete · ready for team review
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  color,
  items,
  isStreaming,
}: {
  title: string
  icon: typeof AlertCircle
  color: 'cyan' | 'amber' | 'emerald' | 'red'
  items: string[]
  isStreaming: boolean
}) {
  const borderColor = {
    cyan: 'border-cyan-500/25',
    amber: 'border-amber-500/25',
    emerald: 'border-emerald-500/25',
    red: 'border-red-500/25',
  }[color]

  const iconColor = {
    cyan: 'text-cyan-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    red: 'text-red-400',
  }[color]

  return (
    <div className={`rounded-lg border ${borderColor} overflow-hidden`}>
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-white/3">
        <Icon size={12} className={iconColor} />
        <span className="text-xs font-semibold text-white">{title}</span>
        <Tag color={color} size="xs">{items.length}</Tag>
      </div>
      <div className="p-3 space-y-2">
        {items.slice(0, 4).map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-2 text-xs text-slate-400"
          >
            <span className={`${iconColor} mt-0.5 shrink-0`}>·</span>
            <span className="leading-relaxed">{item.substring(0, 120)}{item.length > 120 ? '...' : ''}</span>
          </motion.div>
        ))}
        {isStreaming && items.length === 0 && (
          <div className="h-3 w-3/4 bg-white/6 rounded animate-pulse" />
        )}
      </div>
    </div>
  )
}
