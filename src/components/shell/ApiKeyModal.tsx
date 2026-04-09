import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Key, AlertTriangle, Check } from 'lucide-react'
import { getStoredApiKey, setStoredApiKey, clearStoredApiKey } from '../../lib/storage'
import { Button } from '../ui/Button'

interface ApiKeyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const [key, setKey] = useState('')
  const [saved, setSaved] = useState(false)
  const hasKey = !!getStoredApiKey()

  const handleSave = () => {
    if (key.startsWith('sk-ant-')) {
      setStoredApiKey(key)
      setSaved(true)
      setTimeout(() => {
        setSaved(false)
        onClose()
      }, 1200)
    }
  }

  const handleClear = () => {
    clearStoredApiKey()
    setKey('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="mx-4 rounded-2xl bg-[#0a1628] border border-cyan-500/20 shadow-[0_0_60px_rgba(34,211,238,0.1)] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center">
                    <Key size={14} className="text-cyan-400" />
                  </div>
                  <span className="font-display font-semibold text-white">Claude API Key</span>
                </div>
                <button
                  onClick={onClose}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-300/80 leading-relaxed">
                    <strong>Demo use only.</strong> Your API key is stored in browser localStorage and used client-side. Production deployments should proxy requests through a secure backend.
                  </p>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-2 font-medium">
                    Anthropic API Key
                  </label>
                  <input
                    data-testid="api-key-input"
                    type="password"
                    value={key}
                    onChange={e => setKey(e.target.value)}
                    placeholder="sk-ant-api03-..."
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/12 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all"
                    onKeyDown={e => e.key === 'Enter' && handleSave()}
                  />
                  {key && !key.startsWith('sk-ant-') && (
                    <p className="text-xs text-red-400 mt-1">Key should start with sk-ant-</p>
                  )}
                </div>

                {hasKey && (
                  <p className="text-xs text-emerald-400/80 flex items-center gap-1.5">
                    <Check size={12} />
                    API key already configured — live demos will use real Claude
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between p-6 pt-0 gap-3">
                {hasKey && (
                  <Button variant="ghost" size="sm" onClick={handleClear}>
                    Clear key
                  </Button>
                )}
                <div className="flex gap-2 ml-auto">
                  <Button variant="ghost" size="sm" onClick={onClose} data-testid="api-key-cancel">Cancel</Button>
                  <Button
                    data-testid="api-key-save"
                    variant="primary"
                    size="sm"
                    onClick={handleSave}
                    disabled={!key.startsWith('sk-ant-') || saved}
                  >
                    {saved ? <><Check size={12} /> Saved</> : 'Save Key'}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
