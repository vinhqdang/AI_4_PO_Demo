import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSlideState } from '../../hooks/useSlideState'
import { useKeyboardNav } from '../../hooks/useKeyboardNav'
import { Sidebar } from './Sidebar'
import { ProgressRail } from './ProgressRail'
import { ApiKeyModal } from './ApiKeyModal'

// Slide components
import { Slide01Context } from '../slides/Slide01Context'
import { Slide02Vision } from '../slides/Slide02Vision'
import { Slide03Capability } from '../slides/Slide03Capability'
import { Slide04ClientFocus } from '../slides/Slide04ClientFocus'
import { Slide05BaDemo } from '../slides/Slide05BaDemo'
import { Slide06PoDemo } from '../slides/Slide06PoDemo'
import { Slide07OperatingModel } from '../slides/Slide07OperatingModel'
import { Slide08Impact } from '../slides/Slide08Impact'
import { Slide09Scalability } from '../slides/Slide09Scalability'
import { Slide10Closing } from '../slides/Slide10Closing'

const SLIDE_COMPONENTS = [
  Slide01Context,
  Slide02Vision,
  Slide03Capability,
  Slide04ClientFocus,
  Slide05BaDemo,
  Slide06PoDemo,
  Slide07OperatingModel,
  Slide08Impact,
  Slide09Scalability,
  Slide10Closing,
]

export function PresentationShell() {
  const { currentIndex, currentSlide, direction, total, isFirst, isLast, goTo, next, prev } =
    useSlideState()
  const [apiKeyOpen, setApiKeyOpen] = useState(false)

  useKeyboardNav({
    onNext: next,
    onPrev: prev,
    onGoTo: goTo,
    disabled: apiKeyOpen,
  })

  const SlideComponent = SLIDE_COMPONENTS[currentIndex]

  return (
    <div className="flex h-screen w-screen bg-[#03071e] overflow-hidden">
      {/* Sidebar */}
      <div className="w-52 flex-shrink-0 border-r border-white/6 bg-[#050c1e]">
        <Sidebar currentIndex={currentIndex} onGoTo={goTo} />
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Slide area */}
        <div className="flex-1 relative overflow-hidden">
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(34,211,238,1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
            }}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              data-testid="slide-content"
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction < 0 ? 60 : -60 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 overflow-y-auto no-scrollbar"
            >
              <SlideComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Rail */}
        <ProgressRail
          currentIndex={currentIndex}
          total={total}
          currentSlide={currentSlide}
          onNext={next}
          onPrev={prev}
          onOpenApiKey={() => setApiKeyOpen(true)}
          isFirst={isFirst}
          isLast={isLast}
        />
      </div>

      <ApiKeyModal isOpen={apiKeyOpen} onClose={() => setApiKeyOpen(false)} />
    </div>
  )
}
